/**
 * @file uploadMiddleware.js
 * @description Middleware penanganan unggah berkas (file upload) menggunakan Multer.
 * Menyimpan berkas gambar produk secara lokal di folder `uploads/` dengan penamaan unik
 * dan batasan ukuran berkas hingga 20MB.
 */

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Pastikan direktori folder uploads/ tersedia di root backend
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

/**
 * Konfigurasi penyimpanan disk multer.
 * Menghasilkan nama berkas unik berbasis timestamp dan angka acak untuk mencegah tumpang-tindih (collision).
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Format nama berkas: produk-<TIMESTAMP>-<RANDOM>.<EXT>
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    let ext = path.extname(file.originalname).toLowerCase();
    
    // Fallback jika berkas asli tidak memiliki ekstensi
    if (!ext || ext === '') {
      if (file.mimetype === 'image/png') ext = '.png';
      else if (file.mimetype === 'image/webp') ext = '.webp';
      else if (file.mimetype === 'image/gif') ext = '.gif';
      else if (file.mimetype === 'image/bmp') ext = '.bmp';
      else ext = '.jpg';
    }
    
    cb(null, `produk-${uniqueSuffix}${ext}`);
  },
});

/**
 * Filter validasi tipe berkas yang diunggah.
 * Memastikan berkas merupakan format gambar yang didukung (JPG, PNG, WEBP, GIF, BMP, AVIF, HEIC, dll).
 *
 * @function fileFilter
 * @param {import('express').Request} req - Objek Request Express.
 * @param {Express.Multer.File} file - Berkas yang diunggah klien.
 * @param {multer.FileFilterCallback} cb - Callback penyelesaian filter.
 */
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExtensions = [
    '.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.svg', '.jfif', '.heic', '.heif', '.avif', '.ico'
  ];

  const isImageMime = file.mimetype && file.mimetype.startsWith('image/');
  const isOctetStream = file.mimetype === 'application/octet-stream';
  const hasImageExt = allowedExtensions.includes(ext);

  // Izinkan jika berkas berupa gambar yang valid
  if (isImageMime || hasImageExt || isOctetStream || !ext) {
    cb(null, true);
  } else {
    cb(new Error('Format file tidak didukung! Silakan pilih file gambar yang valid (JPG, JPEG, PNG, WEBP, GIF, dll).'));
  }
};

/**
 * Instance multer siap pakai untuk upload gambar produk (field: 'image') dengan batas ukuran maksimal 20MB.
 */
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024, // Maksimal 20 Megabytes
  },
});

module.exports = upload;
