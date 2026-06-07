import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { contactInfo, officialLinks, services, therapyGroups } from "../data.js";

const social = [
  { label: "Instagram", icon: Instagram, href: officialLinks.instagram },
  { label: "Facebook", icon: Facebook, href: officialLinks.website },
  { label: "LinkedIn", icon: Linkedin, href: officialLinks.website },
  { label: "Twitter", icon: Twitter, href: officialLinks.website },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-neuro-blue text-white">
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <a href="#inicio" className="inline-flex items-center" aria-label="Neurobaby inicio">
                <img src="/official/neurobaby-logo-white.png" alt="Neurobaby" className="h-20 w-auto object-contain" />
              </a>
              <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
                Psicología, estimulación temprana y servicios pediátricos especializados para bebés, niños, adolescentes y familias.
              </p>
              <div className="mt-5 flex gap-3">
                {social.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-pink"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            <FooterColumn title="Servicios" items={services.slice(0, 5).map((service) => service.title)} href={officialLinks.services} />
            <FooterColumn title="Terapias" items={therapyGroups[0].items.slice(0, 6)} href={officialLinks.services} />

            <div>
              <h3 className="text-base font-black text-white">Contacto</h3>
              <ul className="mt-5 space-y-4 text-sm font-semibold text-white/70">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-neuro-yellow" />
                  <a href={officialLinks.maps} className="transition-colors hover:text-white">{contactInfo.address}</a>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-neuro-yellow" />
                  <span>{contactInfo.phones.join(" / ")}</span>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-neuro-yellow" />
                  <span>{contactInfo.emails[0]}</span>
                </li>
              </ul>
              <div className="mt-5 rounded-2xl bg-white/10 p-4 text-sm font-bold text-white/80">
                <p>{contactInfo.hours[0]}</p>
                <p className="mt-1">{contactInfo.hours[1]}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm font-semibold text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Neurobaby RD. Información tomada de su página oficial.</p>
            <div className="flex gap-5">
              <a href={officialLinks.website} className="transition-colors hover:text-white">
                Web oficial
              </a>
              <a href={officialLinks.contact} className="transition-colors hover:text-white">
                Contacto
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items, href }) {
  return (
    <div>
      <h3 className="text-base font-black text-white">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item}>
            <a href={href} className="text-sm font-semibold text-white/70 transition-colors hover:text-neuro-yellow">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
