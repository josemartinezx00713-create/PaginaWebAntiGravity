"use client";

import { useRef, useState } from "react";
import { ParticlesHandle } from "./ParticlesCanvas";

export default function GameButton({ onAddClick, effClickPower, effAutoPower, particlesRef }: { onAddClick: () => void, effClickPower: number, effAutoPower: number, particlesRef: React.RefObject<ParticlesHandle | null> }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [isShaking, setShaking] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    onAddClick();
    
    // Play sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch(e) {}

    // Shake
    setShaking(true);
    setTimeout(() => setShaking(false), 100);

    // Particle
    if (particlesRef.current) {
      particlesRef.current.spawnClick(e.clientX, e.clientY, effClickPower);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center relative w-full h-full">
      <button 
        ref={btnRef}
        onClick={handleClick}
        className={`relative w-64 h-64 md:w-96 md:h-96 rounded-full border-none outline-none group flex flex-col justify-center items-center transition-transform hover:scale-105 active:scale-95 ${isShaking ? 'animate-shake' : ''}`}
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.15)_0%,transparent_70%)] animate-pulseFast shadow-[0_0_60px_rgba(0,240,255,0.3),inset_0_0_40px_rgba(255,0,255,0.3)] z-0"></div>
        <svg viewBox="0 0 100 100" width="120" height="120" xmlns="http://www.w3.org/2000/svg" className="z-10 drop-shadow-[0_0_15px_#00f0ff] mb-4 group-active:translate-y-2 transition-transform">
            <rect x="10" y="25" width="80" height="50" rx="25" fill="#222" stroke="#00f0ff" strokeWidth="2"/>
            <rect x="22" y="40" width="16" height="20" fill="#ff00ff" />
            <rect x="18" y="46" width="24" height="8" fill="#ff00ff" />
            <circle cx="72" cy="40" r="6" fill="#00ff00" />
            <circle cx="62" cy="50" r="6" fill="#ffd700" />
            <circle cx="82" cy="50" r="6" fill="#ff3333" />
        </svg>
        <span className="z-10 font-orbitron font-bold text-2xl md:text-3xl text-white drop-shadow-[0_0_10px_#ff00ff]">JUGAR</span>
      </button>

      <div className="mt-12 text-center text-neonGreen font-roboto bg-black/50 p-4 rounded-xl border border-neonGreen/30 shadow-[0_0_15px_rgba(0,255,0,0.1)]">
        <p className="text-xl mb-2">Poder de clic: <span className="font-bold drop-shadow-[0_0_5px_#00ff00]">{effClickPower.toLocaleString()} XP</span></p>
        <p className="text-xl">Auto-farmeo: <span className="font-bold drop-shadow-[0_0_5px_#00ff00]">{effAutoPower.toLocaleString()} XP/s</span></p>
      </div>
    </div>
  );
}
