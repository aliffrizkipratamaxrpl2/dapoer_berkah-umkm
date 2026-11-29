import 'package:flutter/material.dart';
import '../models/user_model.dart';
import '../services/api_service.dart';

/// State Management Autentikasi Pengguna menggunakan Provider (ChangeNotifier).
///
/// Mengelola siklus hidup sesi pengguna (Session State): pengecekan token tersimpan saat aplikasi dibuka,
/// proses login, registrasi akun, penyimpanan status user aktif, serta pembersihan sesi saat logout.
class AuthProvider with ChangeNotifier {
  UserModel? _user;
  bool _isLoading = false;
  String? _errorMessage;

  /// Data profil pengguna yang sedang login (null jika belum login).
  UserModel? get user => _user;

  /// Indikator status proses asynchronous sedang berjalan (loading).
  bool get isLoading => _isLoading;

  /// Pesan error terakhir jika proses autentikasi gagal.
  String? get errorMessage => _errorMessage;

  /// Menandakan apakah pengguna sudah berhasil login dan memiliki sesi aktif.
  bool get isAuthenticated => _user != null;

  /// Menandakan apakah pengguna yang sedang login memiliki hak akses Administrator.
  bool get isAdmin => _user?.isAdmin ?? false;

  /// Menginisialisasi dan memeriksa keabsahan token JWT yang tersimpan di perangkat lokal.
  /// Dipanggil saat aplikasi pertama kali dijalankan (Splash Screen).
  Future<bool> checkAuthStatus() async {
    final token = await ApiService.getToken();
    if (token == null || token.isEmpty) {
      _user = null;
      notifyListeners();
      return false;
    }

    _isLoading = true;
    notifyListeners();

    final res = await ApiService.getProfile();
    _isLoading = false;

    if (res.success && res.data != null) {
      _user = UserModel.fromJson(res.data!);
      notifyListeners();
      return true;
    } else {
      await ApiService.removeToken();
      _user = null;
      notifyListeners();
      return false;
    }
  }

  /// Menjalankan proses login dengan [email] dan [password], menyimpan token, dan mengaktifkan sesi user.
  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    final res = await ApiService.login(email, password);
    _isLoading = false;

    if (res.success && res.data != null) {
      _user = UserModel.fromJson(res.data!['user']);
      notifyListeners();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Menjalankan pendaftaran akun baru dengan nama, email, password, dan pilihan role.
  Future<bool> register({
    required String name,
    required String email,
    required String password,
    required String role,
  }) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    final res = await ApiService.register(
      name: name,
      email: email,
      password: password,
      role: role,
    );
    _isLoading = false;

    if (res.success && res.data != null) {
      _user = UserModel.fromJson(res.data!['user']);
      notifyListeners();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Mengakhiri sesi pengguna: menghapus token JWT dari penyimpanan lokal dan mengosongkan state user.
  Future<void> logout() async {
    await ApiService.removeToken();
    _user = null;
    _errorMessage = null;
    notifyListeners();
  }
}
