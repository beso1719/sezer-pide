import { Clock, MapPin } from "lucide-react";
import { site } from "@/data/site";

export default function HoursLocation() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2">
        <div className="flex flex-col justify-center rounded-2xl border border-white/5 bg-surface p-8">
          <div className="flex items-center gap-3 text-accent">
            <Clock size={22} />
            <h3 className="font-serif text-2xl text-text">Çalışma Saatleri</h3>
          </div>
          <p className="mt-5 text-lg text-text">Her gün açığız</p>
          <p className="mt-1 text-3xl font-semibold text-accent">08:30 – 22:00</p>

          <div className="mt-8 flex items-start gap-3 text-muted">
            <MapPin size={20} className="mt-0.5 shrink-0 text-primary" />
            <p>{site.address}</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/5 shadow-xl">
          <iframe
            src={site.mapsEmbed}
            title="Sezer Pide Lahmacun Izgara konumu"
            className="h-full min-h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
