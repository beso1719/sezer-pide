import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center">
        <a href="#home" className="font-serif text-xl text-text">
          <span className="text-accent">Sezer</span> Pide Lahmacun Izgara
        </a>
        <p className="text-sm text-muted">{site.address}</p>
        <p className="text-sm text-muted">
          {site.phoneDisplay} · {site.hours}
        </p>
        <p className="mt-2 text-xs text-muted/70">
          © {new Date().getFullYear()} {site.name}. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
