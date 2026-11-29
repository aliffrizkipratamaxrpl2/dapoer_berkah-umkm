/**
 * @file response.js
 * @description Modul helper utilitas untuk standarisasi format response REST API JSON.
 * Memastikan semua response (baik berhasil maupun gagal) memiliki struktur yang seragam
 * sehingga mempermudah konsumsi data oleh frontend Flutter.
 */

/**
 * Mengirimkan response sukses berformat JSON standar.
 *
 * @function successResponse
 * @param {import('express').Response} res - Objek Response dari Express.js.
 * @param {number} [statusCode=200] - Kode status HTTP (default: 200 OK, 201 Created).
 * @param {string} [message='Berhasil'] - Pesan deskripsi operasional yang informatif.
 * @param {any} [data=null] - Payload data hasil query/proses bisnis (objek, array, atau primitif).
 * @returns {import('express').Response} Response JSON Express dengan properti: success: true, message, data.
 */
const successResponse = (res, statusCode = 200, message = 'Berhasil', data = null) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Mengirimkan response gagal/error berformat JSON standar.
 *
 * @function errorResponse
 * @param {import('express').Response} res - Objek Response dari Express.js.
 * @param {number} [statusCode=500] - Kode status HTTP (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Error).
 * @param {string} [message='Terjadi kesalahan pada server'] - Pesan error ringkas untuk user.
 * @param {any} [errors=null] - Detail teknis kesalahan/validasi (opsional).
 * @returns {import('express').Response} Response JSON Express dengan properti: success: false, message, errors (jika ada).
 */
const errorResponse = (res, statusCode = 500, message = 'Terjadi kesalahan pada server', errors = null) => {
  const responsePayload = {
    success: false,
    message,
  };
  if (errors) {
    responsePayload.errors = errors;
  }
  return res.status(statusCode).json(responsePayload);
};

module.exports = {
  successResponse,
  errorResponse,
};
