"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });
    
    if (res.ok) {
      router.push("/login");
    } else {
      const data = await res.json();
      setError(data.message || "Error al registrar");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 relative z-10">
      <form onSubmit={handleSubmit} className="bg-cardBg/90 backdrop-blur-md p-8 rounded-xl border-2 border-neonPurple w-full max-w-md shadow-[0_0_30px_rgba(255,0,255,0.2)]">
        <h2 className="text-3xl font-orbitron font-bold text-neonPurple mb-6 text-center drop-shadow-[0_0_5px_rgba(255,0,255,0.8)]">NUEVO JUGADOR</h2>
        {error && <p className="text-red-500 text-sm mb-4 text-center bg-red-500/10 py-2 border border-red-500/30 rounded">{error}</p>}
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-gray-300 font-orbitron">GAMERTAG</label>
            <input type="text" required className="w-full bg-black/60 border border-gray-600 rounded p-3 text-white focus:border-neonPurple focus:ring-1 focus:ring-neonPurple focus:outline-none transition-all" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-300 font-orbitron">EMAIL</label>
            <input type="email" required className="w-full bg-black/60 border border-gray-600 rounded p-3 text-white focus:border-neonPurple focus:ring-1 focus:ring-neonPurple focus:outline-none transition-all" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-300 font-orbitron">PASSWORD</label>
            <input type="password" required className="w-full bg-black/60 border border-gray-600 rounded p-3 text-white focus:border-neonPurple focus:ring-1 focus:ring-neonPurple focus:outline-none transition-all" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="w-full mt-8 py-3 bg-neonPurple/20 border border-neonPurple text-neonPurple font-orbitron font-bold text-lg rounded hover:bg-neonPurple hover:text-black transition-all hover:shadow-[0_0_20px_rgba(255,0,255,0.6)]">
            REGISTRARME
          </button>
        </div>
        
        <p className="mt-6 text-center text-sm text-gray-400">
          ¿Ya tienes cuenta? <Link href="/login" className="text-neonBlue hover:text-white transition-colors underline decoration-neonBlue/50 underline-offset-4">Inicia Sesión</Link>
        </p>
      </form>
    </div>
  );
}
