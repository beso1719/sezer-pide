import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="bg-bg-alt bg-warm-grain py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Hakkımızda
          </p>
          <h2 className="mt-3 font-serif text-3xl text-text sm:text-4xl">
            Yılların Ustalığı, Taş Fırının Sıcaklığı
          </h2>
          <div className="mt-5 h-1 w-16 rounded-full bg-primary" />
          <p className="mt-6 leading-relaxed text-muted">
            Sezer Pide Lahmacun Izgara, yılların ustalığını taş fırının
            sıcaklığıyla buluşturuyor. Her sabah taze hazırlanan hamurumuz, közde
            pişen lahmacunlarımız ve mangalda harlanan ızgaralarımızla Sakarya'da
            damağınızda iz bırakan lezzetler sunuyoruz. Aileniz ve sevdiklerinizle
            sıcak bir sofra için sizi bekliyoruz.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=80"
              alt="Odun ateşli taş fırın ve taze ekmek"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
