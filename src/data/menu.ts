export type MenuItem = { name: string; description?: string; price?: string };
export type MenuCategory = { id: string; title: string; items: MenuItem[] };

// Fiyatlar işletmeden teyit edilmeli. price alanı boş bırakıldı; doluysa gösterilir.
export const menu: MenuCategory[] = [
  {
    id: "pideler",
    title: "Pideler",
    items: [
      { name: "Kıymalı Pide" },
      { name: "Kaşarlı Pide" },
      { name: "Kıymalı Kaşarlı Pide" },
      { name: "Kuşbaşılı Pide" },
      { name: "Kuşbaşılı Kaşarlı Pide" },
      { name: "Sucuklu Kaşarlı Pide" },
      { name: "Kuşbaşılı Yumurtalı Pide" },
      { name: "Ispanaklı Pide" },
      { name: "Karışık Pide" },
      { name: "Kapalı Pide" },
    ],
  },
  {
    id: "lahmacun",
    title: "Lahmacun",
    items: [
      { name: "Lahmacun", description: "Acılı / acısız" },
      { name: "Fındık Lahmacun" },
    ],
  },
  {
    id: "izgara",
    title: "Izgara / Kebap",
    items: [
      { name: "Adana Kebap" },
      { name: "Urfa Kebap" },
      { name: "Tavuk Şiş" },
      { name: "Et Şiş", description: "Kuşbaşı şiş" },
      { name: "Izgara Köfte" },
      { name: "Tavuk Kanat" },
      { name: "Pirzola" },
      { name: "Karışık Izgara" },
    ],
  },
  {
    id: "corba-salata",
    title: "Çorba & Başlangıç",
    items: [
      { name: "Mercimek Çorbası" },
      { name: "Mevsim Salata" },
      { name: "Çoban Salata" },
      { name: "Söğüş / Meze Tabağı" },
    ],
  },
  {
    id: "icecekler",
    title: "İçecekler",
    items: [
      { name: "Ayran" },
      { name: "Şalgam" },
      { name: "Soğuk İçecekler", description: "Kola, gazoz, su" },
      { name: "Çay" },
    ],
  },
  {
    id: "tatlilar",
    title: "Tatlılar",
    items: [
      { name: "Künefe" },
      { name: "Sütlaç" },
      { name: "Baklava" },
    ],
  },
];
