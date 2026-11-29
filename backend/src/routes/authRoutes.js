/**
 * @file authRoutes.js
 * @description Routing untuk otentikasi pengguna sistem UMKM Dapoer Berkah.
 * Endpoint:
 * - POST /api/auth/register : Pendaftaran akun baru
 * - POST /api/auth/login    : Masuk akun & penerbitan token JWT
 * - GET  /api/auth/profile  : Informasi profil pengguna saat ini (memerlukan Bearer token)
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticateToken = require('../middlewares/authMiddleware');

// Route Publik
router.post('/register', authController.register);
router.post('/login', authController.login);

// Route Terlindungi (Protected Route)
router.get('/profile', authenticateToken, authController.getProfile);

module.exports = router;
