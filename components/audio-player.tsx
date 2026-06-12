"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Gauge, Headphones, Pause, Play, Square } from "lucide-react";

type Status = "idle" | "playing" | "paused";

const RATES = [1, 1.25, 1.5, 0.75];

/**
 * Split narration text into sentence-sized chunks (~220 chars max).
 * Short utterances avoid the well-known Chrome bug where long
 * SpeechSynthesis utterances silently stop mid-read.
 */
function chunkText(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*|\S[^.!?]*$/g) ?? [text];
  const chunks: string[] = [];
  let buf = "";
  for (const s of sentences) {
    if ((buf + s).length > 220 && buf) {
      chunks.push(buf.trim());
      buf = s;
    } else {
      buf += s;
    }
  }
  if (buf.trim()) chunks.push(buf.trim());
  return chunks.filter(Boolean);
}

export function AudioPlayer({ text }: { text: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [rateIdx, setRateIdx] = useState(0);
  const [chunkIdx, setChunkIdx] = useState(0);
  const [supported, setSupported] = useState(true);

  const chunks = useMemo(() => chunkText(text), [text]);

  // mutable session token: every (re)start bumps it so stale utterance
  // callbacks from a cancelled run can't advance the queue
  const session = useRef(0);
  const idxRef = useRef(0);
  const rateRef = useRef(RATES[0]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
    }
  }, []);

  const hardStop = useCallback(() => {
    session.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Switching lessons unmounts this player: kill any speech in flight.
  useEffect(() => {
    return () => hardStop();
  }, [hardStop, text]);

  const speakFrom = useCallback(
    (start: number) => {
      const synth = window.speechSynthesis;
      session.current += 1;
      const mySession = session.current;
      synth.cancel();

      const speakChunk = (i: number) => {
        if (mySession !== session.current) return;
        if (i >= chunks.length) {
          setStatus("idle");
          setChunkIdx(0);
          idxRef.current = 0;
          return;
        }
        idxRef.current = i;
        setChunkIdx(i);
        const u = new SpeechSynthesisUtterance(chunks[i]);
        u.rate = rateRef.current;
        u.onend = () => speakChunk(i + 1);
        u.onerror = () => {
          if (mySession === session.current) setStatus("idle");
        };
        synth.speak(u);
      };

      setStatus("playing");
      speakChunk(start);
    },
    [chunks]
  );

  const onPlayPause = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (status === "playing") {
      synth.pause();
      setStatus("paused");
    } else if (status === "paused") {
      synth.resume();
      setStatus("playing");
    } else {
      speakFrom(0);
    }
  };

  const onStop = () => {
    hardStop();
    setStatus("idle");
    setChunkIdx(0);
    idxRef.current = 0;
  };

  const onCycleRate = () => {
    const next = (rateIdx + 1) % RATES.length;
    setRateIdx(next);
    rateRef.current = RATES[next];
    // restart current sentence at the new speed if mid-playback
    if (status === "playing") speakFrom(idxRef.current);
  };

  const pct = status === "idle" ? 0 : Math.round((chunkIdx / Math.max(chunks.length, 1)) * 100);

  if (!supported) return null;

  return (
    <div className="mb-8 rounded-2xl border border-zinc-200/80 bg-zinc-50/60 px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-3">
        <button
          onClick={onPlayPause}
          aria-label={status === "playing" ? "Pause narration" : "Play narration"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white shadow-sm transition-all duration-150 hover:opacity-80 active:scale-95"
        >
          {status === "playing" ? (
            <Pause className="h-4.5 w-4.5" fill="currentColor" strokeWidth={0} />
          ) : (
            <Play className="ml-0.5 h-4.5 w-4.5" fill="currentColor" strokeWidth={0} />
          )}
        </button>
        <button
          onClick={onStop}
          disabled={status === "idle"}
          aria-label="Stop narration"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all duration-150 hover:border-zinc-300 hover:text-zinc-950 active:scale-95 disabled:opacity-40"
        >
          <Square className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
        </button>

        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-zinc-500">
            <Headphones className="h-3.5 w-3.5" />
            <span className="truncate">
              {status === "idle"
                ? "Listen to this lesson"
                : status === "paused"
                  ? "Paused"
                  : "Narrating…"}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/80">
            <div
              className="h-full rounded-full bg-zinc-900 transition-[width] duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <button
          onClick={onCycleRate}
          aria-label="Change narration speed"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 text-[13px] font-bold tabular-nums text-zinc-700 transition-all duration-150 hover:border-zinc-300 hover:text-zinc-950 active:scale-95"
        >
          <Gauge className="h-3.5 w-3.5" />
          {RATES[rateIdx]}×
        </button>
      </div>
    </div>
  );
}
