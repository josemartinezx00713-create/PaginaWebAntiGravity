"use client";

import { useProgress } from "@/hooks/useProgress";
import GameButton from "@/components/GameButton";
import UpgradesPanel from "@/components/UpgradesPanel";
import { ParticlesCanvas, ParticlesHandle } from "@/components/ParticlesCanvas";
import { useRef } from "react";
import { signOut } from "next-auth/react";

export default function Dashboard() {
  const { state, loaded, effClickPower, effAutoPower, addClick, buyInfo, buyUpgrade } = useProgress();
  const particlesRef = useRef<ParticlesHandle>(null);

  if (!loaded) return <div className="min-h-screen bg-background flex flex-col items-center justify-center font-orbitron text-2xl text-neonBlue animate-pulse">CARGANDO PROGRESO...</div>;

  const handleBuy = (id: string) => {
    buyUpgrade(id);
  };

  const getCost = (id: string) => {
    const info = buyInfo(id);
    return info ? info.cost : 0n;
  };

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-background">
      <ParticlesCanvas ref={particlesRef} />
      
      {/* Left side: Main Game */}
      <div className="flex-1 flex flex-col relative z-20 w-full md:w-[60%] xl:w-[70%]">
        <header className="flex justify-between items-center p-6 bg-black/80 border-b-2 border-neonPurple shadow-[0_0_20px_rgba(255,0,255,0.2)]">
          <div className="font-orbitron text-3xl md:text-5xl font-black text-white drop-shadow-[0_0_20px_#00f0ff] tracking-widest break-all">
            {state.xp.toLocaleString()} <span className="text-neonBlue text-2xl md:text-4xl">XP</span>
          </div>
          <button 
            onClick={() => signOut({ callbackUrl: "/" })}
            className="px-5 py-2 border-2 border-red-500/50 text-red-500 rounded font-orbitron font-bold text-sm transition-all hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(255,0,0,0.6)]"
          >
            LOGOUT
          </button>
        </header>

        <main className="flex-1 overflow-hidden relative flex flex-col items-center justify-center">
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes floatUp {
              0% { transform: translateY(0) scale(1.2); opacity: 1; }
              100% { transform: translateY(-120px) scale(0.8); opacity: 0; }
            }
          `}} />
          <GameButton 
            onAddClick={addClick} 
            effClickPower={effClickPower} 
            effAutoPower={effAutoPower} 
            particlesRef={particlesRef} 
          />
        </main>
      </div>

      {/* Right side: Upgrades Panel */}
      <div className="w-full md:w-[40%] xl:w-[30%] h-[50vh] md:h-screen z-30">
        <UpgradesPanel 
          xp={state.xp} 
          items={state.items} 
          getCost={getCost} 
          onBuy={handleBuy} 
          particlesRef={particlesRef} 
        />
      </div>
    </div>
  );
}
