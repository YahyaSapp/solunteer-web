# Solunteer — panduan desain Rainbow

**Acuan terkini** · `landing-mockup.html` menunjukkan tema yang sedang dijadikan acuan pengembangan. Aplikasi fungsional di `index.html` masih memakai visual versi lama. Gunakan [PRD](PRD.md) untuk alur dan [AGENTS.md](AGENTS.md) untuk status serta urutan kerja.

## Referensi dan karakter

| Referensi | Penerapan |
|---|---|
| Rainbow, Refero | Palet cyan, jingga, dan pink, tipografi rounded, header kaca, serta gradasi pastel sebagai bidang latar. |
| tiket.com dan SoloCity.travel | Panorama destinasi, pencarian yang langsung terlihat, dan penempatan bagian rekomendasi setelah hero. |
| Involuntir | Foto berisi konteks kegiatan, nama penyelenggara dan detail yang dekat dengan aksi. |
| Tangkapan layar Trip.com dari Yahya | Empat kolom pendek yang mudah dipindai untuk Cara ikut. |

Identitas Solunteer dibangun lewat panorama Keraton Surakarta, dokumentasi kegiatan, Kauman, dan batik Solo. Gunakan komposisi, wordmark, dan copy Solunteer sendiri. [Rainbow](https://styles.refero.design/style/1680693c-aed8-47e8-917a-04eb89497b09) · [tiket.com](https://www.tiket.com/id-id) · [SoloCity.travel](https://solocity.travel/) · [Involuntir](https://involuntir.com/) · [Catatan benchmark](BENCHMARK.md)

## Token dari mockup terkini

| Peran | Nilai | Pemakaian |
|---|---|---|
| Ink | `#171927` | Judul, teks utama, label tombol, dan fokus |
| Muted | `#4D5264` | Metadata, placeholder, dan kredit |
| Cyan lembut | `#B0E9F5` | Bidang langit dan aksen |
| Biru pucat | `#E8F6FC` | Transisi dari panorama ke bagian pencarian |
| Lilac | `#EEE9FA` | Dasar area peluang |
| Jingga | `#FFAA54` | Aksi utama **Cari peluang** dan CTA utama yang relevan |
| Pink | `#F282B6` | Navigasi aktif dan aksen identitas |
| Cloud | `#F0F4F8` | Permukaan kontrol |
| Putih | `#FFFFFF` | Kartu, panel pencarian, dan panel fakta |

**Treatment warna.** Hero bergradasi cyan → `#CFEDF7` → biru pucat dengan glow tipis di area langit. Latar di bawah foto berpindah ke `#F5F2FD` dan lilac di sekitar peluang. Pakai gradasi di belakang bagian besar. Kartu dan kontrol memakai permukaan solid. Bayangan tipis di pencarian dan kartu membantu memisahkan lapisan. Hindari gradien jenuh pada tombol, hover yang mengangkat kartu, dan ornamen berulang.

**Tipografi dan grid.** Nunito variabel lokal, judul utama maksimal 48 px dengan bobot 900, judul bagian 24–29 px, judul kartu sekitar 18 px, isi 15–17 px, dan metadata 12–14 px. Konten desktop maksimal 1160 px. Baris kartu memiliki jarak 16 px. Radius sekitar 28 px pada panorama, 24 px pada panel pencarian, 20 px pada kartu, dan bentuk pil untuk tombol utama. Pada tampilan sempit, prioritaskan kontrol di atas foto dan buat kartu satu kolom.

## Header dan hero

- **Header.** Menempel di bagian atas saat halaman di-scroll. Panel kaca menggunakan `position: sticky`, lapisan `rgba(232,249,253,.74)`, dan `backdrop-filter: blur(16px) saturate(125%)`. Warna cadangan `#E1F5FA`. Tetapkan offset anchor dan fokus sesuai tinggi header.
- **Identitas.** Monogram **S** di bidang pink muda dengan dua titik aksen, berdampingan dengan wordmark Solunteer. Ini identitas sementara yang dipakai di mockup. Header publik berisi **Peluang**, **Kenali Solo**, **Cara ikut**, dan **Masuk**. Setelah masuk, favorit tetap dapat diakses. Kontrol preferensi ditempatkan di konteks pencarian.
- **Copy.** Judul mockup terbaru **“Mau bantu apa di Solo?”**. Deskripsi singkat menjelaskan pencarian kegiatan dan peran penyelenggara. Tampilkan bahasa Indonesia. Nama resmi seperti We Paint tetap dipertahankan.
- **Panorama.** Pakai foto asli Kori Kamandungan dari Munaqo. Usahakan menara dan ornamen fasad tetap terlihat saat foto di-crop. Buat caption lokasi. Panel putih berisi kata kunci, kategori, dan tombol jingga sedikit menumpang di bagian bawah foto. Pastikan panel berada di atas gambar dan dapat difokuskan.
- **Awan.** Aset transparan PureNetwork ditempatkan di pinggir hero, di belakang teks dan panorama. Logo dan foto fokus tetap terbaca. Pada layar sempit cukup satu awan di sisi kanan. [Aset awan](https://purepng.com/photo/1/nature-white-cloud) · [Sumber foto Keraton](https://commons.wikimedia.org/wiki/File:Keraton_surakarta.jpg)

## Motion

Mockup memuat **GSAP 3.15.1 + ScrollTrigger** dari berkas lokal. Gerak hanya mengikuti scroll pada awan. Pada 240 px awal scroll, awan kiri mencapai perpindahan sekitar +24 px horizontal dan +76 px vertikal, sedangkan kanan sekitar −12 px dan +40 px. Scrub 0,4 detik melembutkan perpindahan. Awan dekoratif tidak menerima klik. Aktifkan timeline ketika `prefers-reduced-motion: no-preference`. Pertahankan tampilan statis jika mode gerak rendah aktif atau skrip gagal dimuat. Ikuti perilaku scroll browser dan jaga fokus keyboard. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [gsap.matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/)

## Layar selain hero

| Bagian | Desain target |
|---|---|
| Login demo | Satu aksi masuk yang jelas lalu lanjut ke tujuan awal. |
| Preferensi | Panel ringan **Sesuaikan pencarian**, pilihan domisili dan jenis kelamin opsional, **Terapkan** dan **Lewati**. Setelah sesi pertama, akses edit dari area filter. Satu foto konteks dapat dipakai bila kontrol tetap menjadi fokus. |
| Cara ikut | Empat cuplikan UI Solunteer yang menampilkan pencarian, preferensi, baca detail, dan buka website penyelenggara. Pakai satu kalimat singkat untuk tiap langkah. |
| Kartu peluang | Foto yang relevan, kategori, identitas penyelenggara, judul, status, lokasi, jadwal, biaya bila tersedia, dan interaksi favorit. Pertahankan tinggi foto konsisten dan crop berdasarkan subjek. Bentuk lebar sekitar 16:9 adalah acuan. Caption **Foto referensi** menjelaskan stok atau kegiatan lain. |
| Detail | Foto kegiatan yang relevan atau poster resmi utuh disertai fakta teks. Sajikan lokasi seperti Balekambang sebagai teks sesuai data yang tersedia. Ringkasan jadwal, tenggat, kuota, biaya dan CTA jelas. |
| Kenali Solo | Foto Kauman dan potongan kain batik asli, paragraf sejarah singkat, dan kredit. Keraton sebagai panorama utama terpisah dari isi sejarah. |
| Penyelenggara | Gunakan logo/avatar resmi bila hak pakainya sesuai. Tampilkan identitas Involuntir Surakarta dan UPZ UNS pada bidang yang tenang. Nama organisasi dan konteks tampil sebagai teks. |

**Ikon.** Gunakan Phosphor untuk tindakan fungsional yang perlu dikenali cepat. Regular 18–20 px untuk pencarian, filter, lokasi, dan arah. Fill dapat menandai favorit aktif. Terapkan label dan fokus yang jelas. Gunakan foto, logo, dan potongan UI sebagai visual utama. Phosphor sudah tampak di mockup, sementara aplikasi fungsional lama masih memakai Lucide. [Phosphor Icons](https://github.com/phosphor-icons/core)

**Sumber visual.** Prioritaskan foto asli atau stok dengan konteks yang jelas serta tidak menyatakan peserta sebagai relawan program terkait. Gunakan aset lokal yang tersedia. Dokumentasi relawan UPZ pada mockup berasal dari koordinasi Januari 2026. Hak pakai ulang publik untuk foto tersebut, poster penyelenggara, dan logo terkait belum terkonfirmasi. [Daftar aset](ASSETS-SOLO.md)
