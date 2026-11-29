/**
 * @file authMiddleware.js
 * @description Middleware otentikasi JWT (JSON Web Token) untuk memvalidasi identitas pengguna
 * pada rute-rute yang terlindungi (protected routes).
 */

const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/response');

/**
 * Memverifikasi keabsahan JSON Web Token (JWT) yang dikirimkan klien pada HTTP Header 'Authorization'.
 * Format header yang didukung: 'Bearer <TOKEN>'.
 * Jika valid, data payload token (id, name, email, role) disimpan ke objek `req.user`
 * dan request dilanjutkan ke handler berikutnya via `next()`.
 *
 * @function authenticateToken
 * @param {import('express').Request} req - Objek Request Express.
 * @param {import('express').Response} res - Objek Response Express.
 * @param {import('express').NextFunction} next - Fungsi callback Express untuk melanjutkan ke middleware/controller berikutnya.
 * @returns {void|import('express').Response} Mengembalikan response error 401/403 jika token tidak ada, kedaluwarsa, atau tidak valid.
 */
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // Format token: Bearer <TOKEN>
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return errorResponse(res, 401, 'Akses ditolak: Token autentikasi tidak ditemukan. Silakan login terlebih dahulu.');
  }

  jwt.verify(token, process.env.JWT_SECRET || 'secret_jwt_key', (err, user) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return errorResponse(res, 401, 'Token autentikasi telah kedaluwarsa. Silakan login kembali.');
      }
      return errorResponse(res, 403, 'Token autentikasi tidak valid.');
    }

    req.user = user;
    next();
  });
};

module.exports = authenticateToken;
