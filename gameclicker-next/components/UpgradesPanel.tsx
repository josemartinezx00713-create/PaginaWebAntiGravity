"use client";

import { UPGRADES } from "@/lib/upgrades";
import { ParticlesHandle } from "./ParticlesCanvas";
import React from "react";

export default function UpgradesPanel({ xp, items, getCost, onBuy, particlesRef }: { xp: bigint, items: Record<string, number>, getCost: (id: string) => bigint, onBuy: (id: string) => void, particlesRef: React.RefObject<ParticlesHandle | null> }) {
  
  const handleBuy = (e: React.MouseEvent, id: string) => {
    const cost = getCost(id);
    if (xp >= cost) {
      onBuy(id);
      
      // Explosion trigger
      if (particlesRef.current) {
        particlesRef.current.spawnBuy(e.clientX, e.clientY);
      }
      
      // Upgrade sound
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } catch(e) {}
    }
  };

  return (
    <div className="flex flex-col h-full bg-black/60 backdrop-blur border-l-2 border-neonBlue shadow-[-10px_0_30px_rgba(0,240,255,0.1)]">
      <h2 className="text-2xl font-orbitron font-bold text-center py-6 border-b border-neonBlue text-neonBlue bg-black/90 shadow-[0_5px_15px_rgba(0,240,255,0.2)] sticky top-0 z-20 tracking-wider">
        SETUP GAMER
      </h2>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {UPGRADES.map(upg => {
          const cost = getCost(upg.id);
          const owned = items[upg.id] || 0;
          const canAfford = xp >= cost;
          const isMax = upg.max ? owned >= upg.max : false;

          return (
            <div 
              key={upg.id}
              onClick={(e) => !isMax && handleBuy(e, upg.id)}
              className={`relative p-4 rounded-xl border-l-[6px] flex items-center gap-4 transition-all duration-300 overflow-hidden group
                ${isMax ? 'opacity-50 grayscale cursor-not-allowed bg-cardBg border-gray-600' : 
                  canAfford ? 'cursor-pointer hover:translate-x-[-8px] hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] bg-cardBg/80' : 'opacity-70 cursor-not-allowed bg-black/40'}
              `}
              style={{ borderLeftColor: upg.color }}
            >
              {canAfford && !isMax && (
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity"></div>
              )}
              
              <div className="text-4xl filter drop-shadow-[0_0_8px_currentColor]" style={{color: upg.color}}>
                {upg.icon}
              </div>
              <div className="flex-1 z-10">
                <div className="font-orbitron font-bold text-lg leading-tight" style={{color: upg.color}}>{upg.name}</div>
                <div className="text-xs text-gray-400 mb-1 mt-1 font-roboto">{upg.desc}</div>
                <div className="font-roboto font-bold text-neonGold drop-shadow-[0_0_5px_rgba(255,215,0,0.5)] bg-black/50 inline-block px-2 py-1 rounded">
                  {isMax ? 'MÁXIMO' : `Costo: ${cost.toLocaleString()} XP`}
                </div>
              </div>
              <div className="text-4xl font-orbitron font-black text-white/10 absolute right-4 top-1/2 -translate-y-1/2 group-hover:text-white/30 transition-colors z-0 pointer-events-none">
                x{owned}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
