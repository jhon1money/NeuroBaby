import { CalendarCheck, Mail, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { contactInfo, officialLinks } from "../data.js";

export default function FinalCTA() {
  return (
    <section id="contacto" className="px-4 py-20 sm:px-6 lg:px-8">
      <div data-reveal="zoom" className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-neuro-blue via-neuro-blue to-neuro-pink px-6 py-16 text-center shadow-2xl shadow-neuro-blue/20 sm:px-10 lg:py-24">
        <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-44 w-44 rounded-full bg-neuro-yellow/25 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-black text-white backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-neuro-yellow" />
            Agenda tu evaluación en Neurobaby RD
          </p>
          <h2 className="mt-6 text-balance text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
            ¿Listo para acompañar el desarrollo de tu pequeño?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-sky-50">
            Escríbenos, llámanos o visita nuestra sede en Santo Domingo Este. El primer paso puede ser una conversación clara.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={officialLinks.whatsapp}
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-black text-neuro-blue shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-neuro-yellow"
            >
              <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" />
              WhatsApp
            </a>
            <a
              href={officialLinks.contact}
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-white/40 bg-white/10 px-8 py-4 text-base font-black text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20"
            >
              <CalendarCheck className="h-5 w-5" />
              Formulario oficial
            </a>
          </div>

          <div className="mt-10 grid gap-3 text-left md:grid-cols-3">
            <ContactPill icon={Phone} label="Teléfonos" value={contactInfo.phones.join(" / ")} />
            <ContactPill icon={Mail} label="Correo" value={contactInfo.emails[0]} />
            <ContactPill icon={MapPin} label="Ubicación" value={contactInfo.shortAddress} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPill({ icon: Icon, label, value }) {
  return (
    <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md">
      <Icon className="h-5 w-5 text-neuro-yellow" />
      <p className="mt-3 text-xs font-black uppercase text-white/60">{label}</p>
      <p className="mt-1 text-sm font-black">{value}</p>
    </div>
  );
}
