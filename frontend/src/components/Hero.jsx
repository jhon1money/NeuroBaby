import { ArrowRight, Baby, CheckCircle2, MessageCircle, Sparkles, Stethoscope } from "lucide-react";
import { contactInfo, officialLinks } from "../data.js";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-neuro-pink/10 blur-3xl" />
      <div className="absolute right-0 top-16 h-96 w-96 rounded-full bg-neuro-blue/10 blur-3xl" />
      <div className="absolute left-1/2 top-28 h-64 w-64 -translate-x-1/2 rounded-full bg-neuro-yellow/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal="left" className="relative z-10">
          <div className="mb-6 inline-flex animate-float items-center gap-2 rounded-full border border-neuro-pink/15 bg-white/80 px-4 py-2 text-sm font-black text-neuro-pink shadow-sm backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-neuro-yellow" />
            Centro de psicología y estimulación temprana
          </div>

          <h1 className="max-w-4xl text-balance text-5xl font-black leading-[0.95] text-neuro-blue sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Desbloquea el potencial de tu bebé{" "}
            <span className="brand-gradient-text">desde el primer día.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 sm:text-xl">
            En Neurobaby somos aliados de las familias en estimulación temprana, neurodesarrollo y cuidado pediátrico especializado para bebés, niños y adolescentes.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={officialLinks.whatsapp}
              className="group relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-2xl bg-neuro-pink px-7 py-4 text-base font-black text-white shadow-pink transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-blue"
            >
              <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-white/25 blur-xl transition-transform duration-700 group-hover:translate-x-[220%]" />
              Agendar evaluación
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#servicios"
              className="group inline-flex min-h-14 items-center justify-center rounded-2xl border-2 border-neuro-blue/15 bg-white/80 px-7 py-4 text-base font-black text-neuro-blue shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neuro-pink hover:text-neuro-pink hover:shadow-xl"
            >
              Ver servicios
              <span className="ml-3 h-2 w-2 rounded-full bg-neuro-yellow transition-transform duration-300 group-hover:scale-[2.2]" />
            </a>
          </div>

          <div className="mt-8 grid gap-3 text-sm font-bold text-gray-600 sm:grid-cols-3">
            {["Neurociencia aplicada", "Desarrollo integral", "Apoyo familiar"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-neuro-blue/10">
                <CheckCircle2 className="h-5 w-5 text-neuro-green" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div data-reveal="right" className="relative z-10 mx-auto w-full max-w-[42rem] lg:mr-0">
          <div className="liquid-badge absolute -left-2 top-10 z-20 w-fit max-w-[calc(100%-1rem)] animate-float rounded-[1.65rem] px-4 py-3 sm:-left-8">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-neuro-blue/90 text-white shadow-glow">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-gray-400">Consultas</p>
                <p className="text-base font-black text-neuro-blue">Pediátricas</p>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-[2.4rem] border border-white/80 bg-white/50 p-2 shadow-glow backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <div className="relative min-h-[32rem] overflow-hidden rounded-[2rem] bg-neuro-blue sm:min-h-[36rem]">
              <img
                src="/official/hero-2.webp"
                alt="Especialista acompañando a un niño durante una evaluación"
                className="hero-kenburns absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neuro-blue/45 via-white/0 to-white/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_78%,rgba(255,255,255,0.34),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.24),transparent_24%)]" />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <div className="liquid-glass liquid-surface rounded-[2rem] p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[1.35rem] bg-neuro-yellow/90 text-neuro-blue shadow-sunny">
                      <Baby className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="inline-flex rounded-full bg-white/30 px-3 py-1 text-xs font-black uppercase text-neuro-pink backdrop-blur-md">
                        Ruta de desarrollo
                      </p>
                      <h2 className="mt-3 max-w-xl text-2xl font-black leading-tight text-neuro-blue sm:text-3xl">
                        Evaluación, plan y seguimiento familiar
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-neuro-blue/70">
                        {contactInfo.hours[0]}. {contactInfo.hours[1]}.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
                    <a
                      href={`tel:${contactInfo.phones[0]}`}
                      className="liquid-button liquid-button-blue rounded-2xl px-4 py-3 text-center text-sm font-black text-white transition-all hover:-translate-y-0.5"
                    >
                      {contactInfo.phones[0]}
                    </a>
                    <a
                      href={officialLinks.whatsapp}
                      className="liquid-button liquid-button-green inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-black text-white transition-all hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-6 top-6 hidden h-28 w-28 overflow-hidden rounded-full border-[6px] border-white/85 shadow-xl lg:block">
            <img src="/official/hero-3.webp" alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
