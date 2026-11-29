import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import '../models/product_model.dart';
import '../services/api_service.dart';

/// State Management Produk Kuliner menggunakan Provider (ChangeNotifier).
///
/// Mengelola state katalog produk (daftar produk, filter kategori, search query),
/// operasi CRUD produk dengan upload berkas gambar (khusus Admin),
/// serta transaksi pembelian produk dengan pemotongan stok otomatis secara realtime.
class ProductProvider with ChangeNotifier {
  List<ProductModel> _products = [];
  bool _isLoading = false;
  String? _errorMessage;
  int? _selectedCategoryId;
  String _searchQuery = '';

  /// Daftar produk kuliner yang sesuai dengan filter kategori dan pencarian saat ini.
  List<ProductModel> get products => _products;

  /// Status apakah request HTTP data produk sedang berjalan (loading).
  bool get isLoading => _isLoading;

  /// Pesan kegagalan proses jika terjadi kesalahan request data produk.
  String? get errorMessage => _errorMessage;

  /// ID Kategori yang sedang dipilih sebagai filter aktif (null = Semua Kategori).
  int? get selectedCategoryId => _selectedCategoryId;

  /// Kata kunci pencarian nama atau deskripsi menu yang sedang diterapkan.
  String get searchQuery => _searchQuery;

  /// Mengatur filter berdasarkan ID kategori dan memicu pembaruan data produk.
  void setCategoryFilter(int? categoryId) {
    _selectedCategoryId = categoryId;
    fetchProducts();
  }

  /// Mengatur kata kunci pencarian nama menu dan memperbarui katalog produk.
  void setSearchQuery(String query) {
    _searchQuery = query;
    fetchProducts();
  }

  /// Mengambil daftar produk dari server backend sesuai filter kategori dan pencarian aktif.
  Future<void> fetchProducts() async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    final res = await ApiService.getProducts(
      categoryId: _selectedCategoryId,
      search: _searchQuery.isNotEmpty ? _searchQuery : null,
    );
    _isLoading = false;

    if (res.success && res.data != null) {
      _products = (res.data as List).map((e) => ProductModel.fromJson(e)).toList();
    } else {
      _errorMessage = res.message;
    }
    notifyListeners();
  }

  /// Menambahkan produk kuliner baru ke database beserta upload gambar (khusus role Admin).
  Future<bool> addProduct({
    required int categoryId,
    required String name,
    String? description,
    required double price,
    required int stock,
    XFile? imageFile,
  }) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.createProduct(
      categoryId: categoryId,
      name: name,
      description: description,
      price: price,
      stock: stock,
      imageFile: imageFile,
    );
    _isLoading = false;

    if (res.success) {
      await fetchProducts();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Memperbarui informasi produk kuliner dan/atau mengganti foto gambar produk (khusus Admin).
  Future<bool> updateProduct({
    required int id,
    required int categoryId,
    required String name,
    String? description,
    required double price,
    required int stock,
    XFile? imageFile,
  }) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.updateProduct(
      id: id,
      categoryId: categoryId,
      name: name,
      description: description,
      price: price,
      stock: stock,
      imageFile: imageFile,
    );
    _isLoading = false;

    if (res.success) {
      await fetchProducts();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Menghapus produk dari database berdasarkan ID dan menghapusnya dari list lokal UI.
  Future<bool> deleteProduct(int id) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.deleteProduct(id);
    _isLoading = false;

    if (res.success) {
      _products.removeWhere((item) => item.id == id);
      notifyListeners();
      return true;
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return false;
    }
  }

  /// Memproses transaksi pembelian menu makanan oleh Pelanggan / Kasir.
  /// Secara otomatis mengurangi stok di database server dan menyinkronkan stok lokal di aplikasi.
  Future<Map<String, dynamic>> buyProduct(
    int id,
    int quantity, {
    String paymentMethod = 'Tunai',
    String notes = '',
  }) async {
    _isLoading = true;
    notifyListeners();

    final res = await ApiService.buyProduct(
      id,
      quantity,
      paymentMethod: paymentMethod,
      notes: notes,
    );
    _isLoading = false;

    if (res.success && res.data != null) {
      if (res.data!['product'] != null) {
        final updatedProduct = ProductModel.fromJson(res.data!['product']);
        final index = _products.indexWhere((p) => p.id == id);
        if (index != -1) {
          _products[index] = updatedProduct;
        }
      }
      notifyListeners();
      return {'success': true, 'message': res.message, 'data': res.data};
    } else {
      _errorMessage = res.message;
      notifyListeners();
      return {'success': false, 'message': res.message};
    }
  }
}
