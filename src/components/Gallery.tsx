import Image from "next/image";
import Reveal from "./Reveal";

const photos = [
  { src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80", alt: "Taş fırın pidesi" },
  { src: "https://images.unsplash.com/photo-1633896949673-1eb9d131a9b4?auto=format&fit=crop&w=900&q=80", alt: "Közde lahmacun" },
  { src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80", alt: "Adana kebap mangalda" },
  { src: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80", alt: "Izgara köfte" },
  { src: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80", alt: "Mezeler ve salatalar" },
  { src: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80", alt: "Künefe tatlısı" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-bg-alt py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Galeri
          </p>
          <h2 className="mt-3 font-serif text-3xl text-text sm:text-4xl">
            Lezzetlerimizden Kareler
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.1}>
              <div className="group relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-bg/0 transition-colors group-hover:bg-bg/20" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
