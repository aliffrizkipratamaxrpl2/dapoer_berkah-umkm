/// Model data representasi Pesanan / Transaksi Kuliner (Order) sistem UMKM Dapoer Berkah.
///
/// Digunakan untuk alur antrean pesanan dapur (Kitchen Queue), struk pembayaran digital,
/// serta pemantauan waktu memasak realtime (hitung mundur menit & detik).
class OrderModel {
  /// Kunci primer ID transaksi di database.
  final int id;

  /// Nomor unik struk nota pesanan (contoh: 'DB-239560').
  final String orderNumber;

  /// ID pengguna pemesan (jika login).
  final int? userId;

  /// Nama pelanggan yang memesan.
  final String buyerName;

  /// ID produk makanan/minuman yang dibeli.
  final int productId;

  /// Nama menu yang dipesan.
  final String productName;

  /// Kuantitas porsi yang dibeli.
  final int quantity;

  /// Harga satuan produk saat transaksi dilakukan.
  final double pricePerItem;

  /// Total nominal pembayaran (quantity * pricePerItem).
  final double totalPrice;

  /// Metode transaksi pembayaran ('Tunai', 'QRIS', 'Transfer Bank', 'Debit').
  final String paymentMethod;

  /// Status pesanan dari database ('Sedang Dimasak', 'Siap Dihidangkan', 'Selesai').
  final String status;

  /// Estimasi durasi waktu memasak dalam satuan menit (standar: 3 menit).
  final int estimatedMinutes;

  /// Waktu pembuatan transaksi pesanan (format string ISO 8601).
  final String createdAt;

  /// Sisa detik memasak yang dihitung langsung oleh server backend.
  final int? serverRemainingSeconds;

  OrderModel({
    required this.id,
    required this.orderNumber,
    this.userId,
    required this.buyerName,
    required this.productId,
    required this.productName,
    required this.quantity,
    required this.pricePerItem,
    required this.totalPrice,
    required this.paymentMethod,
    required this.status,
    required this.estimatedMinutes,
    required this.createdAt,
    this.serverRemainingSeconds,
  });

  /// Mengonversi payload data JSON dari backend API menjadi objek [OrderModel].
  factory OrderModel.fromJson(Map<String, dynamic> json) {
    return OrderModel(
      id: json['id'] is int ? json['id'] : int.tryParse(json['id'].toString()) ?? 0,
      orderNumber: json['order_number'] ?? '',
      userId: json['user_id'] is int ? json['user_id'] : int.tryParse(json['user_id']?.toString() ?? ''),
      buyerName: json['buyer_name'] ?? 'Pelanggan',
      productId: json['product_id'] is int ? json['product_id'] : int.tryParse(json['product_id'].toString()) ?? 0,
      productName: json['product_name'] ?? 'Menu Makanan',
      quantity: json['quantity'] is int ? json['quantity'] : int.tryParse(json['quantity'].toString()) ?? 1,
      pricePerItem: double.tryParse(json['price_per_item']?.toString() ?? '0') ?? 0.0,
      totalPrice: double.tryParse(json['total_price']?.toString() ?? '0') ?? 0.0,
      paymentMethod: json['payment_method'] ?? 'Tunai',
      status: json['status'] ?? 'Sedang Dimasak',
      estimatedMinutes: json['estimated_minutes'] is int ? json['estimated_minutes'] : 3,
      createdAt: json['created_at'] ?? '',
      serverRemainingSeconds: json['remaining_seconds'] is int
          ? json['remaining_seconds']
          : int.tryParse(json['remaining_seconds']?.toString() ?? ''),
    );
  }

  /// Format total harga ke dalam Rupiah Indonesia (contoh: 'Rp 44.000').
  String get formattedTotalPrice {
    return 'Rp ${totalPrice.toStringAsFixed(0).replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (m) => '${m[1]}.')}';
  }

  /// Waktu pembuatan transaksi dalam objek [DateTime] lokal pengguna.
  DateTime get createdAtDateTime {
    if (createdAt.isEmpty) return DateTime.now();
    try {
      return DateTime.parse(createdAt).toLocal();
    } catch (_) {
      return DateTime.now();
    }
  }

  /// Estimasi waktu matang pesanan (waktu dibuat + estimasi menit).
  DateTime get readyAtDateTime {
    final estMins = estimatedMinutes > 0 ? estimatedMinutes : 3;
    return createdAtDateTime.add(Duration(minutes: estMins));
  }

  /// Menghitung sisa detik memasak secara realtime dengan komparasi waktu server dan lokal.
  int get remainingSeconds {
    final now = DateTime.now();
    final diff = readyAtDateTime.difference(now).inSeconds;
    if (diff > 0) return diff;
    if (serverRemainingSeconds != null && serverRemainingSeconds! > 0) {
      return serverRemainingSeconds!;
    }
    return 0;
  }

  /// Menandakan apakah waktu hitung mundur estimasi memasak telah berakhir.
  bool get isCookingTimeFinished => remainingSeconds <= 0;

  /// Format sisa waktu memasak ke dalam menit & detik MM:SS (contoh: '02:45').
  String get formattedRemainingTime {
    final secs = remainingSeconds;
    final mins = (secs ~/ 60).toString().padLeft(2, '0');
    final s = (secs % 60).toString().padLeft(2, '0');
    return '$mins:$s';
  }

  /// Memeriksa apakah status pesanan masih dalam proses memasak di dapur.
  bool get isCooking => status.toLowerCase().contains('sedang dimasak') || status.toLowerCase().contains('dimasak');

  /// Status dinamis pesanan yang diselaraskan dengan waktu memasak.
  String get dynamicStatus {
    if (status.toLowerCase().contains('selesai')) return 'Selesai';
    if (status.toLowerCase().contains('siap')) return 'Siap Dihidangkan';
    // Jika dari database berstatus 'Sedang Dimasak', pertahankan tetap 'Sedang Dimasak'
    if (isCooking) return 'Sedang Dimasak';
    if (isCookingTimeFinished) return 'Siap Dihidangkan';
    return status;
  }

  /// Format tanggal transaksi bahasa Indonesia (contoh: '29 Nov 2026, 12:38 WIB').
  String get formattedDate {
    if (createdAt.isEmpty) return '-';
    try {
      final dt = DateTime.parse(createdAt).toLocal();
      final day = dt.day.toString().padLeft(2, '0');
      final monthNames = [
        'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
        'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
      ];
      final month = monthNames[dt.month - 1];
      final year = dt.year;
      final hour = dt.hour.toString().padLeft(2, '0');
      final min = dt.minute.toString().padLeft(2, '0');
      return '$day $month $year, $hour:$min WIB';
    } catch (_) {
      return createdAt;
    }
  }
}
