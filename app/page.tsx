"use client";

import { useState } from "react";
import OpeningScreen from "@/components/OpeningScreen";
import MainInvitation from "@/components/MainInvitation";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <MusicPlayer />

      {!entered && (
        <OpeningScreen
          onEnter={() => setEntered(true)}
        />
      )}

      {entered && <MainInvitation />}
    </>
  );
}