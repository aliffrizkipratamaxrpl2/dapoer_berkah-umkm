class OrderModel {
  final int id;
  final String orderNumber;
  final int? userId;
  final String buyerName;
  final int productId;
  final String productName;
  final int quantity;
  final double pricePerItem;
  final double totalPrice;
  final String paymentMethod;
  final String status;
  final int estimatedMinutes;
  final String createdAt;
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

  String get formattedTotalPrice {
    return 'Rp ${totalPrice.toStringAsFixed(0).replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (m) => '${m[1]}.')}';
  }

  DateTime get createdAtDateTime {
    if (createdAt.isEmpty) return DateTime.now();
    try {
      return DateTime.parse(createdAt).toLocal();
    } catch (_) {
      return DateTime.now();
    }
  }

  // Waktu selesai memasak (misal 3 menit dari saat dipesan)
  DateTime get readyAtDateTime {
    final estMins = estimatedMinutes > 0 ? estimatedMinutes : 3;
    return createdAtDateTime.add(Duration(minutes: estMins));
  }

  // Sisa detik memasak secara realtime
  int get remainingSeconds {
    final now = DateTime.now();
    final diff = readyAtDateTime.difference(now).inSeconds;
    if (diff > 0) return diff;
    if (serverRemainingSeconds != null && serverRemainingSeconds! > 0) {
      return serverRemainingSeconds!;
    }
    return 0;
  }

  // Apakah waktu memasak sudah selesai?
  bool get isCookingTimeFinished => remainingSeconds <= 0;

  // Format hitung mundur MM:SS (contoh: 02:45)
  String get formattedRemainingTime {
    final secs = remainingSeconds;
    final mins = (secs ~/ 60).toString().padLeft(2, '0');
    final s = (secs % 60).toString().padLeft(2, '0');
    return '$mins:$s';
  }

  // Apakah sedang dalam proses masak?
  bool get isCooking => status.toLowerCase().contains('sedang dimasak') || status.toLowerCase().contains('dimasak');

  // Status dinamis otomatis
  String get dynamicStatus {
    if (status.toLowerCase().contains('selesai')) return 'Selesai';
    if (status.toLowerCase().contains('siap')) return 'Siap Dihidangkan';
    // Jika dari database berstatus 'Sedang Dimasak', pertahankan tetap 'Sedang Dimasak'
    if (isCooking) return 'Sedang Dimasak';
    if (isCookingTimeFinished) return 'Siap Dihidangkan';
    return status;
  }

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
