import { useEffect, useState } from "react";
import { CalendarCheck, Instagram, Menu, Phone, X } from "lucide-react";
import { contactInfo, navLinks, officialLinks } from "../data.js";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#inicio");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 shadow-sm backdrop-blur-xl">
      <div className="hidden border-b border-neuro-blue/10 bg-neuro-blue text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs font-bold">
          <div className="flex items-center gap-5">
            {contactInfo.phones.map((phone) => (
              <a key={phone} href={`tel:${phone}`} className="inline-flex items-center gap-2 transition-colors hover:text-neuro-yellow">
                <Phone className="h-3.5 w-3.5" />
                {phone}
              </a>
            ))}
            <a href={officialLinks.maps} className="transition-colors hover:text-neuro-yellow">
              {contactInfo.shortAddress}
            </a>
          </div>
          <a href={officialLinks.instagram} className="inline-flex items-center gap-2 transition-colors hover:text-neuro-yellow">
            <Instagram className="h-3.5 w-3.5" />
            {contactInfo.instagram}
          </a>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Neurobaby inicio">
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-[1.3rem] bg-white shadow-sm ring-1 ring-neuro-blue/10 transition-transform duration-300 group-hover:scale-105">
            <img src="/official/neurobaby-logo.webp" alt="Neurobaby" className="h-12 w-12 object-contain" width="48" height="48" />
          </span>
          <span className="leading-none">
            <span className="block text-2xl font-black text-neuro-blue">Neurobaby</span>
            <span className="text-xs font-black uppercase text-neuro-pink">Psicología y Estimulación</span>
          </span>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-neuro-blue/10 bg-white/80 p-1 shadow-sm backdrop-blur-md md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative rounded-full px-4 py-2.5 text-sm font-black transition-all duration-300 hover:bg-neuro-blue hover:text-white ${
                activeHref === link.href ? "bg-neuro-blue text-white shadow-glow" : "text-gray-600"
              }`}
            >
              {link.label}
              <span className="absolute inset-x-4 -bottom-1 h-1 origin-left scale-x-0 rounded-full bg-neuro-pink transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <a
          href={officialLinks.contact}
          className="hidden items-center gap-2 rounded-full bg-neuro-pink px-5 py-3 text-sm font-black text-white shadow-pink transition-all duration-300 hover:-translate-y-0.5 hover:bg-neuro-blue hover:shadow-glow md:inline-flex"
        >
          <CalendarCheck className="h-4 w-4 animate-pulse-soft" />
          Agendar evaluación
        </a>

        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
          className="relative z-50 grid h-12 w-12 place-items-center rounded-2xl border border-neuro-blue/10 bg-white shadow-sm transition-all duration-300 hover:shadow-md md:hidden"
        >
          <Menu
            className={`absolute h-6 w-6 text-neuro-blue transition-all duration-300 ${
              isOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            className={`absolute h-6 w-6 text-neuro-pink transition-all duration-300 ${
              isOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-white/95 px-4 pb-8 pt-24 backdrop-blur-xl transition-all duration-500 md:hidden ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="mx-auto flex h-full max-w-md flex-col justify-between overflow-hidden rounded-[2rem] border border-neuro-blue/10 bg-white shadow-2xl">
          <div className="bg-neuro-blue p-6 text-white">
            <img src="/official/neurobaby-logo-white.png" alt="Neurobaby" className="h-16 w-auto object-contain" />
            <p className="mt-4 text-sm font-semibold text-white/80">Psicología, estimulación temprana y servicios pediátricos especializados.</p>
          </div>
          <div className="space-y-2 p-5">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-4 text-xl font-black text-neuro-blue transition-all duration-300 hover:bg-neuro-pink/10 hover:text-neuro-pink"
                style={{ transitionDelay: isOpen ? `${index * 45}ms` : "0ms" }}
              >
                {link.label}
                <span className="h-2 w-2 rounded-full bg-neuro-yellow" />
              </a>
            ))}
          </div>

          <div className="p-5">
            <a
              href={officialLinks.whatsapp}
              onClick={() => setIsOpen(false)}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-neuro-pink px-6 py-4 text-base font-black text-white shadow-pink transition-transform duration-300 hover:scale-[1.02]"
            >
              <CalendarCheck className="h-5 w-5" />
              Agendar evaluación
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
