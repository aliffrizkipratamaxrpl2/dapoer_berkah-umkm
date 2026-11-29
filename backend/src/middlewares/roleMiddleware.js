/**
 * @file roleMiddleware.js
 * @description Middleware otorisasi berbasis peran (Role-Based Access Control / RBAC).
 * Mengamankan endpoint tertentu agar hanya dapat diakses oleh role yang diizinkan (admin, kasir, atau pelanggan).
 */

const { errorResponse } = require('../utils/response');

/**
 * Membuat fungsi middleware yang membatasi akses endpoint berdasarkan daftar role pengguna yang diizinkan.
 * Memeriksa nilai `req.user.role` yang telah di-inject oleh `authMiddleware`.
 *
 * @function authorizeRole
 * @param {Array<string>} [allowedRoles=[]] - Daftar role yang diperbolehkan, contoh: ['admin'] atau ['admin', 'kasir'].
 * @returns {import('express').RequestHandler} Fungsi middleware Express yang melakukan pengecekan role.
 *
 * @example
 * router.post('/products', authenticateToken, authorizeRole(['admin']), createProduct);
 */
const authorizeRole = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, 401, 'Autentikasi diperlukan. Data pengguna tidak ditemukan.');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return errorResponse(
        res,
        403,
        `Akses ditolak: Role '${req.user.role}' tidak memiliki izin untuk melakukan tindakan ini. Diperlukan role: ${allowedRoles.join(', ')}.`
      );
    }

    next();
  };
};

module.exports = authorizeRole;
