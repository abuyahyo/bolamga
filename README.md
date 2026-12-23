<div align="center">

<img src="assets/bolamga-logo.jpg" width="200" alt="Bolamga">

# Ovozlar olami — Bolamga

Bolalar uchun hayvonlar, mashinalar, chaqaloq, uy-ro‘zg‘or, kasb, dasturxon, tana a’zolari, so‘zlar va sonlar bo‘yicha tovushli oflayn PWA ilova.

[**Ilovani ochish → abuyahyo.github.io/bolamga**](https://abuyahyo.github.io/bolamga/)

</div>

## Imkoniyatlar

- **Turli toifalar:** Hayvonlar, Mashinalar, Chaqaloq, Uy-ro‘zg‘or, Kasb, Sonlar, Dasturxon va Tana a’zolari.
- **Oflayn media (lokal):** `assets/audio/` (MP3) va `assets/images/` (512×512 shaffof WebP) fayllari `sw.js` (Service Worker) orqali keshlanadi.
- **“Ovozni top” interaktiv o‘yini** va ovozlarni qayta tinglash.
- **Bolalar uchun qulay mobil UX:** `manifest.json` (`"display": "fullscreen"`), tasodifiy *pinch-to-zoom* va *double-tap zoom* bloklangan.
- **Bosh ekranga o‘rnatish (PWA):** Chrome menyusi (⋮) → **“Ilovani o‘rnatish”** yoki **“Bosh ekranga qo‘shish”**.

## Fayllar tuzilishi

| Fayl / papka | Vazifasi |
| --- | --- |
| `index.html` | Asosiy interfeys, toifalar, o‘yin va sensorli boshqaruv mantiqi |
| `manifest.json` | PWA sozlamalari (`display: fullscreen`) |
| `sw.js` | Lokal audio va rasmlar uchun oflayn Service Worker keshlash |
| `assets/audio/sozlar/`, `sonlar/` | O‘zbekcha so‘zlar va sonlarning MP3 audio fayllari |
| `assets/images/sozlar/`, `sonlar/` | 512×512 shaffof WebP rasmlari |
| `assets/icon-*.png`, `icon-maskable-*.png` | PWA ilova ikonkalari (`192`/`512`) |

## Ishga tushirish

```bash
git clone https://github.com/abuyahyo/bolamga.git
cd bolamga
python3 -m http.server 8000
```

## English

**Bolamga** is an offline-first Uzbek sound-discovery PWA for children featuring categories for animals, vehicles, everyday objects, professions, body parts, spoken Uzbek words, and numbers — built with vanilla HTML/CSS/JS, local MP3 audio, transparent 512×512 WebP images, Service Worker caching, and fullscreen mobile support.
