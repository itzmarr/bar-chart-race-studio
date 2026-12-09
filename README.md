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

- **13 skenario** (file `scenarios.json`) dengan data tahunan **terverifikasi**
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

## Skenario (13)

| # | Skenario | Tahun | Item | Tema | Sumber |
|---|---|---|---|---|---|
| ep1 | Siapa yang Naiknya Paling Gila? | 2010–2026 | Emas Antam, UMP DKI, Solar, Dolar AS, IHSG | neo_brutalist | Antam, Pemprov DKI, ESDM, BI, IDX |
| sembako | Sembako Naik Seberapa Gila? | 2005–2025 | Beras, Gula, Migor, Telur, Ayam, Sapi | vintage_news | BPS Statistik Indonesia (Tabel 12.1 & 12.2) |
| investasi | Lima Aset, Mana yang Cuan? | 2010–2026 | Emas Antam, Emas Dunia, IHSG, Brent, Dolar | neo_brutalist | Antam, LBMA, IDX, EIA, BI |
| bbm-beku | BBM Beku 7 Tahun, Lalu Naik 30% | 2015–2026 | Premium, Pertalite, Solar | pixel_arcade | ESDM / Pertamina |
| iphone | iPhone vs Emas vs Gaji | 2016–2026 | iPhone, Emas Antam, UMP, Solar, Dolar | swiss_light | Apple, Antam, Pemprov DKI, BI |
| energi | Minyak Dunia, BBM Kita | 2005–2026 | Brent, Solar, Dolar, IHSG | vintage_news | EIA, ESDM, BI, IDX |
| bensin-solar | Dari Premium ke Pertalite | 2005–2026 | Bensin Rakyat, Solar, Dolar | pixel_arcade | ESDM / Pertamina, BI |
| minyak-vs-bbm | Minyak Dunia vs BBM Subsidi | 2015–2026 | Brent, Solar, Pertalite | neo_brutalist | EIA, ESDM, BI |
| krisis-2008 | Krisis 2008: Siapa Bertahan? | 2005–2026 | IHSG, UMP, Brent, Solar, Dolar | vintage_news | IDX, Pemprov DKI, EIA, BI |
| pandemi | Pandemi: Siapa Menang? | 2018–2026 | Emas Antam, IHSG, Dolar, Brent, Solar | swiss_light | Antam, IDX, BI, EIA |
| gaji-vs-sembako | Gaji vs Sembako | 2005–2025 | UMP, Beras, Gula, Migor, Telur | neo_brutalist | Pemprov DKI, BPS |
| taper-tantrum | Taper Tantrum, 15 Tahun Kemudian | 2011–2026 | Dolar, IHSG, Emas Antam, Brent | pixel_arcade | BI, IDX, Antam, EIA |
| bbm-lineup | Semua BBM, Mana Paling Naik? | 2015–2026 | Pertalite, Pertamax 92, Turbo 98, Solar, Dexlite, Dex, Green 95 | pixel_arcade | ESDM / Pertamina |

**Pengecualian jujur:** sembako & gaji-vs-sembako berakhir 2025, bukan 2026 —
rata-rata tahunan 2026 belum terbit (BPS Statistik Indonesia 2027 belum
keluar). Jangkar Des 2026 dari sistem lain (PIHPS/BI) sengaja tidak diplot
karena definisinya beda dan akan menyesatkan — lihat catatan data.

## Skema `scenarios.json`

Sama dengan generator Python per skenario, ditambah field skenario:
`id`, `title` (string / array 2 baris), `subtitle`, `category` (pill intro),
`introSubtitle` (hook di intro card), `theme`, `years`, `seconds_per_year`
(default 1,6), `ending_seconds` (default 3,5), `items` (`name`, `base_price`
harga tahun pertama item itu ada dalam Rupiah, `values` kelipatan per tahun,
tahun pertama item = 1,0x, `fmt` opsional `"points"` untuk IHSG), `milestones`
`{tahun: teks}`, `endingQuestion`, `sources`, `sources_short`, `estimates`
(true bila ada nilai parsial/estimasi), `notes`.

**Nilai `null`:** sebuah item boleh punya `null` di tahun-tahun ia belum
launching atau sudah dihentikan (mis. Premium `null` 2023–2026, Pertamax
Green `null` 2015–2022). Bar item itu baru muncul di tahun launching dan
menghilang setelah tahun terakhirnya; kelipatan dihitung terhadap tahun
pertama item itu ada. Ending card memakai tahun pertama item ada dan
pemenang = kelipatan akhir tertinggi di antara item yang ada di tahun akhir.

Durasi total = intro (2,5 dtk bila ON) + (jumlah tahun − 1) ×
`seconds_per_year` + `ending_seconds`. Episode 1: 2,5 + 16 × 1,6 + 3,5 =
31,6 detik.

## Catatan data (kejujuran)

- **2026 belum selesai** (9 Des 2026): nilai 2026 memakai data terakhir yang
  terverifikasi — Antam 29 Okt 2026, USD/IHSG 30 Okt 2026, Brent rata-rata
  Jan–Nov 2026 (EIA), emas dunia rata-rata Jan–13 Nov 2026 (LBMA PM via
  SimianX, $4.476,45/oz), UMP DKI 2026 Rp5.729.876 (Kepgub 1142/2025),
  BBM harga yang berlaku per 9 Des 2026. Skenario yang memakai 2026
  ditandai "Sebagian estimasi" (kecuali BBM yang memakai harga resmi 31 Des).
- **Rata-rata emas dunia 2025 dikoreksi** jadi $3.431,5/oz (World Gold
  Council, LBMA PM) dari $3.442. **iPhone 2026 = $899**: tidak ada iPhone
  standar baru Sep 2026 — iPhone 17 naik $799→$899; iPhone 18 standar
  dijadwalkan musim semi 2027.
- **Emas Antam tidak punya deret tahunan terverifikasi sebelum 2010** — jadi
  Episode 1 mulai 2010, bukan 2005. Angka lama "Rp150 ribu (2005)" adalah
  estimasi Wikipedia per-kg dan terbukti meleset ~15–25% untuk 2010.
- **Bitcoin sengaja tidak dimasukkan**: skalanya $0,30 → $87.517 membuat
  perbandingan linear tidak terbaca (semua item lain jadi garis datar).
- **Sembako 2012–2025 memakai BPS Statistik Indonesia** (SI 2016/2020/2023/
  2026, Tabel 12.1 & 12.2) — survei yang sama dengan deret 2005–2011 (SHK),
  sambungan 2011→2012 mulus untuk semua item. Beras 2012–2025 = rata-rata
  sederhana harga kota (proxy, bukan angka nasional resmi BPS dan bukan
  khusus medium). Migor 2012–2025 di Tabel 12.2 memakai Rp/kg — dikonversi
  ke Rp/liter (÷1,09) agar sebanding dengan 2005–2011. Cakupan survei meluas
  2024 (90 → 150 kota/kab). Sembako & gaji-vs-sembako **berakhir 2025**:
  rata-rata tahunan 2026 belum terbit (Statistik Indonesia 2027 belum
  keluar). Jangkar Des 2026 dari PIHPS/BI (Beras Rp16.550, Gula Rp20.100,
  Migor Rp22.950/kg, Telur Rp29.500, Ayam Rp38.700, Sapi Rp149.800) sengaja
  tidak diplot — sistem berbeda, dan akan menyesatkan (Ayam PIHPS Rp38.700
  vs rata-rata BPS 2025 Rp54.565 bukan berarti harga turun).
- **BBM lineup (baru, v3)**: 7 jenis BBM 2015–2026, harga resmi 31 Desember
  Jakarta/Jawa. Dexlite launching 15 Apr 2016 (bukan 2017), Pertamina Dex
  launching 12 Agu 2005 (deret terverifikasi di sini mulai 2016), Pertamax
  Turbo launching 11 Agu 2016, Pertamax Green launching 24 Jul 2023. Koreksi
  Pertamax 92: 2015 Rp9.000 (bukan 9.450), 2022 Rp13.900 (bukan 14.500),
  2024 Rp12.100 (bukan 12.950). Premium terakhir Rp6.450, resmi dihapus
  1 Jan 2023. Pertalite & Solar Rp10.000 / Rp6.800 sejak 3 Sep 2022.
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
- Service worker `race-studio-v3`: precache app shell, navigasi
  network-first + fallback cache, aset cache-first. Naikkan versi cache di
  `sw.js` setiap kali file berubah setelah deploy.
- `build_scenarios.py` membangun `scenarios.json` dari nilai absolut yang
  terverifikasi (bukan dari kelipatan) — jalankan ulang bila data berubah.
