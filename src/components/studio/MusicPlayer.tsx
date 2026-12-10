import { useEffect, useRef, useState } from "react";
import { Download, LoaderCircle, Music2, Play, Square } from "lucide-react";
import { toast } from "sonner";
import type { MusicScript } from "@/lib/creation-content";
import { Button } from "@/components/ui/button";

const CHORDS: Record<string, number[]> = {
  C: [261.63, 329.63, 392],
  D: [293.66, 369.99, 440],
  E: [329.63, 415.3, 493.88],
  F: [349.23, 440, 523.25],
  G: [392, 493.88, 587.33],
  A: [440, 554.37, 659.25],
  B: [493.88, 622.25, 739.99],
  Am: [220, 261.63, 329.63],
  Dm: [293.66, 349.23, 440],
  Em: [329.63, 392, 493.88],
  Gm: [392, 466.16, 587.33],
  Fmaj7: [349.23, 440, 523.25, 659.25],
};

function scheduleTone(
  ctx: BaseAudioContext,
  destination: AudioNode,
  frequency: number,
  start: number,
  duration: number,
  type: OscillatorType,
  volume: number,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(destination);
  osc.start(start);
  osc.stop(start + duration);
}

function scheduleBar(
  ctx: BaseAudioContext,
  destination: AudioNode,
  chordName: string,
  start: number,
  barDuration: number,
) {
  const cleanName = chordName.replace(/\s.*$/, "");
  const notes = CHORDS[cleanName] ?? CHORDS["C"]!;
  // Warm chord pad
  notes.forEach((freq) => scheduleTone(ctx, destination, freq, start, barDuration * 0.92, "sine", 0.075));
  // Bass root note
  const bass = (notes[0] ?? 220) / 2;
  scheduleTone(ctx, destination, bass, start, barDuration * 0.85, "triangle", 0.14);
  // Soft arpeggio
  notes.forEach((freq, i) => {
    const arpStart = start + (barDuration / Math.max(3, notes.length)) * i;
    scheduleTone(ctx, destination, freq * 2, arpStart, 0.35, "sine", 0.045);
  });
  // Rhythm kick & pulse
  scheduleTone(ctx, destination, 68, start, 0.16, "triangle", 0.2);
  scheduleTone(ctx, destination, 92, start + barDuration * 0.5, 0.12, "triangle", 0.13);
}

function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataByteLength = numFrames * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataByteLength, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // Linear PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // bits per sample
  writeStr(36, "data");
  view.setUint32(40, dataByteLength, true);

  const channels = Array.from({ length: numChannels }, (_, ch) => buffer.getChannelData(ch));
  let offset = 44;
  for (let i = 0; i < numFrames; i += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      const sample = Math.max(-1, Math.min(1, channels[ch]![i] ?? 0));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: "audio/wav" });
}

export function MusicPlayer({ script }: { script: MusicScript }) {
  const [playing, setPlaying] = useState(false);
  const [activeChord, setActiveChord] = useState(-1);
  const [exporting, setExporting] = useState(false);
  const context = useRef<AudioContext | null>(null);
  const timer = useRef<number | null>(null);
  const step = useRef(0);

  const barMs = (60000 / script.tempo) * 2;

  function stop() {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    void context.current?.close();
    context.current = null;
    setPlaying(false);
    setActiveChord(-1);
  }

  function beat() {
    if (!context.current) return;
    const index = step.current % script.chords.length;
    setActiveChord(index);
    const name = script.chords[index]!;
    scheduleBar(context.current, context.current.destination, name, context.current.currentTime, barMs / 1000);
    step.current += 1;
  }

  async function play() {
    if (playing) {
      stop();
      return;
    }
    const audio = new AudioContext();
    context.current = audio;
    await audio.resume();
    setPlaying(true);
    step.current = 0;
    beat();
    timer.current = window.setInterval(beat, barMs);
  }

  async function downloadWav() {
    if (exporting) return;
    setExporting(true);
    try {
      const sampleRate = 44100;
      const barSec = barMs / 1000;
      const loops = 2;
      const totalBars = script.chords.length * loops;
      const totalSec = totalBars * barSec + 1.0;

      const offline = new OfflineAudioContext(2, Math.ceil(sampleRate * totalSec), sampleRate);
      for (let i = 0; i < totalBars; i += 1) {
        const chordName = script.chords[i % script.chords.length]!;
        scheduleBar(offline, offline.destination, chordName, i * barSec, barSec);
      }
      const rendered = await offline.startRendering();
      const wavBlob = audioBufferToWavBlob(rendered);
      const url = URL.createObjectURL(wavBlob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "super-ai-music.wav";
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast.success("קובץ השמע (WAV) נשמר בהצלחה!");
    } catch {
      toast.error("שמירת קובץ ה-WAV נכשלה בדפדפן זה.");
    } finally {
      setExporting(false);
    }
  }

  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
      void context.current?.close();
    },
    [],
  );

  return (
    <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center">
        <Music2 className="mx-auto size-9 text-primary" />
        <h3 className="mt-3 font-display text-2xl">{script.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">מנגינה ומקצב דיגיטליים · {script.tempo} BPM</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {script.chords.map((chord, index) => (
            <span
              key={`${index}-${chord}`}
              className={`rounded-lg border px-3 py-2 font-mono ${
                index === activeChord ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
              }`}
            >
              {chord}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button onClick={() => void play()} className="bg-gold text-primary-foreground">
            {playing ? <Square className="size-4" /> : <Play className="size-4" />}
            {playing ? "עצירה" : "ניגון המנגינה"}
          </Button>
          <Button variant="outline" disabled={exporting} onClick={() => void downloadWav()}>
            {exporting ? <LoaderCircle className="size-4 animate-spin" /> : <Download className="size-4" />}
            הורד שמע (WAV)
          </Button>
        </div>
      </section>
      <section className="rounded-2xl border border-border bg-background/50 p-5">
        <h3 className="font-semibold">מילים ואקורדים</h3>
        <div className="mt-3 whitespace-pre-wrap leading-8">{script.lyrics}</div>
      </section>
    </div>
  );
}
