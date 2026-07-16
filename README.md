# Pempek Cek Nyai — Website Pemesanan

Struktur folder:
```
pempek-cek-nyai/
├── index.html   → struktur halaman
├── style.css    → tampilan/desain
├── script.js    → logika pesanan & tombol WhatsApp
└── README.md
```

## Cara membuka di VS Code
1. Buka VS Code → **File > Open Folder** → pilih folder `pempek-cek-nyai`.
2. Install extension **Live Server** (by Ritwick Dey) jika belum ada.
3. Klik kanan pada `index.html` → **Open with Live Server**.
   (Atau cukup buka `index.html` langsung dua kali klik di file explorer, sudah jalan di browser.)

## Fitur
- Dua pilihan pempek: **Kapal Selam** dan **Lenjer**, masing-masing Rp2.500/pcs.
- Tombol +/- untuk mengatur jumlah pesanan tiap jenis.
- Nota otomatis menampilkan rincian dan total pesanan secara live.
- Tombol **"Pesan via WhatsApp"** membuka WhatsApp ke nomor `085282823532`
  dengan pesan otomatis terisi rincian pesanan (nama pempek, jumlah, total harga).

## Mengubah nomor WhatsApp atau harga
Buka `script.js`, ubah bagian ini di paling atas:
```js
const WA_NUMBER = "6285282823532"; // ganti nomor di sini (format 62xxxxxxxxxx)
const prices = { "Kapal Selam": 2500, "Lenjer": 2500 }; // ganti harga di sini
```
