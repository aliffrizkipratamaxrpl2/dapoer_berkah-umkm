/// Model data representasi Kategori Produk (Category) kuliner UMKM.
///
/// Digunakan untuk mengelompokkan menu (contoh: Makanan Utama, Minuman Segar, Camilan, Paket Hemat)
/// serta menyimpan data agregasi jumlah total produk dalam kategori tersebut.
class CategoryModel {
  /// Kunci primer ID kategori.
  final int id;

  /// Nama kategori (contoh: 'Makanan Utama').
  final String name;

  /// Keterangan atau deskripsi tambahan kategori (opsional).
  final String? description;

  /// Total jumlah produk aktif yang bernaung di bawah kategori ini.
  final int totalProducts;

  /// Tanggal & waktu pembuatan data kategori.
  final String? createdAt;

  /// Tanggal & waktu terakhir pembaruan data kategori.
  final String? updatedAt;

  CategoryModel({
    required this.id,
    required this.name,
    this.description,
    this.totalProducts = 0,
    this.createdAt,
    this.updatedAt,
  });

  /// Mengonversi payload data JSON dari REST API backend menjadi objek [CategoryModel].
  factory CategoryModel.fromJson(Map<String, dynamic> json) {
    return CategoryModel(
      id: json['id'] is int ? json['id'] : int.parse(json['id'].toString()),
      name: json['name'] ?? '',
      description: json['description'],
      totalProducts: json['total_products'] != null 
          ? int.tryParse(json['total_products'].toString()) ?? 0 
          : 0,
      createdAt: json['created_at'],
      updatedAt: json['updated_at'],
    );
  }

  /// Mengonversi objek [CategoryModel] menjadi Map JSON untuk dikirim ke backend saat penambahan/pembaruan kategori.
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'description': description,
    };
  }
}
