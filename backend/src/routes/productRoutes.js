/**
 * @file productRoutes.js
 * @description Routing untuk manajemen Produk Kuliner dan Antrean Pesanan (Kitchen Orders).
 * Endpoint:
 * - GET    /api/products/orders/list       : Melihat antrean riwayat pesanan (Semua role)
 * - PUT    /api/products/orders/:id/status : Mengubah status masak pesanan
 * - DELETE /api/products/orders/:id        : Menyelesaikan / menghapus pesanan dari antrean
 * - GET    /api/products                   : Melihat katalog seluruh produk (Semua role)
 * - GET    /api/products/:id               : Melihat detail produk
 * - POST   /api/products/:id/buy           : Melakukan pembelian menu & potong stok otomatis
 * - POST   /api/products                   : Menambah produk & unggah foto (Khusus Admin)
 * - PUT    /api/products/:id               : Memperbarui produk & foto (Khusus Admin)
 * - DELETE /api/products/:id               : Menghapus produk (Khusus Admin)
 */

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRole = require('../middlewares/roleMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Semua rute produk memerlukan autentikasi token
router.use(authenticateToken);

// Manajemen Antrean Pesanan & Dapur
router.get('/orders/list', productController.getOrders);
router.put('/orders/:id/status', productController.updateOrderStatus);
router.delete('/orders/:id', productController.deleteOrder);

// Katalog & Detail Produk
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Pembelian Produk (Stok terpotong otomatis, dapat diakses Pelanggan, Kasir, Admin)
router.post('/:id/buy', productController.buyProduct);

// Operasi CRUD Produk dengan unggah gambar (Khusus Admin)
router.post(
  '/',
  authorizeRole(['admin']),
  upload.single('image'),
  productController.createProduct
);

router.put(
  '/:id',
  authorizeRole(['admin']),
  upload.single('image'),
  productController.updateProduct
);

router.delete(
  '/:id',
  authorizeRole(['admin']),
  productController.deleteProduct
);

module.exports = router;
