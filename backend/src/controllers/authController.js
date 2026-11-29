/**
 * @file authController.js
 * @description Controller penanganan logika autentikasi pengguna (Registrasi akun, Login, dan Profil).
 * Menggunakan enkripsi kata sandi via bcryptjs dan token otorisasi stateless via JSON Web Token (JWT).
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * Mendaftarkan akun pengguna baru ke dalam database.
 * Melakukan validasi input, pencegahan duplikasi email, hashing kata sandi dengan bcrypt,
 * serta menghasilkan JWT token secara instan agar pengguna dapat langsung login.
 *
 * @async
 * @function register
 * @param {import('express').Request} req - Objek Request Express berisi `name`, `email`, `password`, dan `role` (admin/kasir/pelanggan) di req.body.
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 201 dengan data profil dan token JWT jika berhasil, atau 400/500 jika gagal.
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validasi input wajib
    if (!name || !email || !password) {
      return errorResponse(res, 400, 'Nama, email, dan password wajib diisi.');
    }

    if (password.length < 6) {
      return errorResponse(res, 400, 'Password minimal harus 6 karakter.');
    }

    // Role yang valid: 'admin', 'kasir', atau 'pelanggan'
    let userRole = 'pelanggan';
    if (role === 'admin') userRole = 'admin';
    else if (role === 'kasir') userRole = 'kasir';
    else userRole = 'pelanggan';

    // Cek apakah email sudah terdaftar
    const [existingUsers] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return errorResponse(res, 400, 'Email sudah terdaftar. Silakan gunakan email lain.');
    }

    // Hash password menggunakan bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Simpan user ke database
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, userRole]
    );

    const userId = result.insertId;

    // Generate JWT token
    const token = jwt.sign(
      { id: userId, name, email, role: userRole },
      process.env.JWT_SECRET || 'secret_jwt_key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return successResponse(res, 201, 'Registrasi pengguna berhasil.', {
      token,
      user: {
        id: userId,
        name,
        email,
        role: userRole,
      },
    });
  } catch (error) {
    console.error('Register Error:', error);
    return errorResponse(res, 500, 'Terjadi kegagalan saat registrasi pengguna.', error.message);
  }
};

/**
 * Memvalidasi kredensial pengguna (email & password) untuk masuk ke dalam sistem operasional.
 * Jika kredensial cocok, mengembalikan token JWT bertanda tangan serta informasi peran (role) pengguna.
 *
 * @async
 * @function login
 * @param {import('express').Request} req - Objek Request Express berisi `email` dan `password` pada req.body.
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 200 dengan token JWT dan profil user jika cocok, atau 401 jika salah.
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 400, 'Email dan password wajib diisi.');
    }

    // Cari user berdasarkan email
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return errorResponse(res, 401, 'Email atau password tidak valid.');
    }

    const user = users[0];

    // Bandingkan hash password
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return errorResponse(res, 401, 'Email atau password tidak valid.');
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secret_jwt_key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return successResponse(res, 200, 'Login berhasil.', {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return errorResponse(res, 500, 'Terjadi kegagalan saat proses login.', error.message);
  }
};

/**
 * Mengambil informasi data profil pengguna yang sedang aktif (terotentikasi) berdasarkan ID dari JWT.
 *
 * @async
 * @function getProfile
 * @param {import('express').Request} req - Objek Request Express (berisi `req.user` dari authMiddleware).
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 200 berisi data profil pengguna (id, name, email, role, created_at).
 */
const getProfile = async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return errorResponse(res, 404, 'Data pengguna tidak ditemukan.');
    }

    return successResponse(res, 200, 'Data profil berhasil diambil.', users[0]);
  } catch (error) {
    console.error('Get Profile Error:', error);
    return errorResponse(res, 500, 'Terjadi kegagalan saat mengambil profil.', error.message);
  }
};

module.exports = {
  register,
  login,
  getProfile,
};
