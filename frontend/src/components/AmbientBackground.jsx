export default function AmbientBackground() {
  const clouds = [
    { left: "2%", top: "8%", width: "20rem", duration: "42s", delay: "-8s", opacity: 0.72, drift: "38px", endDrift: "-28px" },
    { left: "17%", top: "23%", width: "12rem", duration: "34s", delay: "-20s", opacity: 0.62, drift: "-22px", endDrift: "16px" },
    { left: "30%", top: "36%", width: "28rem", duration: "58s", delay: "-29s", opacity: 0.58, drift: "46px", endDrift: "-34px" },
    { left: "51%", top: "51%", width: "16rem", duration: "40s", delay: "-16s", opacity: 0.68, drift: "-34px", endDrift: "24px" },
    { left: "66%", top: "67%", width: "32rem", duration: "66s", delay: "-42s", opacity: 0.54, drift: "40px", endDrift: "-30px" },
    { left: "83%", top: "84%", width: "14rem", duration: "36s", delay: "-11s", opacity: 0.66, drift: "-26px", endDrift: "20px" },
  ];

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <span className="ambient-orb left-[8%] top-[18%] h-56 w-56 bg-neuro-pink/10" />
        <span className="ambient-orb right-[4%] top-[34%] h-72 w-72 bg-neuro-blue/10 [animation-delay:1.7s]" />
        <span className="ambient-orb bottom-[8%] left-[22%] h-64 w-64 bg-neuro-yellow/20 [animation-delay:3.2s]" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[105vh] z-0 overflow-hidden">
        {clouds.map((cloud, index) => (
          <svg
            key={index}
            className="puffy-cloud"
            viewBox="0 0 420 210"
            role="img"
            style={{
              "--cloud-left": cloud.left,
              "--cloud-top": cloud.top,
              "--cloud-width": cloud.width,
              "--cloud-duration": cloud.duration,
              "--cloud-delay": cloud.delay,
              "--cloud-opacity": cloud.opacity,
              "--cloud-drift": cloud.drift,
              "--cloud-end-drift": cloud.endDrift,
            }}
          >
            <defs>
              <radialGradient id={`cloud-light-${index}`} cx="36%" cy="24%" r="78%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="48%" stopColor="#f8fdff" />
                <stop offset="100%" stopColor="#d7eef8" />
              </radialGradient>
              <linearGradient id={`cloud-shadow-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
                <stop offset="72%" stopColor="#005691" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#005691" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <path
              className="cloud-silhouette"
              fill={`url(#cloud-light-${index})`}
              d="M83 155C50 155 25 133 25 103C25 76 46 55 73 55C80 38 98 27 119 27C135 27 149 34 159 45C171 18 199 4 231 10C260 16 282 40 286 68C301 60 321 61 338 71C361 84 373 108 367 132C392 135 409 152 409 174C409 196 390 210 360 210H83C49 210 22 188 22 162C22 159 22 157 23 154C40 164 60 166 83 155Z"
            />
            <path
              className="cloud-soft-shadow"
              fill={`url(#cloud-shadow-${index})`}
              d="M73 151C99 169 133 165 154 144C174 166 218 170 243 146C267 163 311 160 334 137C359 151 386 150 404 136C399 179 376 204 337 206H83C51 206 27 187 24 160C38 164 56 162 73 151Z"
            />
            <ellipse className="cloud-highlight" cx="194" cy="55" rx="82" ry="38" />
            <ellipse className="cloud-bottom-shadow" cx="218" cy="181" rx="154" ry="25" />
          </svg>
        ))}
      </div>
    </>
  );
}
