import { ArrowUpRight, BadgeCheck, Sparkles } from "lucide-react";
import { officialLinks, specialists } from "../data.js";

const tagStyles = [
  "bg-neuro-blue/10 text-neuro-blue",
  "bg-neuro-pink/10 text-neuro-pink",
  "bg-neuro-yellow/30 text-neuro-blue",
];

export default function Specialists() {
  return (
    <section id="especialistas" className="relative overflow-hidden bg-gradient-to-b from-white via-neuro-blue/[0.045] to-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="absolute -left-20 top-24 h-56 w-56 rounded-full bg-neuro-pink/10 blur-3xl" />
      <div className="absolute -right-20 bottom-24 h-72 w-72 rounded-full bg-neuro-yellow/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-neuro-blue/10 px-4 py-2 text-sm font-black text-neuro-blue">
              <Sparkles className="h-4 w-4 text-neuro-pink" />
              Equipo Neurobaby
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-black leading-tight text-neuro-blue sm:text-5xl lg:text-6xl">
              Especialistas reales detrás del acompañamiento de cada niño
            </h2>
          </div>
          <a
            href={officialLinks.contact}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-neuro-blue/10 bg-white px-5 py-3 text-sm font-black text-neuro-pink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-pink hover:text-white hover:shadow-xl"
          >
            Contactar al equipo
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="mobile-scroll -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {specialists.map((person, index) => (
            <article
              key={person.name}
              data-reveal="zoom"
              style={{ "--reveal-delay": `${index * 70}ms` }}
              className="magnetic-card group relative min-w-[84%] snap-start overflow-hidden rounded-[2rem] border border-neuro-blue/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:min-w-0"
            >
              <div className="relative overflow-hidden rounded-[1.6rem] bg-neuro-blue/5">
                <img
                  src={person.image}
                  alt={`Foto oficial de ${person.name}`}
                  className="h-72 w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  width="420"
                  height="288"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/90 p-3 shadow-lg backdrop-blur-md">
                  <h3 className="text-lg font-black leading-tight text-neuro-blue">{person.name}</h3>
                  <p className="mt-1 text-sm font-bold text-gray-500">{person.role}</p>
                </div>
              </div>

              <div className="p-3 pt-5">
                <div className="inline-flex items-center gap-2 rounded-2xl bg-neuro-pink/10 px-4 py-3 text-sm font-black text-neuro-pink">
                  <BadgeCheck className="h-4 w-4" />
                  {person.badge}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {person.tags.map((tag, index) => (
                    <span key={tag} className={`rounded-full px-3 py-1.5 text-xs font-black ${tagStyles[index]}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
