import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { contactInfo, officialLinks } from "../data.js";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="mobile-contact-dock fixed inset-x-0 bottom-0 z-[60] px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-5 md:hidden">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/95 to-transparent" />
        <div className="relative grid grid-cols-[1fr_1.25fr] gap-2 rounded-[1.6rem] border border-white/70 bg-white/[0.78] p-2 shadow-2xl shadow-neuro-blue/15 backdrop-blur-2xl">
          <a
            href={`tel:${contactInfo.phones[0]}`}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-[1.2rem] bg-neuro-blue px-3 text-sm font-black text-white shadow-glow transition-transform active:scale-[0.98]"
            aria-label="Llamar a Neurobaby"
          >
            <Phone className="h-4 w-4" />
            Llamar
          </a>
          <a
            href={officialLinks.whatsapp}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-[1.2rem] bg-[#25d366] px-3 text-sm font-black text-white shadow-2xl shadow-emerald-400/30 transition-transform active:scale-[0.98]"
            aria-label="Agendar por WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="fixed bottom-5 right-4 z-[60] hidden flex-col items-end gap-3 md:flex sm:bottom-6 sm:right-6">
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
    </>
  );
}
