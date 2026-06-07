import AnimatedCounter from "./AnimatedCounter.jsx";
import { stats } from "../data.js";

export default function StatsCounter() {
  return (
    <section className="relative px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-neuro-blue p-2 shadow-glow">
        <div className="grid gap-2 rounded-[1.55rem] bg-white/10 p-2 backdrop-blur-md md:grid-cols-3">
          {stats.map((stat, index) => (
            <article
              key={stat.label}
              data-reveal="zoom"
              style={{ "--reveal-delay": `${index * 90}ms` }}
              className="group rounded-[1.35rem] border border-white/20 bg-white/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >
              <p className="text-5xl font-black text-neuro-blue sm:text-6xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <h2 className="mt-3 text-lg font-black text-neuro-pink">{stat.label}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">{stat.detail}</p>
              <span className="mt-5 block h-1.5 w-16 rounded-full bg-gradient-to-r from-neuro-pink via-neuro-yellow to-neuro-green transition-all duration-300 group-hover:w-28" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
