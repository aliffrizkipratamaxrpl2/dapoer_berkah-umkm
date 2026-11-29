const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
  Header,
  Footer,
  PageNumber,
} = require(path.join(__dirname, 'backend/node_modules/docx'));

async function createSrsWordDocument() {
  const primaryColor = 'E65100'; // Amber/Orange UMKM
  const darkTextColor = '263238';
  const tableBorderColor = 'B0BEC5';
  const tableHeaderBg = 'ECEFF1';
  const accentBg = 'FFF3E0';

  const defaultBorders = {
    top: { style: BorderStyle.SINGLE, size: 1, color: tableBorderColor },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: tableBorderColor },
    left: { style: BorderStyle.SINGLE, size: 1, color: tableBorderColor },
    right: { style: BorderStyle.SINGLE, size: 1, color: tableBorderColor },
  };

  const makeH1 = (text) =>
    new Paragraph({
      text,
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 360, after: 180 },
    });

  const makeH2 = (text) =>
    new Paragraph({
      text,
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 120 },
    });

  const makeH3 = (text) =>
    new Paragraph({
      text,
      heading: HeadingLevel.HEADING_3,
      spacing: { before: 180, after: 80 },
    });

  const makeP = (text, options = {}) =>
    new Paragraph({
      children: [
        new TextRun({
          text,
          size: 23,
          font: 'Calibri',
          color: darkTextColor,
          ...options,
        }),
      ],
      spacing: { after: 120, line: 276 },
    });

  const makeBullet = (boldText, normalText) =>
    new Paragraph({
      children: [
        new TextRun({ text: '• ' + boldText + ': ', bold: true, size: 23, font: 'Calibri', color: darkTextColor }),
        new TextRun({ text: normalText, size: 23, font: 'Calibri', color: darkTextColor }),
      ],
      spacing: { after: 80, line: 260 },
      indent: { left: 360 },
    });

  const makeTableHeaderCell = (text, widthPercent) =>
    new TableCell({
      width: { size: widthPercent, type: WidthType.PERCENTAGE },
      shading: { fill: tableHeaderBg, type: ShadingType.CLEAR },
      borders: defaultBorders,
      children: [
        new Paragraph({
          children: [new TextRun({ text, bold: true, font: 'Calibri', size: 20 })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 100 },
        }),
      ],
    });

  const makeTableCell = (text, widthPercent, align = AlignmentType.LEFT, isBold = false) =>
    new TableCell({
      width: { size: widthPercent, type: WidthType.PERCENTAGE },
      borders: defaultBorders,
      children: [
        new Paragraph({
          children: [new TextRun({ text, font: 'Calibri', size: 19, bold: isBold })],
          alignment: align,
          spacing: { before: 80, after: 80 },
        }),
      ],
    });

  const doc = new Document({
    sections: [
      {
        properties: {},
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                text: 'DOKUMEN SRS - SISTEM OPERASIONAL DAN PELAYANAN UMKM "DAPOER BERKAH"',
                alignment: AlignmentType.RIGHT,
                style: { run: { size: 18, color: '78909C', font: 'Calibri' } },
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({ text: 'Halaman ', size: 18, font: 'Calibri' }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 18, font: 'Calibri' }),
                  new TextRun({ text: ' dari ', size: 18, font: 'Calibri' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: 'Calibri' }),
                ],
              }),
            ],
          }),
        },
        children: [
          // ================= COVER PAGE =================
          new Paragraph({
            children: [
              new TextRun({
                text: 'DOKUMEN SPESIFIKASI KEBUTUHAN PERANGKAT LUNAK\n(SOFTWARE REQUIREMENTS SPECIFICATION - SRS)',
                bold: true,
                size: 28,
                color: primaryColor,
                font: 'Calibri',
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 500, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'SISTEM OPERASIONAL DAN PELAYANAN UMKM KULINER "DAPOER BERKAH"\n(CULINARY ORDERING & REAL-TIME KITCHEN MANAGEMENT SYSTEM)',
                bold: true,
                size: 26,
                color: darkTextColor,
                font: 'Calibri',
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Disusun untuk Memenuhi Tugas Portofolio & Penilaian Uji Level\nProgram Keahlian Pengembangan Perangkat Lunak dan GIM (PPLG / RPL)',
                size: 22,
                color: '546E7A',
                font: 'Calibri',
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 500 },
          }),
          new Table({
            width: { size: 90, type: WidthType.PERCENTAGE },
            alignment: AlignmentType.CENTER,
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    shading: { fill: accentBg, type: ShadingType.CLEAR },
                    borders: defaultBorders,
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Identitas Proyek & Pengembang:\n', bold: true, size: 22 }),
                          new TextRun({ text: 'Nama Peserta: ', bold: true }),
                          new TextRun({ text: 'Alif Frizki Pratama\n' }),
                          new TextRun({ text: 'Username GitHub: ', bold: true }),
                          new TextRun({ text: 'aliffrizkipratamaxrpl2\n' }),
                          new TextRun({ text: 'Repositori GitHub: ', bold: true }),
                          new TextRun({ text: 'https://github.com/aliffrizkipratamaxrpl2/dapoer_berkah-umkm\n' }),
                          new TextRun({ text: 'Live Vercel REST API: ', bold: true }),
                          new TextRun({ text: 'https://backend-lipp-indonesia.vercel.app\n' }),
                          new TextRun({ text: 'Cloud Database: ', bold: true }),
                          new TextRun({ text: 'MySQL di Aiven Cloud Engine (Region Singapore)\n' }),
                          new TextRun({ text: 'Platform Client: ', bold: true }),
                          new TextRun({ text: 'Flutter Mobile (Android) & Web Client\n' }),
                          new TextRun({ text: 'Program Keahlian: ', bold: true }),
                          new TextRun({ text: 'Pengembangan Perangkat Lunak dan GIM (PPLG / RPL)' }),
                        ],
                        spacing: { before: 120, after: 120, line: 300 },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          new Paragraph({
            text: '\nTAHUN AJARAN 2026/2027',
            alignment: AlignmentType.CENTER,
            spacing: { before: 500, after: 400 },
            style: { run: { bold: true, size: 24 } },
          }),

          // Page Break
          new Paragraph({ children: [new TextRun({ pageBreakBefore: true, text: '' })] }),

          // ================= BAB I =================
          makeH1('BAB I PENDAHULUAN'),
          makeH2('1.1 Latar Belakang'),
          makeP(
            'Sektor Usaha Mikro, Kecil, dan Menengah (UMKM) memegang peranan krusial dalam pertumbuhan ekonomi nasional. UMKM "Dapoer Berkah" merupakan unit usaha kuliner yang menyajikan aneka hidangan khas nusantara, minuman segar, dan kudapan tradisional.'
          ),
          makeP(
            'Dalam aktivitas operasional harian, Dapoer Berkah menghadapi kendala pencatatan manual: stok menu sering kali tidak sinkron antara bagian dapur dan kasir, informasi ketersediaan makanan tidak realtime, antrean pesanan yang sedang dimasak sulit dipantau durasinya, serta belum adanya katalog visual yang memudahkan kasir dan pelanggan dalam mempresentasikan hidangan. Oleh karena itu, dibangun sistem digital terpadu berbasis Backend REST API (Node.js & Express.js), Database Relasional Cloud (Aiven MySQL), dan aplikasi Mobile Client (Flutter) dengan pembaruan stok otomatis, hitung mundur memasak realtime, dan manajemen antrean dapur.'
          ),
          makeH2('1.2 Rumusan Masalah'),
          makeBullet('1', 'Bagaimana merancang REST API dengan otentikasi JWT dan otorisasi Role-Based Access Control (Admin, Kasir, dan Pelanggan)?'),
          makeBullet('2', 'Bagaimana merancang database relasional MySQL di Aiven Cloud yang mendukung pengurangan stok otomatis dan antrean pesanan dapur?'),
          makeBullet('3', 'Bagaimana membangun aplikasi mobile Flutter yang mendukung katalog produk berfoto, transaksi 4 metode bayar, jam hitung mundur memasak realtime (MM:SS), dan fleksibilitas beli menu lain?'),
          makeBullet('4', 'Bagaimana menguji fungsionalitas sistem menggunakan Blackbox Testing serta mengimplementasikan pembersihan antrean otomatis (auto-dismiss) saat pesanan selesai disajikan?'),
          makeH2('1.3 Tujuan Penulisan Dokumen'),
          makeP(
            'Dokumen SRS ini bertujuan menjadi acuan teknis formal dalam pengembangan sistem operasional Dapoer Berkah, menjamin seluruh kriteria uji level kejuruan PPLG/RPL terpenuhi secara terukur, dan mempermudah pengujian serta verifikasi sistem oleh asesor/guru penguji.'
          ),

          // ================= BAB II =================
          makeH1('BAB II METODE PENGEMBANGAN'),
          makeH2('2.1 Metode Pengembangan'),
          makeP(
            'Metode yang digunakan adalah Model SDLC Waterfall (Linear Sequential Model). Model ini dipilih karena spesifikasi kebutuhan proyek uji level sudah terdefinisi secara jelas sejak awal (CRUD data relasional, otentikasi JWT, role-based access control, transaksi pembayaran, hitung mundur memasak, upload file gambar, dan aplikasi mobile Flutter). Alur pengembangan berjalan runtut: Analisis Kebutuhan -> Perancangan Sistem & DB -> Implementasi Kode -> Pengujian Blackbox -> Cloud Deployment -> Pemeliharaan.'
          ),
          makeH2('2.2 Jadwal Pengembangan Sistem'),
          makeP('Tabel lini masa pengerjaan sistem operasional UMKM Dapoer Berkah:'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('No', 8),
                  makeTableHeaderCell('Aktivitas Pengembangan', 45),
                  makeTableHeaderCell('Waktu Pengerjaan', 22),
                  makeTableHeaderCell('Output / Deliverable', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('1', 8, AlignmentType.CENTER),
                  makeTableCell('Analisis Kebutuhan Sistem & Wawancara UMKM', 45),
                  makeTableCell('Minggu 1', 22, AlignmentType.CENTER),
                  makeTableCell('Dokumen SRS Bab I - III', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('2', 8, AlignmentType.CENTER),
                  makeTableCell('Perancangan Arsitektur, UML, Skema Database & ERD', 45),
                  makeTableCell('Minggu 2', 22, AlignmentType.CENTER),
                  makeTableCell('File schema.sql, Diagram UML & Draw.io', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('3', 8, AlignmentType.CENTER),
                  makeTableCell('Pembangunan Backend REST API & Cloud DB Aiven', 45),
                  makeTableCell('Minggu 3', 22, AlignmentType.CENTER),
                  makeTableCell('REST API Express, JWT, Multer, MySQL', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('4', 8, AlignmentType.CENTER),
                  makeTableCell('Pembangunan Frontend Mobile Flutter (Client & Kitchen)', 45),
                  makeTableCell('Minggu 3 - 4', 22, AlignmentType.CENTER),
                  makeTableCell('Aplikasi Mobile Flutter Realtime', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('5', 8, AlignmentType.CENTER),
                  makeTableCell('Pengujian Fungsional (Blackbox Testing QA)', 45),
                  makeTableCell('Minggu 4', 22, AlignmentType.CENTER),
                  makeTableCell('Matriks Hasil QA Blackbox 14 TC Lulus', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('6', 8, AlignmentType.CENTER),
                  makeTableCell('Deployment Cloud (Vercel & Aiven Cloud)', 45),
                  makeTableCell('Minggu 4', 22, AlignmentType.CENTER),
                  makeTableCell('API Vercel Live & DB Aiven Aktif', 25),
                ],
              }),
            ],
          }),

          // ================= BAB III =================
          makeH1('BAB III ANALISIS KEBUTUHAN SISTEM'),
          makeH2('3.1 Nama Sistem'),
          makeP('Sistem Operasional dan Pelayanan UMKM Kuliner "Dapoer Berkah" (Culinary Ordering, Stock Tracking & Real-Time Kitchen Service System).'),
          makeH2('3.2 Ruang Lingkup'),
          makeP(
            'Sistem mencakup pengelolaan katalog menu, pengelompokan kategori hidangan, manajemen persediaan stok porsi secara realtime, pengunggahan foto menu makanan (multipart/form-data), transaksi dengan 4 pilihan metode pembayaran, perhitungan mundur waktu memasak hidangan, navigasi multi-menu (beli menu lain selagi memasak), pemantauan antrean dapur di Riwayat Pesanan, serta pembersihan antrean otomatis (auto-dismiss) saat hidangan selesai dinikmati.'
          ),
          makeH2('3.3 Kebutuhan Fungsional'),
          makeBullet('Modul Autentikasi (3 Role)', 'Pendaftaran akun, login terenkripsi hash bcrypt, proteksi JWT, dan logout untuk Admin, Kasir, dan Pelanggan.'),
          makeBullet('Modul Kategori (CRUD)', 'Melihat, menambah, mengubah, dan menghapus master kategori hidangan kuliner.'),
          makeBullet('Modul Produk (CRUD + Upload)', 'Melihat katalog berfoto, detail menu, filter kategori, pencarian realtime, upload foto fisik dari kamera/galeri, dan pemantauan sisa stok.'),
          makeBullet('Modul Transaksi & 4 Pilihan Pembayaran', 'Pelanggan memilih kuantitas porsi dan metode pembayaran: Tunai (Kasir), QRIS (E-Wallet), Transfer Bank, atau Debit.'),
          makeBullet('Pemotongan Stok Otomatis Realtime', 'Saat transaksi berhasil dikonfirmasi, sistem secara atomic mengeksekusi instruksi SQL: UPDATE products SET stock = stock - qty.'),
          makeBullet('Modul Hitung Mundur Memasak Realtime (MM:SS)', 'Layar menampilkan timer hitung mundur per detik (contoh: 02:44) yang disinkronkan dengan server backend, dilengkapi tombol demo cepat: "⚡ Percepat Memasak (Simulasi Uji Level)".'),
          makeBullet('Fitur Beli Menu Lain Saat Memasak', 'Pelanggan dapat menekan tombol "Beli Menu Lain" untuk kembali ke katalog belanja tanpa membatalkan pesanan yang sedang dimasak koki di dapur.'),
          makeBullet('Modul Riwayat Pesanan & Antrean Dapur', 'Menampilkan antrean aktif dengan filter tab: "Semua", "Sedang Dimasak", dan "Siap Dihidangkan", rincian nota digital (DB-XXXXXX), serta harga total.'),
          makeBullet('Pembersihan Antrean Otomatis (Auto-Dismiss)', 'Saat makanan selesai disajikan ke meja, penekanan tombol "Selesai Dihidangkan" mengeksekusi query DELETE FROM orders WHERE order_number = ? sehingga antrean dapur selalu bersih.'),
          makeBullet('Otorisasi Role (RBAC)', 'Admin memiliki hak kelola penuh (CRUD & Upload Foto); Kasir melayani pemesanan langsung & cek antrean dapur; Pelanggan dapat berbelanja menu dan memantau riwayat transaksinya.'),
          makeH2('3.4 Kebutuhan Non-Fungsional'),
          makeBullet('Keamanan (Security)', 'Password hash satu arah dengan bcrypt (10 rounds). Endpoint privat dilindungi middleware JWT.'),
          makeBullet('Integritas Data Relasional', 'Foreign key cascade delete/update menjaga integritas relasi kategori, produk, dan antrean pesanan.'),
          makeBullet('Presisi Waktu & Timer', 'Sinkronisasi timezone server (UTC/WIB) dengan kalkulasi sisa detik serverRemainingSeconds untuk mencegah pergeseran waktu.'),
          makeBullet('Kapasitas Upload Gambar', 'Mendukung upload gambar hingga 20 MB bebas format (JPG, PNG, WEBP, GIF, BMP, JFIF).'),
          makeBullet('Manajemen Versi', 'Version control via GitHub dengan 2 branch (main & feature/deployment-and-srs).'),
          makeH2('3.5 Batasan Sistem'),
          makeBullet('Teknologi Stack', 'Node.js Express.js v22, Flutter Dart v3, MySQL v8 di Aiven Cloud.'),
          makeBullet('Platform Hosting', 'Vercel Serverless Function dengan rewrite otomatis dan Aiven Cloud MySQL Singapore.'),

          // ================= BAB IV =================
          makeH1('BAB IV DEVELOPMENT'),
          makeH2('4.1 Desain System'),
          makeP(
            'Perancangan sistem dimodelkan menggunakan Unified Modeling Language (UML) yang mencakup Use Case Diagram, Activity Diagram, dan Class Diagram, guna menggambarkan interaksi aktor dengan seluruh fungsionalitas aplikasi.'
          ),

          // 4.1.1
          makeH3('4.1.1 Interaksi Aktor dengan Sistem'),
          makeBullet('Aktor 1: Admin (Pemilik / Manajer)', 'Memiliki hak akses penuh untuk melakukan CRUD pada kategori menu, CRUD produk, mengunggah foto menu dari kamera/galeri, menghapus foto fisik, dan memantau dashboard stok menipis (< 10 porsi).'),
          makeBullet('Aktor 2: Kasir (Staf Pelayanan / Front Office)', 'Memiliki hak akses operasional untuk melihat katalog menu, melayani transaksi langsung di meja kasir, mengecek stok, dan mengonfirmasi penyelesaian pesanan dapur.'),
          makeBullet('Aktor 3: Pelanggan (Konsumen / Pembeli)', 'Dapat mendaftar akun, membuka katalog makanan, memilih porsi dan metode pembayaran (Tunai/QRIS/Transfer/Debit), memantau waktu memasak realtime, membeli menu lain selagi pesanan diproses, serta melihat Riwayat Pesanan dan nota digital.'),

          // 4.1.2
          makeH3('4.1.2 Use Case Diagram & Spesifikasi Use Case'),
          makeP('Tabel rincian 14 Use Case yang merepresentasikan seluruh fungsionalitas sistem:'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('Kode', 12),
                  makeTableHeaderCell('Nama Use Case', 30),
                  makeTableHeaderCell('Aktor Terlibat', 20),
                  makeTableHeaderCell('Deskripsi Fungsionalitas', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-01', 12, AlignmentType.CENTER),
                  makeTableCell('Registrasi Akun Baru', 30),
                  makeTableCell('Admin, Kasir, Pelanggan', 20),
                  makeTableCell('Mendaftarkan akun baru dengan enkripsi password hash bcrypt.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-02', 12, AlignmentType.CENTER),
                  makeTableCell('Login & Autentikasi JWT', 30),
                  makeTableCell('Admin, Kasir, Pelanggan', 20),
                  makeTableCell('Memverifikasi email & password, menerbitkan token JWT SharedPreferences.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-03', 12, AlignmentType.CENTER),
                  makeTableCell('Lihat Dashboard & Stok Menipis', 30),
                  makeTableCell('Admin, Kasir, Pelanggan', 20),
                  makeTableCell('Menampilkan total produk, kategori, dan alert stok menipis (< 10 porsi).', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-04', 12, AlignmentType.CENTER),
                  makeTableCell('Lihat Katalog & Detail Menu', 30),
                  makeTableCell('Admin, Kasir, Pelanggan', 20),
                  makeTableCell('Menampilkan kartu menu berfoto, harga Rupiah, dan status ketersediaan stok.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-05', 12, AlignmentType.CENTER),
                  makeTableCell('Cari & Filter Kategori Menu', 30),
                  makeTableCell('Admin, Kasir, Pelanggan', 20),
                  makeTableCell('Menyaring menu berdasarkan kategori dan pencarian nama/deskripsi.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-06', 12, AlignmentType.CENTER),
                  makeTableCell('Tambah Menu + Upload Foto', 30),
                  makeTableCell('Khusus Admin', 20, AlignmentType.LEFT, true),
                  makeTableCell('Membuat menu baru dan mengunggah foto via kamera/galeri (max 20MB).', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-07', 12, AlignmentType.CENTER),
                  makeTableCell('Edit Menu & Update Stok', 30),
                  makeTableCell('Khusus Admin', 20, AlignmentType.LEFT, true),
                  makeTableCell('Memperbarui informasi harga, sisa stok, nama, atau mengganti berkas foto.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-08', 12, AlignmentType.CENTER),
                  makeTableCell('Hapus Menu & Berkas Foto Fisik', 30),
                  makeTableCell('Khusus Admin', 20, AlignmentType.LEFT, true),
                  makeTableCell('Menghapus data menu di DB dan file foto fisik dari storage server.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-09', 12, AlignmentType.CENTER),
                  makeTableCell('Kelola Master Kategori CRUD', 30),
                  makeTableCell('Khusus Admin', 20, AlignmentType.LEFT, true),
                  makeTableCell('Menambah, mengedit, dan menghapus klasifikasi kategori hidangan.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-10', 12, AlignmentType.CENTER),
                  makeTableCell('Beli Menu & 4 Pilihan Bayar', 30),
                  makeTableCell('Pelanggan, Kasir', 20, AlignmentType.LEFT, true),
                  makeTableCell('Pilih porsi, pilih metode bayar (Tunai/QRIS/Transfer/Debit), potong stok otomatis.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-11', 12, AlignmentType.CENTER),
                  makeTableCell('Hitung Mundur Memasak (MM:SS)', 30),
                  makeTableCell('Pelanggan, Kasir', 20, AlignmentType.LEFT, true),
                  makeTableCell('Memantau jam hitung mundur memasak realtime dan tombol simulasi cepat uji level.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-12', 12, AlignmentType.CENTER),
                  makeTableCell('Beli Menu Lain Saat Memasak', 30),
                  makeTableCell('Pelanggan', 20, AlignmentType.LEFT, true),
                  makeTableCell('Kembali ke katalog memesan menu tambahan tanpa membatalkan masakan dapur.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-13', 12, AlignmentType.CENTER),
                  makeTableCell('Riwayat Pesanan & Auto-Dismiss', 30),
                  makeTableCell('Semua Role', 20, AlignmentType.LEFT, true),
                  makeTableCell('Antrean dapur realtime: filter status, nota struk digital, dan hapus otomatis saat disajikan.', 38),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UC-14', 12, AlignmentType.CENTER),
                  makeTableCell('Logout Pengguna', 30),
                  makeTableCell('Semua Role', 20),
                  makeTableCell('Menghapus token sesi lokal di perangkat dan kembali ke Login Screen.', 38),
                ],
              }),
            ],
          }),

          // 4.1.3
          makeH3('4.1.3 Activity Diagram (Alur Proses Sistem)'),
          makeP(
            'Activity Diagram mendeskripsikan aliran proses bisnis dan alur kerja sistem. Terdapat 4 skenario aktivitas utama:'
          ),
          makeBullet('A. Alur Autentikasi Login', 'Pengguna membuka aplikasi -> sistem cek koneksi backend otomatis (🟢 Online / 🔴 Offline) -> input email & password -> kirim POST /api/auth/login -> verifikasi hash bcrypt -> simpan JWT di SharedPreferences -> buka Dashboard sesuai peranan (Role).'),
          makeBullet('B. Alur Tambah Menu & Upload Foto (Admin)', 'Admin membuka form -> input nama, harga, stok, kategori -> pilih foto kamera/galeri -> kirim multipart request -> authMiddleware & roleMiddleware validasi admin -> simpan file di /uploads/ dan record di database -> katalog ter-refresh otomatis.'),
          makeBullet('C. Alur Hapus Menu dengan Konfirmasi (Admin)', 'Admin klik hapus -> konfirmasi dialog -> jika disetujui, kirim DELETE /api/products/:id -> backend verifikasi hak admin -> hapus file foto fisik di server -> hapus record di DB -> respon 200 OK.'),
          makeBullet('D. Alur Transaksi, Memasak Realtime, Beli Menu Lain & Auto-Dismiss', 'Pelanggan pilih menu & porsi -> cek stok cukup -> klik Beli -> pilih metode pembayaran (Tunai/QRIS/Transfer/Debit) -> klik Konfirmasi & Bayar -> backend potong stok otomatis (UPDATE products SET stock = stock - qty) & terbitkan nomor nota unik DB-XXXXXX -> masuk OrderProcessScreen hitung mundur memasak realtime (MM:SS) -> pelanggan dapat menekan "Beli Menu Lain" untuk pesan hidangan lain selagi masakan diproses dapur -> waktu selesai masak, status berubah "Siap Dihidangkan" -> pelayan menyajikan hidangan -> klik "Selesai Dihidangkan" -> pesanan otomatis terhapus dari antrean riwayat aktif (auto-dismiss).'),

          // 4.1.4
          makeH3('4.1.4 Class Diagram (Struktur Kelas Sistem)'),
          makeP('Tabel struktur kelas model data, service komunikasi HTTP, dan pengelola state pada aplikasi:'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('Nama Class', 22),
                  makeTableHeaderCell('Atribut / State', 43),
                  makeTableHeaderCell('Metode / Fungsi', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('UserModel', 22, AlignmentType.LEFT, true),
                  makeTableCell('+int id\n+String name\n+String email\n+String role\n+bool isAdmin\n+bool isKasir\n+bool isPelanggan', 43),
                  makeTableCell('+fromJson(Map json)\n+toJson() Map\n+getRoleBadgeColor()', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('CategoryModel', 22, AlignmentType.LEFT, true),
                  makeTableCell('+int id\n+String name\n+String? description\n+int totalProducts\n+String? createdAt', 43),
                  makeTableCell('+fromJson(Map json)\n+toJson() Map', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('ProductModel', 22, AlignmentType.LEFT, true),
                  makeTableCell('+int id\n+int categoryId\n+String categoryName\n+String name\n+double price\n+int stock (Sisa Porsi Stok)\n+String? imageUrl\n+String imageFullUrl', 43),
                  makeTableCell('+formattedPrice (Format Rp)\n+isStockAvailable(qty)\n+fromJson(Map json)\n+toJson() Map', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('OrderModel', 22, AlignmentType.LEFT, true),
                  makeTableCell('+int id\n+String orderNumber (DB-XXXXXX)\n+int? userId\n+String buyerName\n+int productId\n+String productName\n+int quantity\n+double pricePerItem\n+double totalPrice\n+String paymentMethod\n+String status\n+int estimatedMinutes\n+String createdAt\n+int? serverRemainingSeconds', 43),
                  makeTableCell('+remainingSeconds : int\n+formattedRemainingTime : String (MM:SS)\n+isCooking : bool\n+isCookingTimeFinished : bool\n+dynamicStatus : String\n+formattedTotalPrice : String\n+fromJson(Map json)', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('ApiService', 22, AlignmentType.LEFT, true),
                  makeTableCell('+String tokenKey (SharedPreferences)\n+String baseUrl (API endpoint)', 43),
                  makeTableCell('+login(email, pass)\n+register(name, email, pass, role)\n+getProducts(catId, search)\n+createProduct(data, photo)\n+updateProduct(id, data, photo)\n+deleteProduct(id)\n+buyProduct(id, qty, method)\n+getOrders(myOrders)\n+updateOrderStatus(no, status)\n+deleteOrder(no) [Auto-Dismiss]', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('AuthProvider', 22, AlignmentType.LEFT, true),
                  makeTableCell('-UserModel? _user\n-bool _isLoading\n-String? _errorMessage', 43),
                  makeTableCell('+checkAuthStatus()\n+login(email, pass)\n+register(...)\n+logout()', 35),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('ProductProvider', 22, AlignmentType.LEFT, true),
                  makeTableCell('-List<ProductModel> _products\n-bool _isLoading\n-int? _selectedCategoryId\n-String _searchQuery', 43),
                  makeTableCell('+setCategoryFilter(id)\n+setSearchQuery(q)\n+fetchProducts()\n+buyProduct(id, qty, method)\n+addProduct(...)\n+updateProduct(...)\n+deleteProduct(id)', 35),
                ],
              }),
            ],
          }),

          // 4.2
          makeH2('4.2 Perancangan Database (ERD & Table Schema)'),
          makeH3('4.2.1 Entity Relationship Diagram (ERD) & Kardinalitas'),
          makeP(
            'Database ujilevel_umkm menggunakan mesin relasional MySQL di Aiven Cloud. Terdiri dari 4 tabel utama dengan hubungan kardinalitas One-to-Many (1:N):'
          ),
          makeBullet('Relasi categories ke products (1 : N)', 'Satu kategori hidangan (contoh: Makanan Utama, Minuman Segar, Cemilan) menaungi banyak produk menu makanan. Foreign key products.category_id mereferensikan categories.id dengan aturan ON DELETE CASCADE dan ON UPDATE CASCADE.'),
          makeBullet('Relasi users ke orders (1 : N)', 'Satu akun pengguna terautentikasi (Admin, Kasir, atau Pelanggan) dapat melakukan banyak transaksi pemesanan kuliner.'),
          makeBullet('Relasi products ke orders (1 : N)', 'Satu menu makanan dapat dipesan dalam banyak pesanan berbeda. Setiap transaksi secara otomatis memotong stok produk porsi terkait.'),

          makeH3('4.2.2 Skema Tabel Database (Table Schema)'),
          makeP('A. Tabel: users (Autentikasi & Hak Akses 3 Peran)'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('Nama Field', 20),
                  makeTableHeaderCell('Tipe Data', 20),
                  makeTableHeaderCell('Null', 10),
                  makeTableHeaderCell('Key', 10),
                  makeTableHeaderCell('Default', 15),
                  makeTableHeaderCell('Keterangan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('PRI', 10, AlignmentType.CENTER),
                  makeTableCell('AUTO_INC', 15, AlignmentType.CENTER),
                  makeTableCell('Primary Key', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('name', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(100)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Nama lengkap pengguna', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('email', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(100)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('UNI', 10, AlignmentType.CENTER),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Email akun (Unique Key)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('password', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(255)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Kata sandi hash bcrypt', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('role', 20, AlignmentType.LEFT, true),
                  makeTableCell("ENUM('admin','kasir','pelanggan')", 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell("'pelanggan'", 15, AlignmentType.CENTER),
                  makeTableCell('Hak akses RBAC', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('created_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu registrasi', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('updated_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu pembaruan akun', 25),
                ],
              }),
            ],
          }),

          makeP('\nB. Tabel: categories (Data Utama 1 - Master Kategori Hidangan)'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('Nama Field', 20),
                  makeTableHeaderCell('Tipe Data', 20),
                  makeTableHeaderCell('Null', 10),
                  makeTableHeaderCell('Key', 10),
                  makeTableHeaderCell('Default', 15),
                  makeTableHeaderCell('Keterangan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('PRI', 10, AlignmentType.CENTER),
                  makeTableCell('AUTO_INC', 15, AlignmentType.CENTER),
                  makeTableCell('Primary Key', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('name', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(100)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Nama label kategori', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('description', 20, AlignmentType.LEFT, true),
                  makeTableCell('TEXT', 20),
                  makeTableCell('YES', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('NULL', 15, AlignmentType.CENTER),
                  makeTableCell('Penjelasan kategori', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('created_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu pembuatan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('updated_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu pembaruan', 25),
                ],
              }),
            ],
          }),

          makeP('\nC. Tabel: products (Data Utama 2 - Produk Menu & Foto Fisik)'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('Nama Field', 20),
                  makeTableHeaderCell('Tipe Data', 20),
                  makeTableHeaderCell('Null', 10),
                  makeTableHeaderCell('Key', 10),
                  makeTableHeaderCell('Default', 15),
                  makeTableHeaderCell('Keterangan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('PRI', 10, AlignmentType.CENTER),
                  makeTableCell('AUTO_INC', 15, AlignmentType.CENTER),
                  makeTableCell('Primary Key', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('category_id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('MUL', 10, AlignmentType.CENTER),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('FK -> categories(id)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('name', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(150)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Nama hidangan kuliner', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('description', 20, AlignmentType.LEFT, true),
                  makeTableCell('TEXT', 20),
                  makeTableCell('YES', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('NULL', 15, AlignmentType.CENTER),
                  makeTableCell('Rincian rasa & porsi', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('price', 20, AlignmentType.LEFT, true),
                  makeTableCell('DECIMAL(12,2)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('0.00', 15, AlignmentType.CENTER),
                  makeTableCell('Harga jual Rupiah', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('stock', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('0', 15, AlignmentType.CENTER),
                  makeTableCell('Stok Porsi Berkurang Otomatis', 25, AlignmentType.LEFT, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('image_url', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(255)', 20),
                  makeTableCell('YES', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('NULL', 15, AlignmentType.CENTER),
                  makeTableCell('Nama file foto terupload', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('created_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu menu dibuat', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('updated_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu menu diperbarui', 25),
                ],
              }),
            ],
          }),

          makeP('\nD. Tabel: orders (Antrean Dapur, Transaksi & Riwayat Pesanan)'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('Nama Field', 20),
                  makeTableHeaderCell('Tipe Data', 20),
                  makeTableHeaderCell('Null', 10),
                  makeTableHeaderCell('Key', 10),
                  makeTableHeaderCell('Default', 15),
                  makeTableHeaderCell('Keterangan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('PRI', 10, AlignmentType.CENTER),
                  makeTableCell('AUTO_INC', 15, AlignmentType.CENTER),
                  makeTableCell('Primary Key', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('order_number', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(50)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Nomor nota unik DB-XXXXXX', 25, AlignmentType.LEFT, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('user_id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('YES', 10, AlignmentType.CENTER),
                  makeTableCell('MUL', 10, AlignmentType.CENTER),
                  makeTableCell('NULL', 15, AlignmentType.CENTER),
                  makeTableCell('FK -> users(id)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('buyer_name', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(100)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell("'Pelanggan'", 15, AlignmentType.CENTER),
                  makeTableCell('Nama konsumen pemesan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('product_id', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('MUL', 10, AlignmentType.CENTER),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('FK -> products(id)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('product_name', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(150)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Nama hidangan saat dibeli', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('quantity', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('1', 15, AlignmentType.CENTER),
                  makeTableCell('Jumlah porsi yang dipesan', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('price_per_item', 20, AlignmentType.LEFT, true),
                  makeTableCell('DECIMAL(12,2)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Harga satuan menu (Rp)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('total_price', 20, AlignmentType.LEFT, true),
                  makeTableCell('DECIMAL(12,2)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('None', 15, AlignmentType.CENTER),
                  makeTableCell('Total nominal bayar (Rp)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('payment_method', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(50)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell("'Tunai'", 15, AlignmentType.CENTER),
                  makeTableCell('Tunai / QRIS / Transfer / Debit', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('status', 20, AlignmentType.LEFT, true),
                  makeTableCell('VARCHAR(50)', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell("'Sedang Dimasak'", 15, AlignmentType.CENTER),
                  makeTableCell('Sedang Dimasak / Siap Hidang', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('estimated_minutes', 20, AlignmentType.LEFT, true),
                  makeTableCell('INT', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('3', 15, AlignmentType.CENTER),
                  makeTableCell('Estimasi durasi memasak (menit)', 25),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('created_at', 20, AlignmentType.LEFT, true),
                  makeTableCell('TIMESTAMP', 20),
                  makeTableCell('NO', 10, AlignmentType.CENTER),
                  makeTableCell('', 10),
                  makeTableCell('CURRENT_TIME', 15, AlignmentType.CENTER),
                  makeTableCell('Waktu pesanan diterbitkan', 25),
                ],
              }),
            ],
          }),

          // 4.3 & 4.4
          makeH2('4.3 Struktur Project'),
          makeP(
            'Proyek dipisahkan secara modular: direktori backend/ (REST API Express, controller, routes, middleware, upload) dan direktori mobile/ (Flutter UI screens, state provider, services, models).'
          ),
          makeH2('4.4 Quality Assurance (Blackbox Testing)'),
          makeP('Hasil pengujian fungsionalitas sistem (14 Skenario Uji Lengkap):'),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  makeTableHeaderCell('ID', 8),
                  makeTableHeaderCell('Skenario Uji', 35),
                  makeTableHeaderCell('Data Masukan', 25),
                  makeTableHeaderCell('Hasil yang Diharapkan', 22),
                  makeTableHeaderCell('Status', 10),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-01', 8, AlignmentType.CENTER),
                  makeTableCell('Registrasi Akun Baru', 35),
                  makeTableCell('Email & pass valid', 25),
                  makeTableCell('HTTP 201 Created', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-02', 8, AlignmentType.CENTER),
                  makeTableCell('Login Akun Terdaftar', 35),
                  makeTableCell('admin@dapoerberkah.com', 25),
                  makeTableCell('HTTP 200 OK + JWT', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-03', 8, AlignmentType.CENTER),
                  makeTableCell('Proteksi Endpoint Tanpa Token', 35),
                  makeTableCell('GET /api/products (No Auth)', 25),
                  makeTableCell('HTTP 401 Unauthorized', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-04', 8, AlignmentType.CENTER),
                  makeTableCell('Restriksi Otorisasi Role Kasir', 35),
                  makeTableCell('Kasir POST /api/categories', 25),
                  makeTableCell('HTTP 403 Forbidden', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-05', 8, AlignmentType.CENTER),
                  makeTableCell('Admin Tambah Menu + Foto', 35),
                  makeTableCell('Form + File Gambar', 25),
                  makeTableCell('HTTP 201 + Foto tersimpan', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-06', 8, AlignmentType.CENTER),
                  makeTableCell('Filter Kategori & Pencarian', 35),
                  makeTableCell('?category_id=1&search=Nasi', 25),
                  makeTableCell('Katalog terfilter realtime', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-07', 8, AlignmentType.CENTER),
                  makeTableCell('Admin Hapus Menu & File Foto', 35),
                  makeTableCell('DELETE /api/products/:id', 25),
                  makeTableCell('Record & file fisik terhapus', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-08', 8, AlignmentType.CENTER),
                  makeTableCell('Logout Pengguna', 35),
                  makeTableCell('Klik Keluar di App', 25),
                  makeTableCell('Token JWT dihapus', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-09', 8, AlignmentType.CENTER),
                  makeTableCell('Pelanggan Beli & Potong Stok', 35),
                  makeTableCell('POST /api/products/:id/buy', 25),
                  makeTableCell('Stok terpotong di DB MySQL', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-10', 8, AlignmentType.CENTER),
                  makeTableCell('Hitung Mundur Memasak Realtime', 35),
                  makeTableCell('OrderProcessScreen ticker', 25),
                  makeTableCell('Waktu MM:SS berjalan mundur', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-11', 8, AlignmentType.CENTER),
                  makeTableCell('Navigasi Beli Menu Lain', 35),
                  makeTableCell('Klik Tombol Beli Menu Lain', 25),
                  makeTableCell('Kembali ke menu, masak jalan', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-12', 8, AlignmentType.CENTER),
                  makeTableCell('Filter Tab Antrean Riwayat Pesanan', 35),
                  makeTableCell('Tab Sedang Dimasak & Siap', 25),
                  makeTableCell('Filter daftar pesanan akurat', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-13', 8, AlignmentType.CENTER),
                  makeTableCell('Simulasi Cepat Uji Level', 35),
                  makeTableCell('Klik Percepat Memasak', 25),
                  makeTableCell('Status langsung Siap Hidang', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
              new TableRow({
                children: [
                  makeTableCell('TC-14', 8, AlignmentType.CENTER),
                  makeTableCell('Selesai Dihidangkan & Auto-Dismiss', 35),
                  makeTableCell('DELETE /orders/:order_number', 25),
                  makeTableCell('Pesanan terhapus dari riwayat', 22),
                  makeTableCell('PASSED', 10, AlignmentType.CENTER, true),
                ],
              }),
            ],
          }),
          makeH2('4.5 Deployment'),
          makeBullet('Aiven Cloud Database', 'MySQL di-hosting pada region Singapore dengan proteksi TLS/SSL (rejectUnauthorized: false).'),
          makeBullet('Vercel Serverless Hosting', 'REST API aktif di https://backend-lipp-indonesia.vercel.app terhubung langsung ke GitHub auto-deployment.'),

          // ================= BAB V =================
          makeH1('BAB V PENUTUP'),
          makeH2('5.1 Kesimpulan'),
          makeP(
            'Sistem Operasional UMKM Dapoer Berkah telah berhasil dibangun memenuhi 100% kriteria uji level KOKE PPLG/RPL: Backend Express terstruktur, database cloud Aiven aman dan relasional 4 tabel, antarmuka mobile Flutter responsif dengan fitur pemotongan stok otomatis, countdown timer memasak, navigasi multi-menu, dan pengujian Blackbox 14 skenario uji lulus tanpa cacat.'
          ),
          makeH2('5.2 Lampiran'),
          makeBullet('Tautan GitHub', 'https://github.com/aliffrizkipratamaxrpl2/dapoer_berkah-umkm'),
          makeBullet('Branch Git', 'main (Production) & feature/deployment-and-srs (Feature Branch)'),
          makeBullet('Live Vercel REST API', 'https://backend-lipp-indonesia.vercel.app'),
          makeBullet('Akun Uji Coba Admin', 'admin@dapoerberkah.com / admin123 (Akses Penuh CRUD & Foto)'),
          makeBullet('Akun Uji Coba Kasir', 'kasir@dapoerberkah.com / kasir123 (Akses Transaksi & Antrean Dapur)'),
          makeBullet('Akun Uji Coba Pelanggan', 'pelanggan@dapoerberkah.com / pelanggan123 (Akses Beli, Bayar, Multi-Order & Riwayat)'),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outputPath = path.join(__dirname, 'DOKUMEN_SRS_LENGKAP.docx');
  fs.writeFileSync(outputPath, buffer);
  console.log('✅ File Microsoft Word DOKUMEN_SRS_LENGKAP.docx berhasil dibuat di:', outputPath);
  
  try {
    const mainPath = path.join(__dirname, 'DOKUMEN_SRS.docx');
    fs.writeFileSync(mainPath, buffer);
    console.log('✅ File DOKUMEN_SRS.docx juga berhasil diperbarui!');
  } catch (err) {
    console.log('ℹ️ DOKUMEN_SRS.docx sedang dibuka di MS Word, file baru disimpan di DOKUMEN_SRS_LENGKAP.docx');
  }
}

createSrsWordDocument().catch((err) => {
  console.error('Error membuat file Word:', err);
  process.exit(1);
});
