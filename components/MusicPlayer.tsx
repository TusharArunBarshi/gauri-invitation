"use client";

import { useEffect, useRef, useState } from "react";
import { invitation } from "@/data/invitation";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const handlePlay = () => {
      setPlaying(true);
    };

    const handlePause = () => {
      setPlaying(false);
    };

    const handleEnded = () => {
      setPlaying(false);
    };

    const startMusic = async () => {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    };

    window.addEventListener(
      "gauri-start-music",
      startMusic
    );

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      window.removeEventListener(
        "gauri-start-music",
        startMusic
      );

      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={invitation.music.src}
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={
          playing
            ? "संगीत बंद करा"
            : "संगीत सुरू करा"
        }
        className="fixed right-4 z-[300] flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#b58a3a] bg-[#741c24] text-2xl text-[#f7f0df] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          bottom:
            "calc(1rem + env(safe-area-inset-bottom))",
        }}
      >
        {playing ? "♫" : "♪"}

        {playing && (
          <span className="absolute inset-0 animate-ping rounded-full border border-[#b58a3a] opacity-30" />
        )}
      </button>
    </>
  );
}