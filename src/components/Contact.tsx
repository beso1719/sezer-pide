import { Phone, MessageCircle, Instagram, MapPin, Clock } from "lucide-react";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="bg-warm-grain bg-bg-alt py-24">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">
          İletişim
        </p>
        <h2 className="mt-3 font-serif text-4xl text-text sm:text-5xl">
          Afiyet olsun!
        </h2>
        <p className="mt-4 text-muted">
          Sipariş ve sorularınız için bize ulaşın, sıcak soframıza bekliyoruz.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-2"
          >
            <Phone size={18} /> {site.phoneDisplay}
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-text/30 px-6 py-3 font-medium text-text transition-colors hover:border-accent hover:text-accent"
          >
            <Instagram size={18} /> Instagram
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-muted sm:flex-row sm:justify-center sm:gap-8">
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} className="text-primary" /> {site.address}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock size={16} className="text-primary" /> {site.hours}
          </span>
        </div>
      </div>
    </section>
  );
}
