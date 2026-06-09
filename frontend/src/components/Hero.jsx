import { ArrowRight, Baby, CheckCircle2, MessageCircle, Sparkles, Stethoscope } from "lucide-react";
import { contactInfo, officialLinks } from "../data.js";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white px-4 pb-10 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-neuro-pink/10 blur-3xl" />
      <div className="absolute right-0 top-16 h-96 w-96 rounded-full bg-neuro-blue/10 blur-3xl" />
      <div className="absolute left-1/2 top-28 h-64 w-64 -translate-x-1/2 rounded-full bg-neuro-yellow/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal="left" className="relative z-10 min-w-0">
          <div className="mb-5 inline-flex animate-float items-center gap-2 rounded-full border border-neuro-pink/15 bg-white/80 px-3.5 py-2 text-xs font-black text-neuro-pink shadow-sm backdrop-blur-md sm:mb-6 sm:px-4 sm:text-sm">
            <Sparkles className="h-4 w-4 text-neuro-yellow" />
            Centro de psicolog&iacute;a y estimulaci&oacute;n temprana
          </div>

          <h1 className="max-w-full text-balance text-[clamp(2.45rem,10.8vw,3.4rem)] font-black leading-[0.92] text-neuro-blue sm:max-w-4xl sm:text-6xl sm:leading-[0.95] lg:text-7xl xl:text-[5.5rem]">
            Desbloquea el potencial de tu beb&eacute;{" "}
            <span className="brand-gradient-text">desde el primer d&iacute;a.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:mt-6 sm:text-xl sm:leading-8">
            En Neurobaby somos aliados de las familias en estimulaci&oacute;n temprana, neurodesarrollo y cuidado pedi&aacute;trico especializado para beb&eacute;s, ni&ntilde;os y adolescentes.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-row sm:gap-4">
            <a
              href="/agendar"
              className="group relative inline-flex min-h-[3.25rem] min-w-0 items-center justify-center overflow-hidden rounded-2xl bg-neuro-pink px-3 py-3.5 text-sm font-black text-white shadow-pink transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-blue sm:min-h-14 sm:px-7 sm:py-4 sm:text-base"
            >
              <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-white/25 blur-xl transition-transform duration-700 group-hover:translate-x-[220%]" />
              <span className="relative">Agendar</span>
              <span className="relative hidden sm:inline">&nbsp;evaluaci&oacute;n</span>
              <ArrowRight className="relative ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
            </a>

            <a
              href="#servicios"
              className="group inline-flex min-h-[3.25rem] min-w-0 items-center justify-center rounded-2xl border-2 border-neuro-blue/15 bg-white/80 px-3 py-3.5 text-sm font-black text-neuro-blue shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neuro-pink hover:text-neuro-pink hover:shadow-xl sm:min-h-14 sm:px-7 sm:py-4 sm:text-base"
            >
              Servicios
              <span className="ml-2 h-2 w-2 rounded-full bg-neuro-yellow transition-transform duration-300 group-hover:scale-[2.2] sm:ml-3" />
            </a>
          </div>

          <div className="mobile-scroll -mx-4 mt-7 flex snap-x gap-3 overflow-x-auto px-4 pb-2 text-sm font-bold text-gray-600 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
            {["Neurociencia aplicada", "Desarrollo integral", "Apoyo familiar"].map((item) => (
              <span key={item} className="inline-flex min-w-max snap-start items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-neuro-blue/10 sm:min-w-0">
                <CheckCircle2 className="h-5 w-5 text-neuro-green" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div data-reveal="right" className="relative z-10 mx-auto w-full min-w-0 max-w-[42rem] lg:mr-0">
          <div className="liquid-badge absolute -left-2 top-10 z-20 w-fit max-w-[calc(100%-1rem)] animate-float rounded-[1.65rem] px-4 py-3 sm:-left-8">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-neuro-blue/90 text-white shadow-glow">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-gray-400">Consultas</p>
                <p className="text-base font-black text-neuro-blue">Pedi&aacute;tricas</p>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/50 p-1.5 shadow-glow backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:rounded-[2.4rem] sm:p-2">
            <div className="relative min-h-[27rem] overflow-hidden rounded-[1.65rem] bg-neuro-blue sm:min-h-[36rem] sm:rounded-[2rem]">
              <img
                src="/official/hero-2.webp"
                alt="Especialista acompanando a un nino durante una evaluacion"
                className="hero-kenburns absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neuro-blue/45 via-white/0 to-white/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_78%,rgba(255,255,255,0.34),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.24),transparent_24%)]" />

              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6">
                <div className="liquid-glass liquid-surface rounded-[1.6rem] p-4 sm:rounded-[2rem] sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[1.2rem] bg-neuro-yellow/90 text-neuro-blue shadow-sunny sm:h-14 sm:w-14 sm:rounded-[1.35rem]">
                      <Baby className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <p className="inline-flex rounded-full bg-white/30 px-3 py-1 text-xs font-black uppercase text-neuro-pink backdrop-blur-md">
                        Ruta de desarrollo
                      </p>
                      <h2 className="mt-3 max-w-xl text-xl font-black leading-tight text-neuro-blue sm:text-3xl">
                        Evaluaci&oacute;n, plan y seguimiento familiar
                      </h2>
                      <p className="mt-2 text-xs leading-5 text-neuro-blue/70 sm:text-sm sm:leading-6">
                        {contactInfo.hours[0]}. {contactInfo.hours[1]}.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 hidden grid-cols-2 gap-2 sm:mt-5 sm:grid sm:gap-3 sm:grid-cols-[0.9fr_1.1fr]">
                    <a
                      href={`tel:${contactInfo.phones[0]}`}
                      className="liquid-button liquid-button-blue rounded-2xl px-3 py-3 text-center text-xs font-black text-white transition-all hover:-translate-y-0.5 sm:px-4 sm:text-sm"
                    >
                      {contactInfo.phones[0]}
                    </a>
                    <a
                      href={officialLinks.whatsapp}
                      className="liquid-button liquid-button-green inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-xs font-black text-white transition-all hover:-translate-y-0.5 sm:px-4 sm:text-sm"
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
