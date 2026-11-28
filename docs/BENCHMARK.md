# Benchmark Involuntir untuk Solunteer

Telaah lima screenshot desktop dari Yahya pada 27 November 2026. Screenshot memberi bukti tentang susunan layar dan label yang tampil. Brief voice note menentukan alur Solunteer.

## Hasil telaah lima screenshot

| Screenshot | Yang terlihat di Involuntir | Penerapan untuk Solunteer |
|---|---|---|
| **1 · Login** | Formulir di tengah dengan pilihan Google atau email. Sidebar Profil tetap terlihat. | Satu panel login demo dengan tombol **Masuk dan lanjutkan**. Pertahankan pencarian dari landing, lalu tampilkan preferensi pada sesi pertama. Gunakan kolom tunggal agar layar ini punya satu tugas yang jelas. |
| **2 · Beranda atas** | Pencarian dan favorit dekat area pembuka. Banner promosi, statistik kontribusi, ajakan untuk organisasi, serta daftar penyelenggara bersaing untuk perhatian. | Landing publik dengan pencarian sebagai aksi utama. Foto Solo memberi konteks, diikuti kegiatan contoh, sejarah singkat Solo, empat langkah, dan **Organisasi Terlibat**. Gunakan navigasi atas yang konsisten di katalog. |
| **3 · Daftar Terbuka Untukmu** | Setiap baris memuat cover, nama penyelenggara, judul, lokasi, tanggal, dan biaya. Judul panjang tetap terbaca. Sebagian informasi juga tertanam pada poster. | Katalog desktop memakai grid yang mudah dipindai, hingga tiga kolom jika ruang cukup. Tampilkan judul dan data penting sebagai teks yang mudah dipindai. Letakkan filter aktif dan jumlah hasil di atas kartu. |
| **4 · Detail atas** | Ada tombol kembali, favorit, cover, judul, identitas penyelenggara, dan blok waktu serta lokasi. Tombol daftar dan biaya berada di bilah bawah. | Detail dimulai dengan **Kembali ke daftar peluang**, judul lengkap, penyelenggara, status, dan favorit. Tampilkan ringkasan jadwal, lokasi, biaya, dan CTA dalam panel kanan desktop agar tetap mudah ditemukan saat membaca. |
| **5 · Detail bawah** | Isi dibagi menjadi Tentang Kegiatan, Tugas & Tanggung Jawab, Kriteria & Persyaratan, dan Buku Panduan. Alamat lengkap dibagikan kepada relawan terpilih. | Gunakan urutan yang sama untuk membantu keputusan. Beri lokasi paling spesifik yang dipublikasikan, pertahankan catatan lokasi yang dibatasi penyelenggara, dan tampilkan panduan hanya bila ada sumbernya. Pisahkan tanggal kegiatan, tenggat, kuota, dan status. |

Kegiatan Malang pada screenshot 4–5 dipakai sebagai contoh susunan halaman. Isi katalog Solunteer memakai sumber Kota Surakarta dari [matriks peluang](OPPORTUNITIES.md). Screenshot ini belum memverifikasi perilaku autentikasi, filter, atau pendaftaran milik Involuntir.

## Penyelarasan dengan brief voice note

1. **Landing publik.** Header berisi navigasi dan masuk. Hero menggabungkan foto Keraton, judul, dan formulir pencarian. Bagian bawah memperkenalkan Solo, menampilkan dua penyelenggara, dan menjelaskan langkah **Masuk → Atur preferensi → Pilih dan cek detail → Lanjut ke penyelenggara**.
2. **Login dan preferensi.** Simpan kata kunci sebelum membuka login demo. Setelah masuk pertama kali, tampilkan domisili dan jenis kelamin opsional. Kategori domisili saling lepas. Pengguna bisa melewati preferensi atau mengubahnya dari katalog.
3. **Katalog dan favorit.** Tampilkan pencarian, filter, label nilai yang aktif, jumlah hasil, dan reset. Favorit bisa diubah dari kartu, detail, maupun halaman Favorit. Tombol favorit punya label aksesibel dan keadaan aktif yang jelas. Jika hasil kosong, tampilkan alasan singkat dan cara menghapus filter. Untuk demo ini, izinkan pencarian menemukan We Paint setelah acara berakhir dan tandai kartunya **Kegiatan lampau**.
4. **Detail dan langkah lanjutan.** Pisahkan status kegiatan dari kecocokan profil. Jika syarat posisi terverifikasi dan profil tidak cocok, jelaskan syarat tersebut dan tampilkan posisi lain bila ada. Jika data profil atau syarat belum cukup, gunakan **Perlu cek persyaratan**. Pengguna tetap dapat membaca sumber. Detail We Paint berakhir di **Lihat halaman Involuntir**. Contoh UPZ berhenti di tahap melihat syarat sesuai pembagian alur demo.

## Benchmark revisi landing

| Referensi | Pola yang dipakai | Implementasi Solunteer |
|---|---|---|
| tiket.com dan Traveloka | Bidang pencarian dan aksi utama mudah ditemukan di layar pertama. | Judul pendek, satu pencarian, empat pintasan kategori, dan kartu peluang terlihat sedari awal pada desktop. |
| Tangkapan layar Trip.com | Ikon, judul, dan deskripsi pendek membentuk empat kolom setara. | Bagian Cara ikut memakai empat langkah dalam satu baris, dengan ikon Lucide dan instruksi singkat. |
| Involuntir | Data penting bisa dibaca sebelum mengambil tindakan. | Daftar dan detail mengutamakan lokasi, jadwal, status, syarat, dan sumber. |

Audit tampilan sebelumnya menemukan judul beranda hampir 98 px, gradien berulang, pergeseran kartu saat hover, dan ikon dengan gaya beragam. Revisi memakai 44 px untuk judul utama, warna solid, jarak konsisten, dan satu pustaka ikon. Identitas Solo muncul lewat foto Kori Kamandungan, Kauman, dan detail kain batik. [Sistem visual](DESIGN.md) · [tiket.com](https://www.tiket.com/id-id) · [Traveloka](https://www.traveloka.com/id-id)

## Skenario cek untuk demo

- Cari **lukis** dari landing, masuk, dan pastikan kata kunci tetap muncul setelah preferensi. Buka We Paint, cek status arsip, lalu buka halaman resmi penyelenggara.
- Kembali dari detail dan periksa filter, posisi daftar, serta favorit. Uji antarmuka Indonesia saat browser punya preferensi bahasa dari versi lama.
- Buka UPZ UNS, bandingkan status Front Office dan Program & Pendayagunaan ketika profil berubah, dan pertahankan pesan untuk persyaratan lain yang belum bisa dinilai.
- Picu hasil kosong lalu pulihkan lewat **Reset filter**. Periksa judul panjang, panel detail, dan akses keyboard pada lebar 1280 px dan 1440 px.
