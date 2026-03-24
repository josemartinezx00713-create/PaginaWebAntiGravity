import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const session = await auth();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none"></div>
      
      <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-neonBlue mb-6 drop-shadow-[0_0_20px_rgba(0,240,255,0.8)] z-10">
        GAMECLICKER PRO
      </h1>
      <p className="text-xl mb-12 text-gray-300 max-w-2xl font-roboto z-10">
        El juego incremental definitivo. Farméa XP, compra mejoras épicas y escala en el leaderboard global.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 z-10">
        <Link 
          href="/login" 
          className="px-8 py-4 bg-neonBlue/10 border-2 border-neonBlue text-neonBlue font-orbitron font-bold rounded hover:bg-neonBlue hover:text-black transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.8)] hover:-translate-y-1"
        >
          INICIAR SESIÓN
        </Link>
        <Link 
          href="/register" 
          className="px-8 py-4 bg-neonPurple/10 border-2 border-neonPurple text-neonPurple font-orbitron font-bold rounded hover:bg-neonPurple hover:text-black transition-all shadow-[0_0_15px_rgba(255,0,255,0.4)] hover:shadow-[0_0_30px_rgba(255,0,255,0.8)] hover:-translate-y-1"
        >
          CREAR CUENTA
        </Link>
      </div>
    </main>
  );
}
