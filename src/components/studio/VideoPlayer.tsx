import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  LoaderCircle,
  Music,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import type { VideoScript } from "@/lib/creation-content";
import { generateClientImage } from "@/lib/image-generation";
import { Button } from "@/components/ui/button";

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
};

type VideoPlayerProps = {
  script: VideoScript;
  initialImages?: string[] | undefined;
};

const CANVAS_W = 1280;
const CANVAS_H = 720;

function createParticles(count = 28): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * CANVAS_W,
    y: Math.random() * CANVAS_H,
    r: 1.5 + Math.random() * 3.5,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -0.15 - Math.random() * 0.4,
    alpha: 0.15 + Math.random() * 0.4,
  }));
}

function loadCanvasImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith("blob:") && !src.startsWith("data:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("canvas_image_failed"));
    img.src = src;
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines: string[] = [];
  let line = words[0]!;
  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${line} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      lines.push(line);
      line = words[i]!;
    }
  }
  lines.push(line);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverKenBurns(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  progress: number,
  sceneIdx: number,
  alpha: number,
) {
  const iw = img.naturalWidth || CANVAS_W;
  const ih = img.naturalHeight || CANVAS_H;
  const baseScale = Math.max(CANVAS_W / iw, CANVAS_H / ih);

  const zoomIn = sceneIdx % 2 === 0;
  const zoom = zoomIn ? 1.02 + progress * 0.1 : 1.12 - progress * 0.1;
  const panDirX = sceneIdx % 3 === 0 ? 1 : -1;
  const panDirY = sceneIdx % 2 === 0 ? -1 : 1;

  const drawW = iw * baseScale * zoom;
  const drawH = ih * baseScale * zoom;
  const overflowX = Math.max(0, drawW - CANVAS_W);
  const overflowY = Math.max(0, drawH - CANVAS_H);

  const offsetX =
    -overflowX / 2 + panDirX * (progress - 0.5) * Math.min(overflowX * 0.6, 44);
  const offsetY =
    -overflowY / 2 + panDirY * (progress - 0.5) * Math.min(overflowY * 0.6, 28);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

function drawSceneFrame(
  ctx: CanvasRenderingContext2D,
  opts: {
    currentImg: HTMLImageElement | null;
    prevImg: HTMLImageElement | null;
    fadeAlpha: number;
    kenBurnsProgress: number;
    sceneIndex: number;
    totalScenes: number;
    title: string;
    caption: string;
    particles: Particle[];
    animateParticles: boolean;
  },
) {
  const {
    currentImg,
    prevImg,
    fadeAlpha,
    kenBurnsProgress,
    sceneIndex,
    totalScenes,
    title,
    caption,
    particles,
    animateParticles,
  } = opts;

  ctx.fillStyle = "#0a0d14";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  if (prevImg && fadeAlpha < 1) {
    drawCoverKenBurns(ctx, prevImg, 1, Math.max(0, sceneIndex - 1), 1 - fadeAlpha);
  }
  if (currentImg) {
    drawCoverKenBurns(ctx, currentImg, kenBurnsProgress, sceneIndex, fadeAlpha);
  } else {
    const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    grad.addColorStop(0, "#141b2d");
    grad.addColorStop(1, "#0b0f19");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  }

  // Subtle vignette & readability gradient
  const bottomGrad = ctx.createLinearGradient(0, CANVAS_H * 0.45, 0, CANVAS_H);
  bottomGrad.addColorStop(0, "rgba(0,0,0,0)");
  bottomGrad.addColorStop(1, "rgba(5,8,15,0.78)");
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, CANVAS_H * 0.45, CANVAS_W, CANVAS_H * 0.55);

  // Floating soft light particles
  for (const p of particles) {
    if (animateParticles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = CANVAS_H + 10;
        p.x = Math.random() * CANVAS_W;
      }
      if (p.x < -10) p.x = CANVAS_W + 10;
      if (p.x > CANVAS_W + 10) p.x = -10;
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 224, 150, ${p.alpha})`;
    ctx.shadowColor = "rgba(255, 210, 120, 0.6)";
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.restore();
  }

  // Top-right padded scene badge & title
  ctx.save();
  ctx.direction = "rtl";
  ctx.font = "600 22px Heebo, Arial, sans-serif";
  const badgeText = `סצנה ${sceneIndex + 1}/${totalScenes} · ${title}`;
  const badgeMetrics = ctx.measureText(badgeText);
  const badgePadX = 20;
  const badgeW = Math.min(CANVAS_W - 72, badgeMetrics.width + badgePadX * 2);
  const badgeH = 44;
  const badgeX = CANVAS_W - 36 - badgeW;
  const badgeY = 28;

  ctx.fillStyle = "rgba(10, 14, 24, 0.72)";
  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 22);
  ctx.fill();
  ctx.strokeStyle = "rgba(235, 195, 110, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(badgeText, badgeX + badgeW - badgePadX, badgeY + badgeH / 2, badgeW - badgePadX * 2);
  ctx.restore();

  // Bottom padded subtitles (never clipped)
  if (caption.trim()) {
    ctx.save();
    ctx.direction = "rtl";
    ctx.font = "600 30px Heebo, Arial, sans-serif";
    const maxTextWidth = CANVAS_W - 160;
    const lines = wrapTextLines(ctx, caption, maxTextWidth).slice(0, 3);
    const lineHeight = 40;
    const padY = 18;
    const padX = 32;
    const boxH = lines.length * lineHeight + padY * 2;
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width), 220);
    const boxW = Math.min(CANVAS_W - 80, widest + padX * 2);
    const boxX = (CANVAS_W - boxW) / 2;
    const boxY = CANVAS_H - 32 - boxH;

    ctx.fillStyle = "rgba(8, 12, 20, 0.78)";
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 18);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    lines.forEach((line, idx) => {
      const y = boxY + padY + lineHeight * idx + lineHeight / 2;
      ctx.fillText(line, CANVAS_W / 2, y, boxW - padX * 2);
    });
    ctx.restore();
  }
}

export function VideoPlayer({ script, initialImages }: VideoPlayerProps) {
  const [scenes, setScenes] = useState(script.scenes);
  const [title, setTitle] = useState(script.title);
  const [imageUrls, setImageUrls] = useState<(string | null)[]>(() =>
    script.scenes.map((_, i) => initialImages?.[i] ?? null),
  );
  const [loadedCount, setLoadedCount] = useState(initialImages ? initialImages.length : 0);
  const [generatingImages, setGeneratingImages] = useState(!initialImages);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [bgMusic, setBgMusic] = useState(true);
  const [mutedVoice, setMutedVoice] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const loadedImgsRef = useRef<(HTMLImageElement | null)[]>([]);
  const particlesRef = useRef<Particle[]>(createParticles(28));
  const playingRef = useRef(false);
  const indexRef = useRef(0);
  const prevIndexRef = useRef(0);
  const sceneStartRef = useRef<number>(performance.now());
  const nextTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const musicCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setScenes(script.scenes);
    setTitle(script.title);
    setIndex(0);
    indexRef.current = 0;
    prevIndexRef.current = 0;
    setPlaying(false);
    playingRef.current = false;

    if (initialImages && initialImages.length > 0) {
      setImageUrls(script.scenes.map((_, i) => initialImages[i] ?? null));
      setGeneratingImages(false);
      setLoadedCount(initialImages.length);
      return;
    }

    const controller = new AbortController();
    setImageUrls(script.scenes.map(() => null));
    setLoadedCount(0);
    setGeneratingImages(true);

    void (async () => {
      let done = 0;
      for (let i = 0; i < script.scenes.length; i += 1) {
        if (controller.signal.aborted) return;
        const sc = script.scenes[i]!;
        const visualPrompt =
          sc.imagePrompt ||
          `${script.title}. ${sc.title}. ${sc.caption}. ${sc.narration}`;
        try {
          const res = await generateClientImage(visualPrompt, {
            size: "1280x720",
            enhanceForVideo: true,
            signal: controller.signal,
          });
          if (controller.signal.aborted) return;
          setImageUrls((prev) => prev.map((val, idx) => (idx === i ? res.imageUrl : val)));
        } catch {
          // Keep null if one scene fails so others still play
        }
        done += 1;
        setLoadedCount(done);
      }
      if (!controller.signal.aborted) setGeneratingImages(false);
    })();

    return () => controller.abort();
  }, [script, initialImages]);

  // Preload HTMLImageElements whenever imageUrls update
  useEffect(() => {
    let active = true;
    loadedImgsRef.current = new Array(scenes.length).fill(null);
    imageUrls.forEach((url, idx) => {
      if (!url) return;
      void loadCanvasImage(url)
        .then((img) => {
          if (active) loadedImgsRef.current[idx] = img;
        })
        .catch(() => {
          // Ignore failed individual image
        });
    });
    return () => {
      active = false;
    };
  }, [imageUrls, scenes.length]);

  const stopMusic = useCallback(() => {
    if (musicTimerRef.current) {
      window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }
    void musicCtxRef.current?.close();
    musicCtxRef.current = null;
  }, []);

  const startMusic = useCallback(() => {
    if (!bgMusic) return;
    stopMusic();
    try {
      const ctx = new AudioContext();
      musicCtxRef.current = ctx;
      const chords = [
        [220, 261.63, 329.63],
        [174.61, 220, 261.63],
        [261.63, 329.63, 392],
        [196, 246.94, 293.66],
      ];
      let step = 0;
      const playChord = () => {
        if (!musicCtxRef.current) return;
        const notes = chords[step % chords.length]!;
        const now = ctx.currentTime;
        for (const freq of notes) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.035, now + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 2.5);
        }
        step += 1;
      };
      void ctx.resume();
      playChord();
      musicTimerRef.current = window.setInterval(playChord, 2400);
    } catch {
      // Ignore AudioContext restriction
    }
  }, [bgMusic, stopMusic]);

  const stopPlayback = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    if (nextTimerRef.current) {
      window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    stopMusic();
  }, [stopMusic]);

  const narrateAndAdvance = useCallback(
    (sceneIdx: number) => {
      if (!playingRef.current) return;
      const sc = scenes[sceneIdx];
      if (!sc) {
        stopPlayback();
        return;
      }

      const scheduleNext = () => {
        if (!playingRef.current) return;
        nextTimerRef.current = window.setTimeout(() => {
          if (!playingRef.current) return;
          if (sceneIdx < scenes.length - 1) {
            const next = sceneIdx + 1;
            prevIndexRef.current = sceneIdx;
            indexRef.current = next;
            sceneStartRef.current = performance.now();
            setIndex(next);
            narrateAndAdvance(next);
          } else {
            stopPlayback();
          }
        }, 500);
      };

      const narrationText = sc.narration?.trim();
      if (!mutedVoice && narrationText && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(narrationText);
          utterance.lang = "he-IL";
          const voices = window.speechSynthesis.getVoices();
          const hebrew = voices.filter((v) => v.lang.toLowerCase().startsWith("he"));
          const pool = hebrew.length ? hebrew : voices;
          if (pool.length) utterance.voice = pool[sceneIdx % pool.length]!;
          utterance.pitch = 0.95 + (sceneIdx % 2) * 0.08;
          utterance.rate = 0.85;

          let handled = false;
          const finish = () => {
            if (handled) return;
            handled = true;
            scheduleNext();
          };
          utterance.onend = finish;
          utterance.onerror = () => {
            if (!handled) {
              handled = true;
              nextTimerRef.current = window.setTimeout(() => scheduleNext(), 3500);
            }
          };
          window.speechSynthesis.speak(utterance);
          return;
        } catch {
          // Fall through to timed advance
        }
      }

      // Fallback when speechSynthesis is muted or unavailable
      const fallbackMs = Math.max(3200, Math.min(7000, (narrationText?.length ?? 20) * 65));
      nextTimerRef.current = window.setTimeout(scheduleNext, fallbackMs);
    },
    [mutedVoice, scenes, stopPlayback],
  );

  function play() {
    if (exporting) return;
    if (index >= scenes.length - 1 && !playing) {
      // Restart from beginning if at end
      prevIndexRef.current = 0;
      indexRef.current = 0;
      setIndex(0);
    }
    playingRef.current = true;
    setPlaying(true);
    sceneStartRef.current = performance.now();
    startMusic();
    narrateAndAdvance(indexRef.current);
  }

  function pause() {
    stopPlayback();
  }

  function restart() {
    stopPlayback();
    prevIndexRef.current = 0;
    indexRef.current = 0;
    setIndex(0);
    sceneStartRef.current = performance.now();
    playingRef.current = true;
    setPlaying(true);
    startMusic();
    narrateAndAdvance(0);
  }

  // Canvas animation loop
  useEffect(() => {
    let mounted = true;
    const render = (now: number) => {
      if (!mounted) return;
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const curIdx = indexRef.current;
          const elapsed = now - sceneStartRef.current;
          const progress = playingRef.current ? Math.min(1, elapsed / 5500) : 0.25;
          const fadeAlpha =
            prevIndexRef.current !== curIdx ? Math.min(1, elapsed / 700) : 1;
          const sc = scenes[curIdx] ?? scenes[0];
          if (sc) {
            drawSceneFrame(ctx, {
              currentImg: loadedImgsRef.current[curIdx] ?? null,
              prevImg:
                prevIndexRef.current !== curIdx
                  ? loadedImgsRef.current[prevIndexRef.current] ?? null
                  : null,
              fadeAlpha,
              kenBurnsProgress: progress,
              sceneIndex: curIdx,
              totalScenes: scenes.length,
              title: sc.title,
              caption: sc.caption,
              particles: particlesRef.current,
              animateParticles: playingRef.current || exporting,
            });
          }
        }
      }
      rafRef.current = window.requestAnimationFrame(render);
    };

    rafRef.current = window.requestAnimationFrame(render);
    return () => {
      mounted = false;
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [scenes, exporting]);

  useEffect(() => () => stopPlayback(), [stopPlayback]);

  function handleMorePhotosUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    const imgs = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 12);
    if (!imgs.length) {
      toast.error("נא לבחור קובצי תמונה (JPG, PNG, WebP).");
      return;
    }
    stopPlayback();
    const urls = imgs.map((f) => URL.createObjectURL(f));
    const nextScenes = imgs.map((f, i) => {
      const cleanName = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
      return {
        title: `תמונה ${i + 1}`,
        caption: cleanName && cleanName.length <= 48 ? cleanName : `רגע מיוחד #${i + 1}`,
        narration: cleanName && cleanName.length <= 48 ? cleanName : `תמונה מספר ${i + 1} במצגת`,
      };
    });
    setTitle("מצגת התמונות שלי");
    setScenes(nextScenes);
    setImageUrls(urls);
    setLoadedCount(urls.length);
    setGeneratingImages(false);
    setIndex(0);
    indexRef.current = 0;
    prevIndexRef.current = 0;
    toast.success(`נטענו ${urls.length} תמונות למצגת!`);
  }

  async function downloadWebM() {
    if (exporting) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof MediaRecorder === "undefined") {
      toast.error("הדפדפן הזה אינו תומך בהקלטת סרטון WebM.");
      return;
    }

    stopPlayback();
    setExporting(true);
    setExportProgress(0);

    try {
      // Ensure all available images are loaded
      const imgs = await Promise.all(
        imageUrls.map((url, idx) =>
          loadedImgsRef.current[idx]
            ? Promise.resolve(loadedImgsRef.current[idx])
            : url
              ? loadCanvasImage(url).catch(() => null)
              : Promise.resolve(null),
        ),
      );

      const videoStream = canvas.captureStream(30);
      let audioCtx: AudioContext | null = null;
      let combinedStream: MediaStream = videoStream;

      // Add subtle ambient soundtrack into WebM export if supported
      if (bgMusic) {
        try {
          audioCtx = new AudioContext();
          const dest = audioCtx.createMediaStreamDestination();
          const chords = [
            [220, 261.63, 329.63],
            [174.61, 220, 261.63],
            [261.63, 329.63, 392],
            [196, 246.94, 293.66],
          ];
          const totalSec = scenes.length * 4;
          for (let t = 0, s = 0; t < totalSec; t += 2.2, s += 1) {
            const notes = chords[s % chords.length]!;
            for (const freq of notes) {
              const osc = audioCtx.createOscillator();
              const gain = audioCtx.createGain();
              osc.type = "sine";
              osc.frequency.value = freq;
              const start = audioCtx.currentTime + t;
              gain.gain.setValueAtTime(0, start);
              gain.gain.linearRampToValueAtTime(0.04, start + 0.25);
              gain.gain.exponentialRampToValueAtTime(0.001, start + 2.1);
              osc.connect(gain);
              gain.connect(dest);
              osc.start(start);
              osc.stop(start + 2.2);
            }
          }
          combinedStream = new MediaStream([
            ...videoStream.getVideoTracks(),
            ...dest.stream.getAudioTracks(),
          ]);
        } catch {
          combinedStream = videoStream;
        }
      }

      const mimeCandidates = [
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm;codecs=vp9",
        "video/webm",
      ];
      const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) ?? "video/webm";
      const recorder = new MediaRecorder(combinedStream, { mimeType });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      const stoppedPromise = new Promise<void>((resolve) => {
        recorder.onstop = () => resolve();
      });

      recorder.start(200);

      const sceneDurationMs = 3800;
      const totalDurationMs = scenes.length * sceneDurationMs;
      const ctx = canvas.getContext("2d")!;
      const startTime = performance.now();

      await new Promise<void>((resolve) => {
        const tick = () => {
          const elapsed = performance.now() - startTime;
          if (elapsed >= totalDurationMs) {
            setExportProgress(100);
            resolve();
            return;
          }
          const sIdx = Math.min(scenes.length - 1, Math.floor(elapsed / sceneDurationMs));
          const localElapsed = elapsed - sIdx * sceneDurationMs;
          const progress = Math.min(1, localElapsed / sceneDurationMs);
          const fadeAlpha = sIdx > 0 ? Math.min(1, localElapsed / 650) : 1;
          const sc = scenes[sIdx] ?? scenes[0];
          setExportProgress(Math.round((elapsed / totalDurationMs) * 100));

          if (sc) {
            drawSceneFrame(ctx, {
              currentImg: imgs[sIdx] ?? null,
              prevImg: sIdx > 0 ? imgs[sIdx - 1] ?? null : null,
              fadeAlpha,
              kenBurnsProgress: progress,
              sceneIndex: sIdx,
              totalScenes: scenes.length,
              title: sc.title,
              caption: sc.caption,
              particles: particlesRef.current,
              animateParticles: true,
            });
          }
          window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
      });

      recorder.stop();
      await stoppedPromise;
      void audioCtx?.close();

      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "super-ai-video.webm";
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast.success("הסרטון (WebM) נשמר בהצלחה! אפשר לשתף מיד בוואטסאפ.");
    } catch {
      toast.error("ייצוא הווידאו נכשל בדפדפן זה.");
    } finally {
      setExporting(false);
      setExportProgress(0);
    }
  }

  function shareWhatsApp() {
    const summary = `${title}\n${scenes.map((s, i) => `${i + 1}. ${s.caption}`).join("\n")}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(summary)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="relative aspect-video overflow-hidden bg-background">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="size-full object-contain"
        />

        {generatingImages && (
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-primary/30 bg-background/85 px-3 py-1.5 text-xs backdrop-blur">
            <LoaderCircle className="size-3.5 animate-spin text-primary" />
            <span>
              יוצר תמונות AI לסצנות ({loadedCount}/{scenes.length})
            </span>
          </div>
        )}

        {exporting && (
          <div className="absolute inset-0 grid place-items-center bg-background/75 backdrop-blur-sm">
            <div className="rounded-2xl border border-border bg-card p-5 text-center shadow-xl">
              <LoaderCircle className="mx-auto size-8 animate-spin text-primary" />
              <p className="mt-2 font-medium">מייצא סרטון WebM איכותי… {exportProgress}%</p>
              <p className="mt-1 text-xs text-muted-foreground">אל תסגרו את החלון עד סיום הרינדור</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{title}</h3>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Volume2 className="size-3.5" />
            סצנה {index + 1} מתוך {scenes.length} · תנועת Ken Burns, קריינות איטית (0.85x) וייצוא WebM
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={uploadInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              handleMorePhotosUpload(e.target.files);
              e.target.value = "";
            }}
          />

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={exporting}
            onClick={() => uploadInputRef.current?.click()}
          >
            <Upload className="size-4" />
            העלה תמונות מהמכשיר
          </Button>

          <Button
            type="button"
            variant={bgMusic ? "secondary" : "ghost"}
            size="icon"
            title={bgMusic ? "השתק מוזיקת רקע" : "הפעל מוזיקת רקע"}
            onClick={() => {
              const next = !bgMusic;
              setBgMusic(next);
              if (!next) stopMusic();
              else if (playing) startMusic();
            }}
          >
            <Music className={`size-4 ${bgMusic ? "text-primary" : "text-muted-foreground"}`} />
          </Button>

          <Button
            type="button"
            variant={!mutedVoice ? "secondary" : "ghost"}
            size="icon"
            title={mutedVoice ? "הפעל קריינות" : "השתק קריינות"}
            onClick={() => setMutedVoice((m) => !m)}
          >
            {mutedVoice ? <VolumeX className="size-4 text-muted-foreground" /> : <Volume2 className="size-4 text-primary" />}
          </Button>

          <Button type="button" variant="outline" size="icon" aria-label="התחלה מחדש" disabled={exporting} onClick={restart}>
            <RotateCcw className="size-4" />
          </Button>

          <Button
            type="button"
            className="bg-gold text-primary-foreground"
            disabled={exporting}
            onClick={playing ? pause : play}
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            {playing ? "השהיה" : "ניגון"}
          </Button>

          <Button
            type="button"
            variant="default"
            disabled={exporting}
            onClick={() => void downloadWebM()}
          >
            {exporting ? <LoaderCircle className="size-4 animate-spin" /> : <Download className="size-4" />}
            הורד סרטון (WebM)
          </Button>

          <Button type="button" variant="ghost" size="icon" title="שיתוף טקסט לוואטסאפ" onClick={shareWhatsApp}>
            <Share2 className="size-4" />
          </Button>
        </div>
      </div>

      {scenes.length > 0 && (
        <div className="flex gap-2 overflow-x-auto border-t border-border/60 bg-background/40 px-4 py-2.5">
          {scenes.map((sc, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                if (exporting) return;
                prevIndexRef.current = indexRef.current;
                indexRef.current = i;
                sceneStartRef.current = performance.now();
                setIndex(i);
                if (playingRef.current) narrateAndAdvance(i);
              }}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-colors ${
                i === index ? "border-primary bg-primary/15 text-foreground" : "border-border bg-card/70 text-muted-foreground hover:text-foreground"
              }`}
            >
              {imageUrls[i] ? (
                <img src={imageUrls[i]!} alt={sc.title} className="size-7 rounded object-cover" />
              ) : (
                <span className="grid size-7 place-items-center rounded bg-secondary text-[10px]">
                  {generatingImages ? "…" : i + 1}
                </span>
              )}
              <span className="max-w-[110px] truncate">{sc.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
