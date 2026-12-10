import { useEffect, useRef, useState } from "react";

type Rec = { lang: string; interimResults: boolean; continuous: boolean; start(): void; stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

/** Browser speech-to-text dictation (Hebrew). Groundwork for full voice conversation. */
export function useDictation(onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const ref = useRef<Rec | null>(null);

  useEffect(() => () => { ref.current?.stop(); }, []);

  function supported() {
    const w = window as unknown as Record<string, unknown>;
    return Boolean(w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]);
  }

  function toggle(): boolean {
    if (listening) { ref.current?.stop(); return true; }
    const w = window as unknown as Record<string, unknown>;
    const Ctor = (w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]) as (new () => Rec) | undefined;
    if (!Ctor) return false;
    const r = new Ctor();
    r.lang = "he-IL"; r.interimResults = false; r.continuous = false;
    r.onresult = (e) => {
      let t = "";
      for (let i = 0; i < e.results.length; i++) t += e.results[i]?.[0]?.transcript ?? "";
      if (t) onText(t);
    };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    ref.current = r;
    try { r.start(); } catch { return false; }
    setListening(true);
    return true;
  }
  return { listening, toggle, supported };
}
