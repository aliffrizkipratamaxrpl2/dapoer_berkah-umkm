/**
 * @file categoryRoutes.js
 * @description Routing untuk manajemen Kategori Menu Kuliner.
 * Endpoint:
 * - GET    /api/categories     : Melihat seluruh kategori (Semua role terotentikasi)
 * - GET    /api/categories/:id : Melihat detail satu kategori
 * - POST   /api/categories     : Menambah kategori baru (Khusus Admin)
 * - PUT    /api/categories/:id : Memperbarui kategori (Khusus Admin)
 * - DELETE /api/categories/:id : Menghapus kategori (Khusus Admin)
 */

const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRole = require('../middlewares/roleMiddleware');

// Semua rute kategori memerlukan token otentikasi login
router.use(authenticateToken);

// GET: Terbuka untuk semua pengguna (Admin, Kasir, Pelanggan)
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

// POST, PUT, DELETE: Khusus Admin
router.post('/', authorizeRole(['admin']), categoryController.createCategory);
router.put('/:id', authorizeRole(['admin']), categoryController.updateCategory);
router.delete('/:id', authorizeRole(['admin']), categoryController.deleteCategory);

module.exports = router;
