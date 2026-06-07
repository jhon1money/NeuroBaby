export default function SectionHeader({ eyebrow, title, description, align = "center", action }) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div data-reveal="up" className={`mx-auto flex max-w-3xl flex-col ${alignment}`}>
      <p className="rounded-full bg-neuro-pink/10 px-4 py-2 text-sm font-black text-neuro-pink">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-neuro-blue sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-lg leading-8 text-gray-600">{description}</p> : null}
      <span className="mt-5 h-1.5 w-28 origin-center animate-line-grow rounded-full bg-gradient-to-r from-neuro-blue via-neuro-pink to-neuro-yellow" />
      {action}
    </div>
  );
}
