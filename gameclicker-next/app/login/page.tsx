"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    if (res?.error) {
      setError("Credenciales inválidas");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 relative z-10">
      <form onSubmit={handleSubmit} className="bg-cardBg/90 backdrop-blur-md p-8 rounded-xl border-2 border-neonBlue w-full max-w-md shadow-[0_0_30px_rgba(0,240,255,0.2)]">
        <h2 className="text-3xl font-orbitron font-bold text-neonBlue mb-6 text-center drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]">LOGIN</h2>
        {error && <p className="text-red-500 text-sm mb-4 text-center bg-red-500/10 py-2 border border-red-500/30 rounded">{error}</p>}
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-gray-300 font-orbitron">EMAIL</label>
            <input type="email" required className="w-full bg-black/60 border border-gray-600 rounded p-3 text-white focus:border-neonBlue focus:ring-1 focus:ring-neonBlue focus:outline-none transition-all" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-300 font-orbitron">PASSWORD</label>
            <input type="password" required className="w-full bg-black/60 border border-gray-600 rounded p-3 text-white focus:border-neonBlue focus:ring-1 focus:ring-neonBlue focus:outline-none transition-all" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="w-full mt-8 py-3 bg-neonBlue/20 border border-neonBlue text-neonBlue font-orbitron font-bold text-lg rounded hover:bg-neonBlue hover:text-black transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]">
            ENTRAR AL JUEGO
          </button>
        </div>
        
        <p className="mt-6 text-center text-sm text-gray-400">
          ¿No tienes cuenta? <Link href="/register" className="text-neonPurple hover:text-white transition-colors underline decoration-neonPurple/50 underline-offset-4">Regístrate</Link>
        </p>
      </form>
    </div>
  );
}
