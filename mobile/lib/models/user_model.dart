/// Model data representasi entitas Pengguna (User) dalam sistem operasional UMKM.
///
/// Menyimpan data ID, Nama lengkap, Alamat email, dan Peran otoritas (`role`: 'admin', 'kasir', 'pelanggan').
class UserModel {
  /// Kunci primer ID unik pengguna.
  final int id;

  /// Nama lengkap pengguna.
  final String name;

  /// Alamat email terdaftar untuk login.
  final String email;

  /// Peran hak akses pengguna ('admin', 'kasir', atau 'pelanggan').
  final String role;

  UserModel({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
  });

  /// Memeriksa apakah pengguna memiliki hak akses penuh sebagai Administrator.
  bool get isAdmin => role.toLowerCase() == 'admin';

  /// Memeriksa apakah pengguna memiliki hak akses sebagai Kasir operasional.
  bool get isKasir => role.toLowerCase() == 'kasir';

  /// Memeriksa apakah pengguna adalah Pelanggan / Konsumen pembeli.
  bool get isPelanggan => role.toLowerCase() == 'pelanggan';

  /// Mengonversi payload JSON dari backend API menjadi objek [UserModel].
  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'] is int ? json['id'] : int.parse(json['id'].toString()),
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      role: json['role'] ?? 'pelanggan',
    );
  }

  /// Mengonversi objek [UserModel] menjadi Map JSON untuk disimpan atau dikirim.
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'email': email,
      'role': role,
    };
  }
}
