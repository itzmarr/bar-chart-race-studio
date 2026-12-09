# Bar Chart Race Studio — PWA

Front-end web dari `~/workspace/bar-chart-race-studio/` (generator Python).
Buka di browser, pilih skenario, pilih tema, tekan Main, lalu rekam video
vertikal 9:16 siap Reels & TikTok. 100% lokal — tanpa akun, tanpa server, bisa
di-install dan bekerja offline.

## Jalankan lokal

```bash
cd ~/workspace/race-studio-pwa
python3 -m http.server 8325
# buka http://localhost:8325 di Chrome/Edge
```

## Deploy GitHub Pages

Upload isi folder ini ke root repo `main`, aktifkan Pages (Deploy from a
branch). Tidak ada build step. Repo: `bar-chart-race-studio`
→ `https://itzmarr.github.io/bar-chart-race-studio/`.

**Jangan upload** `build_scenarios.py` dan `refactor_index.py` — itu perkakas
build lokal, bukan bagian aplikasi.

## Fitur

- **12 skenario** (file `scenarios.json`) dengan data tahunan **terverifikasi**
  dari sumber resmi — lihat tabel di bawah. Picker kartu berisi judul,
  rentang tahun, jumlah item, dan tema. Ganti skenario → canvas, editor JSON,
  dan estimasi durasi ikut berubah.
- **Intro card WHATIFSS** (~2,5 detik di awal setiap video): panel Obsidian
  dengan hairline lime, logo W + WHATIFSS, pill kategori skenario, judul
  skenario, subtitle hook, dan progress bar. Intro memakai bahasa brand,
  bukan tema video. Toggle "Intro card WHATIFSS" di Opsi (default ON) +
  tombol "Lewati Intro" saat preview. Intro ikut terekam di record tunggal
  dan bulk.
- **Ending card** diselaraskan dengan bahasa intro: panel gelap, hairline
  lime, logo W kecil, pemenang + kelipatan + pertanyaan penutup (isi tidak
  berubah).
- **4 tema video** (mesin render sama dengan generator Python):
  `neo_brutalist` (default), `pixel_arcade`, `vintage_news`, `swiss_light`.
  Tema hanya mengubah tampilan video; chrome aplikasi selalu memakai brand
  WHATIFSS (Obsidian `#0A0A0A`, Bone White `#F2F0E9`, Muted Lime `#A3B86C`).
- **Editor JSON** + validasi yang menyebut field bermasalah + Load Default
  (mengembalikan data asli skenario yang sedang dipilih).
- **Putar/Jeda/Reset**, kecepatan 1×/2×/4× + estimasi durasi, klik progress
  bar untuk lompat ke waktu.
- **Record & Download**: MediaRecorder `canvas.captureStream(60)` + SFX Web
  Audio, berhenti otomatis 4 detik setelah ending card muncul. Format
  `.webm` (Chrome/Edge desktop).
- **Bulk Download**: centang skenario → "Render & Download ZIP" → semua
  video dikemas jadi satu ZIP (`race-studio-bulk-YYYYMMDD-HHMMSS.zip`).
  Render **real-time 1× di canvas utama** (termasuk intro + audio) — total
  waktu ≈ jumlah durasi video. Render dipercepat via offscreen canvas +
  `captureStream(0)` sudah dicoba dan **gagal** di headless Chromium:
  canvas offscreen tidak di-paint compositor, hanya 88 dari 810 frame yang
  terekam, dan videonya jadi slow-motion. Jadi bulk memakai jalur yang sama
  dengan Record tunggal (terbukti benar).
- **Safe-zone guide** (preview saja, tidak ikut terekam): atas 170px, bawah
  300px, kanan 110px.
- **SFX sintetis** (Web Audio, tanpa file): tick tiap ganti tahun, whoosh saat
  peringkat #1 disalip, chime arpeggio di ending card. Gaya chiptune
  (gelombang kotak) untuk tema `pixel_arcade`.
- **Kejujuran data**: tiap skenario menampilkan sumber + badge "Data
  terverifikasi" atau "Sebagian estimasi". Nilai 2026 memakai data terakhir
  yang terverifikasi (tahun belum selesai).

## Skenario (12)

| # | Skenario | Tahun | Item | Tema | Sumber |
|---|---|---|---|---|---|
| ep1 | Siapa yang Naiknya Paling Gila? | 2010–2026 | Emas Antam, UMP DKI, Solar, Dolar AS, IHSG | neo_brutalist | Antam, Pemprov DKI, ESDM, BI, IDX |
| sembako | Sembako Naik Seberapa Gila? | 2005–2011 | Beras, Gula, Migor, Telur, Ayam, Sapi | vintage_news | BPS (eceran) via Kemendag |
| investasi | Lima Aset, Mana yang Cuan? | 2010–2025 | Emas Antam, Emas Dunia, IHSG, Brent, Dolar | neo_brutalist | Antam, LBMA, IDX, EIA, BI |
| bbm-beku | BBM Beku Tujuh Tahun? | 2015–2021 | Premium, Pertalite, Solar | pixel_arcade | ESDM / Pertamina |
| iphone | iPhone vs Emas vs Gaji | 2016–2025 | iPhone, Emas Antam, UMP, Solar, Dolar | swiss_light | Apple, Antam, Pemprov DKI, BI |
| energi | Minyak Dunia, BBM Kita | 2005–2025 | Brent, Solar, Dolar, IHSG | vintage_news | EIA, ESDM, BI, IDX |
| bensin-solar | Dari Premium ke Pertalite | 2005–2026 | Bensin Rakyat, Solar, Dolar | pixel_arcade | ESDM / Pertamina, BI |
| minyak-vs-bbm | Minyak Dunia vs BBM Subsidi | 2015–2025 | Brent, Solar, Pertalite | neo_brutalist | EIA, ESDM, BI |
| krisis-2008 | Krisis 2008: Siapa Bertahan? | 2005–2011 | IHSG, UMP, Brent, Solar, Dolar | vintage_news | IDX, Pemprov DKI, EIA, BI |
| pandemi | Pandemi: Siapa Menang? | 2018–2023 | Emas Antam, IHSG, Dolar, Brent, Solar | swiss_light | Antam, IDX, BI, EIA |
| gaji-vs-sembako | Gaji vs Sembako | 2005–2011 | UMP, Beras, Gula, Migor, Telur | neo_brutalist | Pemprov DKI, BPS |
| taper-tantrum | Taper Tantrum 2011–2014 | 2011–2014 | Dolar, IHSG, Emas Antam, Brent | pixel_arcade | BI, IDX, Antam, EIA |

## Skema `scenarios.json`

Sama dengan generator Python per skenario, ditambah field skenario:
`id`, `title` (string / array 2 baris), `subtitle`, `category` (pill intro),
`introSubtitle` (hook di intro card), `theme`, `years`, `seconds_per_year`
(default 1,6), `ending_seconds` (default 3,5), `items` (`name`, `base_price`
harga tahun pertama dalam Rupiah, `values` kelipatan per tahun, tahun pertama
= 1,0x, `fmt` opsional `"points"` untuk IHSG), `milestones` `{tahun: teks}`,
`endingQuestion`, `sources`, `sources_short`, `estimates` (true bila ada
nilai parsial/estimasi), `notes`.

Durasi total = intro (2,5 dtk bila ON) + (jumlah tahun − 1) ×
`seconds_per_year` + `ending_seconds`. Episode 1: 2,5 + 16 × 1,6 + 3,5 =
31,6 detik.

## Catatan data (kejujuran)

- **2026 belum selesai** (9 Des 2026): nilai 2026 memakai data terakhir yang
  terverifikasi — Antam 29 Okt 2026, USD/IHSG 30 Okt 2026, Brent rata-rata
  s.d. 1 Des 2026, emas dunia rata-rata Jan–Okt 2026. Skenario yang memakai
  2026 ditandai "Sebagian estimasi".
- **Emas Antam tidak punya deret tahunan terverifikasi sebelum 2010** — jadi
  Episode 1 mulai 2010, bukan 2005. Angka lama "Rp150 ribu (2005)" adalah
  estimasi Wikipedia per-kg dan terbukti meleset ~15–25% untuk 2010.
- **Bitcoin sengaja tidak dimasukkan**: skalanya $0,30 → $87.517 membuat
  perbandingan linear tidak terbaca (semua item lain jadi garis datar).
- **BPS eceran tahunan yang konsisten hanya sampai 2011** untuk sembako;
  setelah itu sumber memakai definisi harga berbeda (grosir/panel) — jadi
  skenario sembako berhenti 2011.
- **Pertalite 2015–2021** memakai band harga terendah (Jawa); tidak ada
  harga nasional tunggal saat itu.
- **iPhone** memakai harga rilis resmi model standar, dikonversi ke Rupiah
  dengan kurs akhir tahun. Deret dimulai 2016 karena harga 2008–2015 memakai
  subsidi operator ($199) dan tidak sebanding.
- **USD → Rupiah**: emas dunia & Brent dalam Rupiah memakai rata-rata
  tahunan USD × kurs akhir tahun BI (dinyatakan di catatan tiap skenario).
- **UMP 2022** memakai Rp4.573.845 (angka final setelah PTUN membatalkan
  Kepgub 1517/2021).
- **Bensin Rakyat** = Premium (2005–2014) lalu Pertalite (2015–2026),
  karena Pertalite menggantikan Premium sebagai bensin yang dipakai rakyat.

## Catatan teknis

- Canvas internal 1080×1920; interpolasi smoothstep untuk panjang bar DAN
  posisi vertikal saat overtake (triple smoothstep untuk slot).
- Saat dua bar bersalip, label item yang ketinggalan disembunyikan sesaat
  supaya teks tidak pernah bertumpuk; peringkat & mahkota selalu mengikuti
  nilai saat itu.
- Font dibundel lokal (Poppins, IBM Plex Mono, Anton, Liberation Serif) —
  nol request eksternal saat runtime. JSZip 3.10.1 (MIT) dibundel lokal di
  `libs/jszip.min.js` untuk bulk ZIP.
- Service worker `race-studio-v2`: precache app shell, navigasi
  network-first + fallback cache, aset cache-first. Naikkan versi cache di
  `sw.js` setiap kali file berubah setelah deploy.
- `build_scenarios.py` membangun `scenarios.json` dari nilai absolut yang
  terverifikasi (bukan dari kelipatan) — jalankan ulang bila data berubah.
