import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

/// Konfigurasi URL dan Endpoint REST API untuk menghubungkan aplikasi Flutter dengan server Node.js.
///
/// Dilengkapi mekanisme pencarian otomatis (*auto-discovery ping*) ke beberapa kandidat IP host
/// (LDPlayer `172.16.1.2`, ADB Reverse `127.0.0.1`, Wi-Fi LAN, Android Studio AVD `10.0.2.2`, dan Web `localhost`).
class ApiConfig {
  static String? _workingBaseUrl;

  /// Daftar kemungkinan alamat IP host yang dapat diakses oleh emulator, HP fisik, maupun web browser.
  static List<String> get candidateUrls {
    if (kIsWeb) return ['http://localhost:5000'];
    return [
      'http://172.16.1.2:5000',       // Jalur Khusus LDPlayer ke PC Host (Permanen & Cepat)
      'http://127.0.0.1:5000',       // Localhost (Jalur adb reverse)
      'http://192.168.100.165:5000', // Wi-Fi Rumah saat ini
      'http://10.0.2.2:5000',        // Jalur Android Studio AVD ke PC Host
      'http://10.2.15.2:5000',       // Wi-Fi Sekolah
      'http://10.0.3.2:5000',        // Genymotion
      'http://localhost:5000',
    ];
  }

  /// Mengembalikan Base URL yang sedang aktif terhubung ke backend server.
  static String get baseUrl {
    if (_workingBaseUrl != null) {
      return _workingBaseUrl!;
    }
    if (kIsWeb) {
      return 'http://localhost:5000';
    }
    // Default tercepat untuk LDPlayer
    return 'http://172.16.1.2:5000';
  }

  /// Menetapkan Base URL yang telah diverifikasi aktif secara manual.
  static void setWorkingBaseUrl(String url) {
    _workingBaseUrl = url;
  }

  /// Memeriksa apakah aplikasi saat ini telah terhubung ke salah satu endpoint backend.
  static bool get isConnected => _workingBaseUrl != null;

  /// Menguji ulang konektivitas jaringan ke seluruh daftar kandidat IP URL backend secara berurutan.
  /// Mengembalikan `true` jika salah satu URL memberikan respon HTTP 200 OK.
  static Future<bool> pingBackend() async {
    _workingBaseUrl = null;
    for (final url in candidateUrls) {
      try {
        final res = await http.get(Uri.parse(url)).timeout(const Duration(milliseconds: 1200));
        if (res.statusCode == 200) {
          _workingBaseUrl = url;
          debugPrint('[ApiConfig] Berhasil terhubung ke: $url');
          return true;
        }
      } catch (_) {}
    }
    return false;
  }

  /// Mendeteksi secara otomatis alamat IP backend mana yang sedang aktif merespons request.
  /// Parameter [force] akan memaksa pengujian ulang seluruh kandidat URL meskipun sebelumnya sudah ada URL aktif.
  static Future<String> detectWorkingBaseUrl({bool force = false}) async {
    if (!force && _workingBaseUrl != null) return _workingBaseUrl!;
    if (force) _workingBaseUrl = null;

    for (final url in candidateUrls) {
      try {
        final res = await http.get(Uri.parse(url)).timeout(const Duration(milliseconds: 1500));
        if (res.statusCode == 200) {
          _workingBaseUrl = url;
          debugPrint('[ApiConfig] Terhubung ke backend: $url');
          return url;
        }
      } catch (_) {
        // Coba url berikutnya
      }
    }
    return baseUrl;
  }

  /// Endpoint untuk proses login autentikasi pengguna (`POST /api/auth/login`).
  static String get loginUrl => '$baseUrl/api/auth/login';

  /// Endpoint untuk registrasi akun baru (`POST /api/auth/register`).
  static String get registerUrl => '$baseUrl/api/auth/register';

  /// Endpoint untuk mengambil profil pengguna yang sedang login (`GET /api/auth/profile`).
  static String get profileUrl => '$baseUrl/api/auth/profile';

  /// Endpoint utama untuk manajemen kategori produk (`/api/categories`).
  static String get categoriesUrl => '$baseUrl/api/categories';

  /// Endpoint utama untuk katalog produk dan antrean pesanan (`/api/products`).
  static String get productsUrl => '$baseUrl/api/products';
}
