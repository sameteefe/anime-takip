# Anime Takip

İzlediğim ve izlemeyi planladığım animeleri takip etmek için hazırladığım bir web uygulaması. Anime bilgileri ve kapak resimleri [AniList](https://anilist.co) API'sinden alınır. Anime ekleyebilir, listeleyebilir, düzenleyebilir ve silebilirsiniz. Veriler tarayıcının LocalStorage alanında saklanır, sayfa yenilense de kaybolmaz.

**Canlı demo:** https://anime-takip.netlify.app

![Ana sayfa](screenshots/1.png)

![Anime ekleme](screenshots/2.png)

## Özellikler

- Anime ekleme, listeleme, düzenleme ve silme
- AniList API ile arama: anime seçilince kapak resmi, bölüm sayısı ve tür otomatik dolar
- Durum takibi: İzleniyor, Tamamlandı, İzlenecek, Bırakıldı
- Bölüm ilerlemesi ve tek tıkla "+1 Bölüm"
- 1-10 arası puan verme
- Duruma göre filtreleme ve isme göre arama
- İstatistikler: toplam anime, izlenen bölüm, yaklaşık süre, ortalama puan
- Mobil uyumlu tasarım

## Kullanılan teknolojiler

- React
- TypeScript
- Tailwind CSS
- Vite
- AniList GraphQL API

## Kurulum

```bash
git clone https://github.com/sameteefe/anime-takip.git
cd anime-takip
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

## Klasör yapısı

```
src/
├── components/   # AnimeRow, AnimeCover, AnimeSearch, AnimeForm, AnimeList, Modal, StatsBar, StatusTabs
├── pages/        # HomePage
├── interfaces/   # Anime tipleri
├── hooks/        # useAnimes (ekle, güncelle, sil)
├── services/     # AniList API araması
└── utils/        # LocalStorage, sabitler, arama
```
