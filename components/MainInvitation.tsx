"use client";

import Hero from "@/components/Hero";
import EventSection from "@/components/EventSection";
import PhotoSection from "@/components/PhotoSection";
import LocationSection from "@/components/LocationSection";
import DecorativeFrame from "@/components/DecorativeFrame";
import ClosingSection from "@/components/ClosingSection";

export default function MainInvitation() {
  return (
    <DecorativeFrame>
      <div className="min-h-screen overflow-hidden">
        <Hero />
        <EventSection />
        <PhotoSection />
        <LocationSection />
        <ClosingSection />
      </div>
    </DecorativeFrame>
  );
}