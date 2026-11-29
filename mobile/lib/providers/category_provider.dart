import 'package:flutter/material.dart';
import '../models/category_model.dart';
import '../services/api_service.dart';

/// State Management Kategori Produk menggunakan Provider (ChangeNotifier).
///
/// Menyediakan manajemen state terpusat untuk menampilkan daftar kategori, memfilter data,
/// menambah kategori baru, memperbarui kategori, serta menghapus kategori dengan notifikasi otomatis ke UI.
class CategoryProvider with ChangeNotifier {
  List<CategoryModel> _categories = [];
  bool _isLoading = false;
  String? _errorMessage;

  /// Daftar seluruh kategori produk yang berhasil dimuat dari database.
  List<CategoryModel> get categories => _categories;

  /// Status apakah proses pengambilan / manipulasi data kategori sedang berlangsung.
  bool get isLoading => _isLoading;

  /// Pesan error jika terjadi kegagalan pada operasi data kategori.
  String? get errorMessage => _errorMessage;

  /// Mengambil daftar kategori produk dari backend dengan opsi kata kunci pencarian.
  Future<void> fetchCategories({String? search}) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    final res = await ApiService.getCategories(search: search);
    _isLoading = false;

    if (res.success && res.data != null) {
      _categories = (res.data as List).map((e) => CategoryModel.fromJson(e)).toList();
    } else {
      _errorMessage = res.message;
    }
    notifyListeners();
  }

  /// Menambahkan kategori baru ke database dan memuat ulang daftar kategori secara otomatis.
  Future<bool> addCategory(String name, String? description) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.createCategory(name, description);
    _isLoading = false;

    if (res.success) {
      await fetchCategories();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Memperbarui nama dan deskripsi kategori yang sudah ada berdasarkan [id].
  Future<bool> updateCategory(int id, String name, String? description) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.updateCategory(id, name, description);
    _isLoading = false;

    if (res.success) {
      await fetchCategories();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Menghapus kategori berdasarkan [id] dan langsung memperbarui list di UI tanpa perlu reload penuh.
  Future<bool> deleteCategory(int id) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.deleteCategory(id);
    _isLoading = false;

    if (res.success) {
      _categories.removeWhere((item) => item.id == id);
      notifyListeners();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }
}
