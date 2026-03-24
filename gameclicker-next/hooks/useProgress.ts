"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { UPGRADES } from "@/lib/upgrades";

export interface GameState {
  xp: bigint;
  totalClicks: bigint;
  items: Record<string, number>;
  achievements: string[];
}

const DEFAULT_STATE: GameState = {
  xp: 0n,
  totalClicks: 0n,
  items: {},
  achievements: [],
};

const SAVE_INTERVAL_MS = 10000; // 10s auto-save

export function useProgress() {
  const [state, setState] = useState<GameState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  const lastSaveRef = useRef<number>(Date.now());
  const tickRef = useRef<number>(Date.now());

  // Compute calculated stats
  const clickPower = UPGRADES.filter(u => u.type === 'click').reduce((acc, u) => acc + (u.basePower * (state.items[u.id] || 0)), 1); // base 1
  const autoPower = UPGRADES.filter(u => u.type === 'auto').reduce((acc, u) => acc + (u.basePower * (state.items[u.id] || 0)), 0);
  const specialMult = UPGRADES.filter(u => u.type === 'special').reduce((acc, u) => acc + (u.basePower * (state.items[u.id] || 0)), 1.0); // base x1.0
  
  // Real effective powers (multiplier applied)
  const effClickPower = Math.floor(clickPower * specialMult);
  const effAutoPower = autoPower * specialMult;

  // Initial load
  useEffect(() => {
    const fetchDB = async () => {
      try {
        const res = await fetch("/api/progress");
        if (res.ok) {
          const data = await res.json();
          setState({
            xp: BigInt(data.xp || 0),
            totalClicks: BigInt(data.totalClicks || 0),
            items: data.items || {},
            achievements: data.achievements || []
          });
        }
      } catch (e) {
        console.error("Failed to load DB progress, falling back", e);
      }
      setLoaded(true);
    };
    fetchDB();
  }, []);

  const saveToDB = useCallback(async (currentState: GameState) => {
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          xp: currentState.xp.toString(),
          totalClicks: currentState.totalClicks.toString(),
          items: currentState.items,
          achievements: currentState.achievements,
        }),
      });
    } catch (e) {
      console.error("Auto-save failed", e);
    }
  }, []);

  // Sync / Auto-save Loop
  useEffect(() => {
    if (!loaded) return;
    const interval = setInterval(() => {
      saveToDB(state);
    }, SAVE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [loaded, state, saveToDB]);

  // Main Game Loop (Auto-farm) 10 times a second
  useEffect(() => {
    if (!loaded) return;
    let requestRef: number;

    const gameLoop = () => {
      const now = Date.now();
      const deltaSec = (now - tickRef.current) / 1000;
      tickRef.current = now;

      if (effAutoPower > 0) {
        const gain = effAutoPower * deltaSec;
        setState(prev => ({
          ...prev,
          xp: prev.xp + BigInt(Math.floor(gain)) // Since JS can't mix bigint and float directly, we approximate 10Hz steps
        }));
      }

      requestRef = requestAnimationFrame(gameLoop);
    };

    requestRef = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(requestRef);
  }, [loaded, effAutoPower]);

  const addClick = useCallback(() => {
    setState(prev => ({
      ...prev,
      xp: prev.xp + BigInt(effClickPower),
      totalClicks: prev.totalClicks + 1n
    }));
  }, [effClickPower]);

  const getCost = useCallback((id: string) => {
    const upg = UPGRADES.find(u => u.id === id);
    if (!upg) return 0;
    const owned = state.items[id] || 0;
    return BigInt(Math.floor(upg.baseCost * Math.pow(1.18, owned)));
  }, [state.items]);

  const buyInfo = useCallback((id: string) => {
    const upg = UPGRADES.find(u => u.id === id);
    if (!upg) return null;
    const owned = state.items[id] || 0;
    const cost = getCost(id);
    const canAfford = state.xp >= cost;
    const isMax = upg.max ? owned >= upg.max : false;

    return { upg, owned, cost, canAfford, isMax };
  }, [state.items, state.xp, getCost]);

  const buyUpgrade = useCallback((id: string) => {
    const info = buyInfo(id);
    if (!info || !info.canAfford || info.isMax) return false;

    setState(prev => ({
      ...prev,
      xp: prev.xp - info.cost,
      items: {
        ...prev.items,
        [id]: (prev.items[id] || 0) + 1
      }
    }));
    return true; // Success
  }, [buyInfo]);

  return {
    state,
    loaded,
    effClickPower,
    effAutoPower,
    specialMult,
    addClick,
    buyInfo,
    buyUpgrade,
    saveNow: () => saveToDB(state)
  };
}
