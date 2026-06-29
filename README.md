# Sezer Pide Lahmacun Izgara — Web Sitesi

Sakarya / Adapazarı'ndaki **Sezer Pide Lahmacun Izgara** için tek sayfalık,
modern-sıcak temalı tanıtım sitesi. Sipariş WhatsApp ve telefon üzerinden.

## Teknoloji

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- framer-motion (giriş animasyonları)
- lucide-react (ikonlar)
- Görseller: Unsplash yer tutucuları (`next/image`)

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## İçerik / Yapılandırma

- **İletişim, adres, saatler, harita:** `src/data/site.ts`
- **Menü (kategoriler/ürünler/fiyat):** `src/data/menu.ts`
  - Fiyatlar şu an boş. İşletmeden alınınca her ürünün `price` alanını doldurun.
- **Görseller:** Şu an Unsplash linkleri kullanılıyor. Gerçek fotoğraflar
  geldiğinde `public/images/` altına koyup bileşenlerdeki `src` değerlerini
  yerel yollarla değiştirin (`/images/hero.jpg` vb.).

## Vercel'e Deploy

1. GitHub'a yükleyin:
   ```bash
   git init
   git add .
   git commit -m "İlk sürüm: Sezer Pide web sitesi"
   git branch -M main
   git remote add origin https://github.com/<kullanici>/sezer-pide.git
   git push -u origin main
   ```
2. [vercel.com](https://vercel.com) → **Add New Project** → repoyu seçin.
3. Framework otomatik **Next.js** algılanır, ekstra ayar gerekmez.
4. Environment variable gerekmiyor.
5. **Deploy** → her `git push` otomatik yeni sürüm yayınlar.

## Eksikler (işletmeden alınacak)

- Gerçek yemek fotoğrafları
- Menü fiyatları
- Harita konumunun adresle teyidi
