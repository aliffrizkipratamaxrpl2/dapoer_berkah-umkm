import 'package:intl/intl.dart';

/// Model data representasi Produk Kuliner (Menu Makanan & Minuman) UMKM Dapoer Berkah.
///
/// Menyimpan detail nama menu, deskripsi, relasi kategori, harga jual, sisa stok realtime di database,
/// serta URL foto berkas gambar produk.
class ProductModel {
  /// Kunci primer ID produk.
  final int id;

  /// ID referensi kategori tempat produk bernaung.
  final int categoryId;

  /// Nama kategori produk hasil join relasi (contoh: 'Makanan Utama').
  final String categoryName;

  /// Nama produk/menu makanan (contoh: 'Nasi Goreng Spesial Berkah').
  final String name;

  /// Deskripsi singkat komposisi atau rasa produk.
  final String? description;

  /// Harga satuan jual produk (dalam mata uang Rupiah).
  final double price;

  /// Kuantitas stok barang yang tersedia saat ini di database.
  final int stock;

  /// Nama berkas fisik gambar di server (contoh: 'produk-123.jpg').
  final String? imageUrl;

  /// URL lengkap gambar untuk diunduh dan ditampilkan oleh widget Image.network di mobile.
  final String? imageFullUrl;

  /// Waktu pembuatan data produk.
  final String? createdAt;

  /// Waktu terakhir pembaruan data produk.
  final String? updatedAt;

  ProductModel({
    required this.id,
    required this.categoryId,
    required this.categoryName,
    required this.name,
    this.description,
    required this.price,
    required this.stock,
    this.imageUrl,
    this.imageFullUrl,
    this.createdAt,
    this.updatedAt,
  });

  /// Format harga ke dalam standar mata uang Rupiah Indonesia (contoh: 'Rp 22.000').
  String get formattedPrice {
    final formatter = NumberFormat.currency(locale: 'id_ID', symbol: 'Rp ', decimalDigits: 0);
    return formatter.format(price);
  }

  /// Mengonversi payload data JSON dari backend API menjadi objek [ProductModel].
  factory ProductModel.fromJson(Map<String, dynamic> json) {
    return ProductModel(
      id: json['id'] is int ? json['id'] : int.parse(json['id'].toString()),
      categoryId: json['category_id'] is int 
          ? json['category_id'] 
          : int.parse(json['category_id'].toString()),
      categoryName: json['category_name'] ?? 'Kategori Umum',
      name: json['name'] ?? '',
      description: json['description'],
      price: json['price'] != null ? double.tryParse(json['price'].toString()) ?? 0.0 : 0.0,
      stock: json['stock'] != null ? int.tryParse(json['stock'].toString()) ?? 0 : 0,
      imageUrl: json['image_url'],
      imageFullUrl: json['image_full_url'],
      createdAt: json['created_at'],
      updatedAt: json['updated_at'],
    );
  }

  /// Mengonversi objek [ProductModel] menjadi Map JSON untuk dikirimkan ke backend.
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'category_id': categoryId,
      'name': name,
      'description': description,
      'price': price,
      'stock': stock,
      'image_url': imageUrl,
    };
  }
}
