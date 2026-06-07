import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { officialLinks } from "../data.js";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <a
        href={officialLinks.whatsapp}
        className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-[#25d366] pl-4 pr-5 text-sm font-black text-white shadow-2xl shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        aria-label="Agendar por WhatsApp"
      >
        <span className="absolute inset-0 -translate-x-full bg-white/20 blur-xl transition-transform duration-700 group-hover:translate-x-full" />
        <MessageCircle className="relative h-5 w-5" />
        <span className="relative hidden sm:inline">WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`grid h-12 w-12 place-items-center rounded-full bg-neuro-blue text-white shadow-glow transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-pink ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        aria-label="Volver arriba"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
