import Image from "next/image";
import { MessageCircle, UtensilsCrossed } from "lucide-react";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center">
      <Image
        src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1920&q=80"
        alt="Taş fırında pişen geleneksel Türk pidesi"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/75 to-bg" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-32">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent">
          Sakarya · Adapazarı
        </p>
        <h1 className="max-w-2xl font-serif text-4xl leading-tight text-text sm:text-6xl">
          Taş Fırından Sofranıza
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Geleneksel pide, közde lahmacun ve mangal ızgaranın buluştuğu yer.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-2"
          >
            <UtensilsCrossed size={18} /> Menüyü Gör
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-text/30 px-6 py-3 font-medium text-text transition-colors hover:border-accent hover:text-accent"
          >
            <MessageCircle size={18} /> WhatsApp'tan Sipariş Ver
          </a>
        </div>
      </div>
    </section>
  );
}
