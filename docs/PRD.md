# PRD Solunteer

**Konteks** · Presentasi kelompok Kewirausahaan (KWU) dengan simulasi proposal WIBAWA UNS. Luaran kelas berupa PPT dan prototipe web yang bisa diklik. [Handoff pengembangan](AGENTS.md) · [Desain](DESIGN.md)

## Masalah dan nilai produk

Informasi kegiatan relawan di Kota Surakarta tersebar di kanal komunitas, kampus, dan platform relawan. Calon relawan perlu membuka beberapa sumber untuk mengetahui kegiatan, jadwal, syarat, dan cara ikut. Solunteer mengumpulkan informasi itu dalam satu katalog dengan format yang seragam, lalu mengarahkan pengguna ke kanal resmi penyelenggara.

Gagasan awalnya mengangkat relawan dari luar negeri yang ingin berkegiatan di Solo. Diskusi tim memperluas pengguna ke warga Solo dan orang Indonesia dari luar Solo. Kini satu katalog melayani tiga asal pengguna dengan satu tujuan pelaksanaan, **Kota Surakarta**. Kelayakan setiap program tetap mengikuti syarat sumbernya. Kemudahan menemukan program dan memahami langkah selanjutnya adalah hipotesis untuk diuji.

## Pengguna dan cakupan

| Asal pengguna | Kebutuhan | Cakupan prototipe |
|---|---|---|
| Kota Surakarta | Menemukan kegiatan komunitas yang dekat dan memahami kapan serta bagaimana ikut. | Katalog lokal dan contoh Involuntir serta UPZ UNS. |
| Indonesia di luar Surakarta | Membandingkan jadwal, persyaratan domisili, dan lokasi sebelum berangkat. | Filter domisili dan detail yang memuat catatan lokasi. Solo Raya dapat muncul sebagai syarat penyelenggara. |
| Luar negeri | Mengetahui kegiatan mana yang memang menerima relawan internasional dan bagaimana menemukan kanal pendaftarannya. | Pilihan domisili tersedia untuk menguji alur. AIESEC Incoming Global Volunteer (IGV) merupakan rujukan jalur internasional. Kartu IGV serta antarmuka Inggris masuk tahap pengembangan berikutnya. |

**Batas produk.** Solunteer membantu menemukan kegiatan, menyaring, menyimpan, dan membuka sumber. Penyelenggara menangani pendaftaran, seleksi, pembayaran, dan pengelolaan relawan. Data demo dikurasi manual ke berkas statis. Sesi demo, preferensi, filter, dan favorit disimpan di browser. Akun produksi, SQL Server, admin, sinkronisasi portal, pelacakan pendaftaran, dan program keluar dari Solo berada di luar scope presentasi.

## Alur utama dan pemulihan

1. **Beranda publik.** Pengunjung menemukan pengantar, kata kunci, kategori, tiga pratinjau kegiatan, empat langkah cara ikut, Kenali Solo, dan penyelenggara.
2. **Masuk demo.** Saat membuka katalog lengkap atau detail, pengguna masuk dengan satu klik. Aplikasi menyimpan kata kunci, kategori, atau kegiatan tujuan sebelum meminta sesi.
3. **Sesuaikan pencarian.** Pada sesi pertama, pengguna dapat memilih domisili dan jenis kelamin opsional, menekan **Terapkan** atau **Lewati**. Panel target berada dekat hasil atau pada transisi ke detail yang dituju. Preferensi dapat diedit kembali dari filter.
4. **Katalog atau tujuan semula.** Pencarian diarahkan ke katalog. Klik dari pratinjau kartu meneruskan pengguna langsung ke detail yang sama. Jumlah hasil, filter aktif, tombol hapus filter, **Reset filter**, dan kondisi kosong harus terlihat.
5. **Detail dan favorit.** Pengguna membaca fakta, foto atau poster, tugas, dan syarat. Favorit dapat disimpan dari daftar dan detail. Kembali ke hasil mempertahankan kata kunci, filter, dan posisi daftar.
6. **Kanal penyelenggara.** Skenario aktif di kelas menggunakan **Lihat halaman Involuntir** untuk We Paint. Halaman dibuka sebagai sumber resmi, termasuk sesudah kegiatan menjadi arsip. Tautan pada kegiatan lampau memakai bahasa rujukan.

Alur alternatif yang perlu bekerja meliputi tautan detail langsung tanpa sesi, pencarian tanpa hasil, mengosongkan filter, dan membuka favorit setelah pemuatan ulang. Isi profil demo terbatas pada pilihan yang berhubungan dengan filter.

## Persyaratan dan kriteria penerimaan

| Area | Harus ada pada demo | Cara cek |
|---|---|---|
| Beranda dan navigasi | Pencarian jelas, tiga peluang bersumber, tautan lihat semua, hero Solo, cara ikut, Kenali Solo, dan identitas penyelenggara. | Pengunjung bisa memulai dari kata kunci, kategori, atau kartu dan mengerti fungsi situs. |
| Preferensi | Domisili **Kota Surakarta**, **Indonesia di luar Surakarta**, atau **Luar negeri**. Jenis kelamin **Wanita**, **Pria**, atau dilewati. | Pencarian **lukis**, kategori terpilih, dan tautan kartu langsung bertahan melalui sesi dan preferensi. Hasil bisa diperbarui dari panel filter. |
| Katalog | Cari judul, teks relevan atau kata kunci. Filter domisili, jenis kelamin, kategori, dan status. Kartu berfoto dengan judul dan fakta inti sebagai teks. | Hasil berubah sesuai pilihan. Kondisi kosong memberi cara memulihkan hasil. Reset memulihkan daftar. |
| Detail | Penyelenggara, jadwal, lokasi paling spesifik yang dipublikasikan, deskripsi, tugas, syarat, tenggat, kuota, biaya, status dan sumber. | Jadwal dan tenggat terbaca terpisah. Foto program atau konteks berlabel. Bagian lokasi berupa teks. Peran UPZ ditampilkan satu per satu. |
| Favorit dan kembali | Simpan dan hapus favorit, buka daftar favorit, dan kembali dari detail. | Favorit bertahan setelah refresh. Kembali dari detail mempertahankan hasil, filter, dan posisi pengguna. |
| Tautan resmi | We Paint memiliki aksi eksternal ke laman program yang tepat. | Aksi membuka listing resmi. Status mengikuti WIB. Pada kegiatan lampau, tautan tetap tersedia sebagai referensi. |
| Bahasa dan akses | Bahasa Indonesia mudah dipindai, nama resmi program tetap asli, keyboard dan fokus terlihat, mode gerak tereduksi berfungsi. | Uji Edge atau Chromium pada 1440 dan 1280 px serta cek 390 px. Header tidak menutupi fokus, foto tidak menyebabkan overflow. |

## Pemilihan data dan prosedur kurasi

| Entri | Peran |
|---|---|
| **We Paint, We Play, We Laugh: The Day Away** · Involuntir Surakarta | Contoh alur dari kata kunci **lukis** sampai laman resmi. Pelaksanaan tercatat 29 November 2026. Setelah waktu selesai, status **Kegiatan lampau**. |
| **Rekrutmen Relawan UPZ UNS 2027** | Contoh tenggat dan kuota resmi serta perbedaan syarat Front Office dan Program & Pendayagunaan. |
| **Clayful Memories** · Involuntir Surakarta | Contoh pendukung untuk status tutup atau lampau serta interaksi favorit. |
| **Kebun Bersama Solo** dan **Lingkar Cerita Sala** | Entri simulasi Lingkungan dan Pendidikan untuk menguji kombinasi filter. Keduanya diberi label **Data simulasi**. |
| **Global Classroom / AIESEC in UNS IGV** | Kandidat jalur internasional dari rencana awal. Cocokkan ID listing dengan batch, lokasi, bahasa, syarat dan status terbaru sebelum masuk demo. Rekrutmen AIESEC *Local Volunteer* lama disimpan sebagai arsip riset. |

Utamakan halaman program resmi. Involuntir Explore, Indorelawan, dan Here to Share dapat membantu menemukan kandidat. Catat ID atau URL, penyelenggara, tanggal pengecekan, lokasi, waktu, tenggat, kuota, biaya, syarat, dan sumber untuk tiap data. Kolom resmi yang belum tersedia memakai **Belum dipublikasikan**. Foto referensi dan data simulasi diberi label terpisah. [Matriks peluang](OPPORTUNITIES.md) · [Aset dan kredit](ASSETS-SOLO.md) · [IGV Search Tool UNS](https://sites.google.com/view/uns-igv-searchtool/home)

Status kegiatan mengikuti waktu WIB dan dipisahkan dari penilaian profil. Batas profil hanya diterapkan ketika sumber atau skenario simulasi menyatakannya. Front Office UPZ punya batas jenis kelamin, sedangkan Program & Pendayagunaan tetap dapat dipertimbangkan oleh profil pria. Domisili Solo Raya, status mahasiswa, dan syarat lain tetap dibaca pada detail. Profil yang dilewati atau data yang belum cukup mengarah ke **Perlu cek persyaratan**. Keputusan akhir berada pada penyelenggara.

Involuntir Surakarta dan UPZ UNS adalah **penyelenggara** kegiatan yang tampil. AIESEC in UNS adalah rujukan IGV dan calon pihak untuk dijajaki. Status kemitraan formal dan hasil uji pengguna belum terkonfirmasi.

## Presentasi dan rencana validasi

- **Cerita PPT.** Masalah informasi tersebar → fokus Solo dan tiga asal pengguna → nilai Solunteer → demo → usulan pilot dan validasi.
- **Demo utama.** Cari **lukis** → masuk demo → atur atau lewati preferensi → buka We Paint → baca jadwal, sumber, dan status → buka Involuntir. Lanjutkan ke UPZ untuk menjelaskan syarat per posisi. Jika waktunya cukup, tunjukkan favorit atau pemulihan hasil kosong.
- **Validasi pilot yang diusulkan.** Ajak calon pengguna menemukan program yang cocok, menyebut persyaratannya, dan menemukan sumber resmi. Catat penyelesaian tugas dan ketepatan pemahaman. Angka hasil uji digunakan setelah pengujian dilakukan.
- **Proposal.** Jelaskan kurasi dan pembaruan data satu siklus. Hubungkan tujuan sosial dan rencana validasi dengan luaran demo. Gunakan skema simulasi WIBAWA Reguler kategori Bisnis Digital yang dicatat tim. Anggaran dan model pilot tetap menjadi bahan kerja kelompok. [Panduan WIBAWA UNS 2026](../referensi/Panduan%20WIBAWA%20UNS%202026.pdf) · [Konteks kelompok dan pembagian tugas](../HANDOFF-VOLUNSCOUT-AGY.md)
