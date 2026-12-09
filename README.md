# Bar Chart Race Studio — PWA

Front-end web dari `~/workspace/bar-chart-race-studio/` (generator Python).
Buka di browser, atur data, pilih tema, tekan Main, lalu rekam video vertikal
9:16 siap Reels & TikTok. 100% lokal — tanpa akun, tanpa server, bisa
di-install dan bekerja offline.

## Jalankan lokal

```bash
cd ~/workspace/race-studio-pwa
python3 -m http.server 8324
# buka http://localhost:8324 di Chrome/Edge
```

## Deploy GitHub Pages

Upload isi folder ini ke root repo `main`, aktifkan Pages (Deploy from a
branch). Tidak ada build step. Repo yang disarankan: `bar-chart-race-studio`
→ `https://itzmarr.github.io/bar-chart-race-studio/`.

## Fitur

- **4 tema video** (mesin render sama dengan generator Python): `neo_brutalist`
  (default), `pixel_arcade`, `vintage_news`, `swiss_light`. Tema hanya mengubah
  tampilan video; chrome aplikasi selalu memakai brand WHATIFSS
  (Obsidian `#0A0A0A`, Bone White `#F2F0E9`, Muted Lime `#A3B86C`).
- **Editor JSON** + validasi yang menyebut field bermasalah + Load Default
  (Episode 1: "Siapa yang Naiknya Paling Gila? 2005–2026").
- **Putar/Jeda/Reset**, kecepatan 1×/2×/4× + estimasi durasi, klik progress
  bar untuk lompat ke waktu.
- **Record & Download**: MediaRecorder `canvas.captureStream(60)` + SFX Web
  Audio, berhenti otomatis 4 detik setelah ending card muncul. Format
  `.webm` (Chrome/Edge desktop).
- **Safe-zone guide** (preview saja, tidak ikut terekam): atas 170px, bawah
  300px, kanan 110px.
- **SFX sintetis** (Web Audio, tanpa file): tick tiap ganti tahun, whoosh saat
  peringkat #1 disalip, chime arpeggio di ending card. Gaya chiptune
  (gelombang kotak) untuk tema `pixel_arcade`.

## Skema `race_data.json`

Sama dengan generator Python: `title` (string / array 2 baris), `subtitle`,
`category`, `theme`, `years`, `seconds_per_year` (default 1,6),
`ending_seconds` (default 3,5), `items` (`name`, `base_price` harga 2005
dalam Rupiah, `values` kelipatan per tahun, 2005 = 1,0x), `milestones`
`{tahun: teks}`, `endingQuestion`, `estimates`.

Durasi total = (jumlah tahun − 1) × `seconds_per_year` + `ending_seconds`.
Default Episode 1: 21 × 1,6 + 3,5 = 37,1 detik.

## Catatan teknis

- Canvas internal 1080×1920; interpolasi smoothstep untuk panjang bar DAN
  posisi vertikal saat overtake (triple smoothstep untuk slot).
- Saat dua bar bersalip, label item yang ketinggalan disembunyikan sesaat
  supaya teks tidak pernah bertumpuk; peringkat & mahkota selalu mengikuti
  nilai saat itu.
- Font dibundel lokal (Poppins, IBM Plex Mono, Anton, Liberation Serif) —
  nol request eksternal saat runtime.
- Service worker `race-studio-v1`: precache app shell, navigasi
  network-first + fallback cache, aset cache-first. Naikkan versi cache di
  `sw.js` setiap kali file berubah setelah deploy.
- Data Episode 1 adalah **estimasi, bukan data resmi BPS/Antam** — lihat
  `notes` di `race_data.json` dan logika series di README generator Python.
