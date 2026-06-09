import {
  Activity,
  ArrowUpRight,
  Brain,
  ClipboardCheck,
  Droplets,
  GraduationCap,
  HeartHandshake,
  Puzzle,
  Wind,
} from "lucide-react";
import { services, therapyGroups, officialLinks } from "../data.js";
import SectionHeader from "./SectionHeader.jsx";

const icons = {
  brain: Brain,
  lungs: Wind,
  kidney: Droplets,
  puzzle: Puzzle,
  school: GraduationCap,
  clipboard: ClipboardCheck,
  activity: Activity,
  heart: HeartHandshake,
};

const tones = {
  blue: "bg-neuro-blue/10 text-neuro-blue group-hover:bg-neuro-blue group-hover:text-white group-hover:shadow-glow",
  pink: "bg-neuro-pink/10 text-neuro-pink group-hover:bg-neuro-pink group-hover:text-white group-hover:shadow-pink",
  yellow: "bg-neuro-yellow/25 text-neuro-blue group-hover:bg-neuro-yellow group-hover:text-neuro-blue group-hover:shadow-sunny",
  cyan: "bg-neuro-cyan/20 text-neuro-blue group-hover:bg-neuro-cyan group-hover:text-neuro-blue group-hover:shadow-glow",
  green: "bg-neuro-green/10 text-neuro-green group-hover:bg-neuro-green group-hover:text-white group-hover:shadow-mint",
};

export default function Services() {
  return (
    <section id="servicios" className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-neuro-blue/[0.04] to-transparent" />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Servicios oficiales"
          title="Consultas, evaluaciones, estudios y terapias en un solo lugar"
          description="Neurobaby integra neurología pediátrica, neurodesarrollo, psicología, estimulación y estudios diagnósticos para acompañar a cada familia con una ruta clara."
        />

        <div className="mobile-scroll -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <article
                key={service.title}
                data-reveal="zoom"
                style={{ "--reveal-delay": `${index * 55}ms` }}
                className="magnetic-card group relative min-w-[82%] snap-start overflow-hidden rounded-3xl border border-neuro-blue/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-neuro-pink/20 hover:shadow-xl sm:min-w-0 sm:p-6"
              >
                <span className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-neuro-pink/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                <div
                  className={`grid h-16 w-16 place-items-center rounded-3xl shadow-sm transition-all duration-300 group-hover:rotate-3 group-hover:shadow-xl ${tones[service.tone]}`}
                >
                  <Icon className="h-8 w-8" strokeWidth={2.2} />
                </div>
                <h3 className="mt-6 text-2xl font-black text-neuro-blue">{service.title}</h3>
                <p className="mt-3 min-h-24 text-sm leading-7 text-gray-600 sm:min-h-28">{service.description}</p>
                <a
                  href={officialLinks.services}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-black text-neuro-pink opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                >
                  Saber más
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>

        <div id="terapias" className="mobile-scroll -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:mt-14 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {therapyGroups.map((group, index) => (
            <article
              key={group.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` }}
              className="relative min-w-[84%] snap-start overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-white to-neuro-blue/[0.04] p-5 shadow-sm ring-1 ring-neuro-blue/10 sm:min-w-0 sm:p-6"
            >
              <span className="absolute right-5 top-5 text-8xl font-black text-neuro-blue/[0.04]">{`0${index + 1}`}</span>
              <h3 className="relative text-2xl font-black text-neuro-blue">{group.title}</h3>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-neuro-blue/10 bg-white px-3 py-2 text-xs font-black text-gray-600 shadow-sm transition-colors hover:border-neuro-pink/30 hover:text-neuro-pink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
