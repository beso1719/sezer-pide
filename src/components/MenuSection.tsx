"use client";

import { useState } from "react";
import { menu } from "@/data/menu";

export default function MenuSection() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Menü
          </p>
          <h2 className="mt-3 font-serif text-3xl text-text sm:text-4xl">
            Sofranızın Lezzetleri
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {menu.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === cat.id
                  ? "bg-primary text-white"
                  : "bg-surface text-muted hover:text-text"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-white/5 bg-surface p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-baseline gap-3">
                <h3 className="font-serif text-lg text-text">{item.name}</h3>
                <span className="flex-1 dotted-leader" />
                {item.price && (
                  <span className="font-medium text-accent">{item.price}</span>
                )}
              </div>
              {item.description && (
                <p className="mt-1.5 text-sm text-muted">{item.description}</p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Güncel fiyatlar için lütfen bizimle iletişime geçin.
        </p>
      </div>
    </section>
  );
}
