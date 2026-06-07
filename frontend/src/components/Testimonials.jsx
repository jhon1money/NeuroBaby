import { Baby, Brain, HeartHandshake, Puzzle, Sparkles, Star } from "lucide-react";
import { differentials } from "../data.js";

const accents = {
  blue: "from-neuro-blue/[0.08] to-white border-neuro-blue/10 text-neuro-blue",
  pink: "from-neuro-pink/[0.08] to-white border-neuro-pink/10 text-neuro-pink",
  yellow: "from-neuro-yellow/25 to-white border-neuro-yellow/40 text-neuro-blue",
  green: "from-neuro-green/[0.09] to-white border-neuro-green/10 text-neuro-green",
  cyan: "from-neuro-cyan/20 to-white border-neuro-cyan/30 text-neuro-blue",
};

const icons = [Brain, Baby, Puzzle, HeartHandshake, Sparkles];
const layout = {
  wide: "lg:col-span-2",
  default: "",
};

export default function Testimonials() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full bg-neuro-yellow/25 px-4 py-2 text-sm font-black text-neuro-blue">
            El enfoque Neurobaby
          </p>
          <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-neuro-blue sm:text-5xl lg:text-6xl">
            Ciencia, juego y familia trabajando juntos
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Tomamos los pilares de la página oficial y los convertimos en una experiencia clara, moderna y fácil de recorrer.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-4">
          {differentials.map((item, index) => {
            const Icon = icons[index];

            return (
              <article
                key={item.title}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 85}ms` }}
                className={`magnetic-card group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  accents[item.accent]
                } ${layout[item.size || "default"]}`}
              >
                <Star className="absolute -right-5 -top-5 h-28 w-28 text-current opacity-[0.06]" />
                <div className="relative z-10">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-current shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-black text-neuro-blue">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
