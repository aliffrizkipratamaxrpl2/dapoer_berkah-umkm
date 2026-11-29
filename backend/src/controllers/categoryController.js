/**
 * @file categoryController.js
 * @description Controller penanganan manajemen data Kategori Produk (CRUD).
 * Menyediakan fungsi untuk melihat seluruh kategori beserta agregasi total produk terkait,
 * melihat detail satu kategori, serta menambah, memperbarui, dan menghapus kategori (khusus Admin).
 */

const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * Mengambil daftar seluruh kategori produk yang ada di sistem, termasuk fitur pencarian nama/deskripsi
 * dan perhitungan agregasi (COUNT) jumlah produk yang terhubung ke masing-masing kategori.
 *
 * @async
 * @function getAllCategories
 * @param {import('express').Request} req - Objek Request Express (mendukung query string `?search=...`).
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 200 dengan array data kategori.
 */
const getAllCategories = async (req, res) => {
  try {
    const { search } = req.query;
    let query = `
      SELECT c.id, c.name, c.description, c.created_at, c.updated_at,
             COUNT(p.id) AS total_products
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id
    `;
    const params = [];

    if (search) {
      query += ` WHERE c.name LIKE ? OR c.description LIKE ?`;
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` GROUP BY c.id ORDER BY c.name ASC`;

    const [categories] = await db.query(query, params);
    return successResponse(res, 200, 'Daftar kategori berhasil diambil.', categories);
  } catch (error) {
    console.error('Get All Categories Error:', error);
    return errorResponse(res, 500, 'Gagal mengambil daftar kategori.', error.message);
  }
};

/**
 * Mengambil detail satu kategori produk berdasarkan ID kunci utama (primary key).
 *
 * @async
 * @function getCategoryById
 * @param {import('express').Request} req - Objek Request Express dengan parameter rute `req.params.id`.
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 200 dengan objek kategori, atau 404 jika tidak ditemukan.
 */
const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const [categories] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);

    if (categories.length === 0) {
      return errorResponse(res, 404, `Kategori dengan ID ${id} tidak ditemukan.`);
    }

    return successResponse(res, 200, 'Detail kategori berhasil diambil.', categories[0]);
  } catch (error) {
    console.error('Get Category By ID Error:', error);
    return errorResponse(res, 500, 'Gagal mengambil detail kategori.', error.message);
  }
};

/**
 * Menambahkan data kategori baru ke dalam database.
 * Khusus role Admin untuk mengorganisasi kelompok menu kuliner (Makanan, Minuman, Camilan, Paket Hemat, dll).
 *
 * @async
 * @function createCategory
 * @param {import('express').Request} req - Objek Request Express berisi `name` dan `description` di req.body.
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 201 dengan data kategori yang baru dibuat.
 */
const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || name.trim() === '') {
      return errorResponse(res, 400, 'Nama kategori wajib diisi.');
    }

    const [result] = await db.query(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name.trim(), description ? description.trim() : null]
    );

    const newCategory = {
      id: result.insertId,
      name: name.trim(),
      description: description ? description.trim() : null,
    };

    return successResponse(res, 201, 'Kategori baru berhasil ditambahkan.', newCategory);
  } catch (error) {
    console.error('Create Category Error:', error);
    return errorResponse(res, 500, 'Gagal menambahkan kategori.', error.message);
  }
};

/**
 * Memperbarui nama atau deskripsi kategori yang sudah ada berdasarkan ID.
 * Khusus role Admin.
 *
 * @async
 * @function updateCategory
 * @param {import('express').Request} req - Objek Request Express dengan `req.params.id` dan data pembaruan di req.body.
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 200 dengan data kategori yang telah diperbarui.
 */
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name || name.trim() === '') {
      return errorResponse(res, 400, 'Nama kategori wajib diisi.');
    }

    const [existing] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
    if (existing.length === 0) {
      return errorResponse(res, 404, `Kategori dengan ID ${id} tidak ditemukan.`);
    }

    await db.query(
      'UPDATE categories SET name = ?, description = ? WHERE id = ?',
      [name.trim(), description !== undefined ? description : existing[0].description, id]
    );

    const [updated] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
    return successResponse(res, 200, 'Kategori berhasil diperbarui.', updated[0]);
  } catch (error) {
    console.error('Update Category Error:', error);
    return errorResponse(res, 500, 'Gagal memperbarui kategori.', error.message);
  }
};

/**
 * Menghapus kategori produk dari database berdasarkan ID.
 * Khusus role Admin.
 *
 * @async
 * @function deleteCategory
 * @param {import('express').Request} req - Objek Request Express dengan `req.params.id`.
 * @param {import('express').Response} res - Objek Response Express.
 * @returns {Promise<import('express').Response>} Response 200 yang mengonfirmasi penghapusan kategori.
 */
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
    if (existing.length === 0) {
      return errorResponse(res, 404, `Kategori dengan ID ${id} tidak ditemukan.`);
    }

    await db.query('DELETE FROM categories WHERE id = ?', [id]);

    return successResponse(res, 200, 'Kategori berhasil dihapus.', { id: parseInt(id, 10) });
  } catch (error) {
    console.error('Delete Category Error:', error);
    return errorResponse(res, 500, 'Gagal menghapus kategori.', error.message);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
