import React from "react";
import bgVideo from "../assets/bg-video2.mp4"; // place video in src/assets

export default function BackgroundVideo({ children }) {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background video */}
      <video
        className="absolute top-0 left-0 w-full h-screen object-cover"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Overlay content */}
      <div className="relative z-10 flex items-center justify-center h-full bg-black/30 text-white">
        {children}
      </div>
    </div>
  );
}
