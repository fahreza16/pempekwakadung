# TODO — Upgrade Web Pempek Cek Nyai

- [ ] Update `index.html`:
  - Tambah fitur “Catatan pesanan” (input text) yang masuk ke WhatsApp.
  - Tambah fitur “Pilih cara penyajian” (opsi: Pedas / Tidak pedas / Kuah cuko sesuai selera) agar lebih menarik.
  - Tambah ringkasan cepat di area nota (mis. “Siap kirim jam …” placeholder).
- [ ] Update `script.js`:
  - Gabungkan catatan & opsi penyajian ke format message WhatsApp.
  - Tambah validasi: disable tombol jika total 0.
  - Tambah event input: perubahan catatan/opsi langsung mempengaruhi preview (notanya).
- [ ] Update `style.css`:
  - Tambah styling input form dan ringkasan.
  - Tambah aksesibilitas: `:focus-visible` dan state tombol stepper.
  - Tambah animasi halus (hover) tanpa mengganggu performa.
- [ ] Testing:
  - Cek responsif mobile.
  - Cek message WhatsApp ter-copy dari data yang dipilih.

