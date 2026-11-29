import 'dart:async';
import 'package:flutter/material.dart';
import '../../config/theme.dart';
import '../../models/order_model.dart';
import '../../services/api_service.dart';

/// Layar Riwayat Pesanan & Antrean Dapur (Kitchen Order History Screen).
///
/// Fitur utama:
/// - Filter tab status: "Semua", "Sedang Dimasak", "Siap Dihidangkan".
/// - Ticker realtime per detik yang memicu pembaruan hitung mundur menit & detik secara langsung.
/// - Kotak sisa waktu memasak interaktif (`⏱️ Sisa Waktu: MM:SS Menit Lagi`) dengan progress bar.
/// - Tombol demo cepat selesai masak (`⚡ Selesai Masak`) untuk uji level.
/// - Tombol penyelesaian pesanan (`✓ Selesai Dihidangkan`) yang otomatis menghapus pesanan dari antrean riwayat.
/// - Modal struk / bukti pesanan digital yang menampilkan rincian menu, harga satuan, dan metode pembayaran.
class OrderHistoryScreen extends StatefulWidget {
  const OrderHistoryScreen({super.key});

  @override
  State<OrderHistoryScreen> createState() => _OrderHistoryScreenState();
}

class _OrderHistoryScreenState extends State<OrderHistoryScreen> {
  List<OrderModel> _orders = [];
  bool _isLoading = true;
  String? _errorMessage;
  String _selectedFilter = 'Semua';
  Timer? _tickerTimer;

  @override
  void initState() {
    super.initState();
    _fetchOrders();

    // Ticker realtime setiap detik agar menit & detik sisa memasak berjalan mundur
    _tickerTimer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (!mounted) return;
      setState(() {});
    });
  }

  @override
  void dispose() {
    _tickerTimer?.cancel();
    super.dispose();
  }

  /// Mengambil daftar antrean pesanan dari endpoint backend `GET /api/products/orders/list`.
  Future<void> _fetchOrders() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    final res = await ApiService.getOrders();

    if (!mounted) return;
    setState(() {
      _isLoading = false;
      if (res.success && res.data != null) {
        _orders = res.data!;
      } else {
        _errorMessage = res.message;
      }
    });
  }

  // Selesaikan pesanan & otomatis hilangkan dari riwayat
  Future<void> _completeAndDismissOrder(OrderModel order) async {
    setState(() {
      _orders.removeWhere((o) => o.id == order.id || o.orderNumber == order.orderNumber);
    });

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Pesanan ${order.orderNumber} telah selesai dihidangkan & dihapus dari antrean.'),
        backgroundColor: Colors.green.shade700,
        duration: const Duration(seconds: 2),
      ),
    );

    await ApiService.deleteOrder(order.orderNumber);
  }

  // Simulasi cepat masak selesai (sangat berguna untuk demonstrasi di depan guru penguji)
  Future<void> _quickServeOrder(OrderModel order) async {
    await ApiService.updateOrderStatus(order.orderNumber, 'Siap Dihidangkan');
    _fetchOrders();
  }

  List<OrderModel> get _filteredOrders {
    if (_selectedFilter == 'Semua') return _orders;
    if (_selectedFilter == 'Sedang Dimasak') {
      return _orders.where((o) => o.isCooking || o.status.toLowerCase().contains('dimasak')).toList();
    }
    if (_selectedFilter == 'Siap Dihidangkan') {
      return _orders.where((o) => o.status.toLowerCase().contains('siap') || (!o.isCooking && o.dynamicStatus.toLowerCase().contains('siap'))).toList();
    }
    return _orders.where((o) {
      final s = o.dynamicStatus.toLowerCase();
      return s.contains(_selectedFilter.toLowerCase());
    }).toList();
  }

  void _showReceiptDialog(OrderModel order) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: Colors.green.shade50,
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.receipt_long, color: AppTheme.secondaryColor),
            ),
            const SizedBox(width: 10),
            const Expanded(
              child: Text(
                'Bukti Pesanan Digital',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
            ),
          ],
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Column(
                children: [
                  const Text(
                    'Dapoer Berkah UMKM',
                    style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: AppTheme.primaryColor),
                  ),
                  const Text('Sistem Operasional Kuliner', style: TextStyle(fontSize: 11, color: Colors.grey)),
                  const SizedBox(height: 8),
                  Text(
                    order.orderNumber,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 18, letterSpacing: 1.5),
                  ),
                ],
              ),
            ),
            const Divider(height: 24),
            _buildReceiptRow('Waktu Pesan', order.formattedDate),
            _buildReceiptRow('Pelanggan', order.buyerName),
            _buildReceiptRow('Metode Bayar', order.paymentMethod),
            _buildReceiptRow('Status', order.dynamicStatus),
            const Divider(height: 20),
            _buildReceiptRow('Menu', order.productName),
            _buildReceiptRow('Jumlah', '${order.quantity} Porsi'),
            _buildReceiptRow('Harga Satuan', 'Rp ${order.pricePerItem.toStringAsFixed(0)}'),
            const Divider(height: 20),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('TOTAL BAYAR', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                Text(
                  order.formattedTotalPrice,
                  style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: AppTheme.primaryColor),
                ),
              ],
            ),
          ],
        ),
        actions: [
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: AppTheme.primaryColor),
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Tutup'),
          ),
        ],
      ),
    );
  }

  Widget _buildReceiptRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
          Text(value, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final filtered = _filteredOrders;

    return Scaffold(
      backgroundColor: const Color(0xFFF7F9FA),
      appBar: AppBar(
        title: const Text('Riwayat Pesanan'),
        backgroundColor: AppTheme.primaryColor,
        elevation: 0,
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            tooltip: 'Segarkan',
            onPressed: _fetchOrders,
          ),
        ],
      ),
      body: Column(
        children: [
          // Filter Bar
          Container(
            color: Colors.white,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  _buildFilterChip('Semua'),
                  const SizedBox(width: 8),
                  _buildFilterChip('Sedang Dimasak'),
                  const SizedBox(width: 8),
                  _buildFilterChip('Siap Dihidangkan'),
                ],
              ),
            ),
          ),

          // List Pesanan
          Expanded(
            child: _isLoading
                ? const Center(child: CircularProgressIndicator())
                : _errorMessage != null
                    ? Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(Icons.error_outline, size: 48, color: Colors.redAccent),
                            const SizedBox(height: 12),
                            Text(_errorMessage!),
                            const SizedBox(height: 12),
                            ElevatedButton(
                              onPressed: _fetchOrders,
                              child: const Text('Coba Lagi'),
                            ),
                          ],
                        ),
                      )
                    : filtered.isEmpty
                        ? RefreshIndicator(
                            onRefresh: _fetchOrders,
                            child: SingleChildScrollView(
                              physics: const AlwaysScrollableScrollPhysics(),
                              child: Container(
                                height: 400,
                                alignment: Alignment.center,
                                padding: const EdgeInsets.all(24),
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Container(
                                      padding: const EdgeInsets.all(20),
                                      decoration: BoxDecoration(
                                        color: Colors.orange.shade50,
                                        shape: BoxShape.circle,
                                      ),
                                      child: const Icon(
                                        Icons.receipt_long_outlined,
                                        size: 64,
                                        color: AppTheme.primaryColor,
                                      ),
                                    ),
                                    const SizedBox(height: 16),
                                    const Text(
                                      'Tidak Ada Pesanan Aktif',
                                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                                    ),
                                    const SizedBox(height: 8),
                                    const Text(
                                      'Pesanan yang Anda beli akan muncul di sini dengan hitung mundur memasak dan otomatis menghilang setelah selesai dihidangkan.',
                                      textAlign: TextAlign.center,
                                      style: TextStyle(fontSize: 12, color: Colors.grey),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          )
                        : RefreshIndicator(
                            onRefresh: _fetchOrders,
                            child: ListView.builder(
                              padding: const EdgeInsets.all(16),
                              itemCount: filtered.length,
                              itemBuilder: (context, index) {
                                final order = filtered[index];
                                return _buildOrderCard(order);
                              },
                            ),
                          ),
          ),
        ],
      ),
    );
  }

  Widget _buildFilterChip(String label) {
    final isSelected = _selectedFilter == label;
    return ChoiceChip(
      label: Text(label),
      selected: isSelected,
      selectedColor: AppTheme.primaryColor,
      labelStyle: TextStyle(
        color: isSelected ? Colors.white : Colors.black87,
        fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
        fontSize: 12,
      ),
      onSelected: (val) {
        if (val) {
          setState(() {
            _selectedFilter = label;
          });
        }
      },
    );
  }

  Widget _buildOrderCard(OrderModel order) {
    final isCooking = order.isCooking;
    final isReady = order.status.toLowerCase().contains('siap') || (!isCooking && order.dynamicStatus == 'Siap Dihidangkan');
    final status = isCooking ? 'Sedang Dimasak' : (isReady ? 'Siap Dihidangkan' : order.dynamicStatus);

    Color statusBgColor = Colors.blue.shade50;
    Color statusTextColor = Colors.blue.shade800;
    IconData statusIcon = Icons.check_circle_outline;

    if (isCooking) {
      statusBgColor = Colors.orange.shade50;
      statusTextColor = Colors.orange.shade900;
      statusIcon = Icons.outdoor_grill_outlined;
    } else if (isReady) {
      statusBgColor = Colors.green.shade50;
      statusTextColor = Colors.green.shade800;
      statusIcon = Icons.restaurant;
    }

    // Persentase waktu berjalan (0.0 sampai 1.0)
    final totalSecs = (order.estimatedMinutes > 0 ? order.estimatedMinutes : 3) * 60;
    final progress = (totalSecs - order.remainingSeconds) / totalSecs;

    return Card(
      margin: const EdgeInsets.only(bottom: 16),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      elevation: 2,
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () => _showReceiptDialog(order),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Baris Atas: Nomor Pesanan & Waktu Transaksi Realtime
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      const Icon(Icons.receipt, size: 18, color: AppTheme.primaryColor),
                      const SizedBox(width: 6),
                      Text(
                        order.orderNumber,
                        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                      ),
                    ],
                  ),
                  Text(
                    order.formattedDate,
                    style: const TextStyle(fontSize: 11, color: Colors.grey, fontWeight: FontWeight.w500),
                  ),
                ],
              ),
              const Divider(height: 18),

              // Baris Tengah: Info Menu Makanan & Total Bayar
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 46,
                    height: 46,
                    decoration: BoxDecoration(
                      color: Colors.orange.shade50,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: const Icon(Icons.fastfood, color: AppTheme.primaryColor, size: 26),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          order.productName,
                          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          '${order.quantity} Porsi • Metode: ${order.paymentMethod}',
                          style: const TextStyle(fontSize: 12, color: Colors.blueGrey),
                        ),
                      ],
                    ),
                  ),
                  Text(
                    order.formattedTotalPrice,
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 15,
                      color: AppTheme.primaryColor,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 14),

              // KOTAK SISA WAKTU REALTIME / STATUS SIAP DIHIDANGKAN
              if (isCooking) ...[
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Colors.amber.shade50,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: Colors.amber.shade300),
                  ),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          const Icon(Icons.timer_outlined, color: Colors.deepOrange, size: 20),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text(
                                  'Sedang Dimasak di Dapur',
                                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.brown),
                                ),
                                Text(
                                  order.remainingSeconds > 0
                                      ? '⏱️ Sisa Waktu: ${order.formattedRemainingTime} Menit Lagi'
                                      : '⏱️ Durasi Memasak: ${order.estimatedMinutes} Menit (Hampir Selesai)',
                                  style: const TextStyle(
                                    fontSize: 13,
                                    fontWeight: FontWeight.bold,
                                    color: Colors.deepOrange,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          // Tombol Cepat Demo untuk Ujian Praktek
                          TextButton(
                            style: TextButton.styleFrom(
                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                              minimumSize: Size.zero,
                              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                            ),
                            onPressed: () => _quickServeOrder(order),
                            child: const Text('⚡ Selesai Masak', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.deepOrange)),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(6),
                        child: LinearProgressIndicator(
                          value: progress.clamp(0.0, 1.0),
                          minHeight: 5,
                          backgroundColor: Colors.amber.shade100,
                          valueColor: const AlwaysStoppedAnimation<Color>(Colors.deepOrange),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
              ] else if (isReady) ...[
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Colors.green.shade50,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: Colors.green.shade400, width: 1.2),
                  ),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          const Icon(Icons.room_service, color: Colors.green, size: 22),
                          const SizedBox(width: 8),
                          const Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  '🎉 Menu Sudah Jadi & Siap Dihidangkan!',
                                  style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.green),
                                ),
                                Text(
                                  'Makanan siap dinikmati di meja Anda.',
                                  style: TextStyle(fontSize: 11, color: Colors.black87),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 10),
                      // Tombol Selesai Dihidangkan (Otomatis Hilangkan dari Riwayat)
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton.icon(
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.green.shade700,
                            padding: const EdgeInsets.symmetric(vertical: 10),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                          ),
                          icon: const Icon(Icons.done_all, color: Colors.white, size: 18),
                          label: const Text(
                            'Selesai Dihidangkan (Hilangkan dari Riwayat)',
                            style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.white),
                          ),
                          onPressed: () => _completeAndDismissOrder(order),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
              ],

              // Baris Bawah: Status Badge & Tombol Lihat Struk
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    decoration: BoxDecoration(
                      color: statusBgColor,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: statusTextColor.withOpacity(0.3)),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(statusIcon, size: 14, color: statusTextColor),
                        const SizedBox(width: 6),
                        Text(
                          status,
                          style: TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.bold,
                            color: statusTextColor,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Row(
                    children: const [
                      Text(
                        'Lihat Struk',
                        style: TextStyle(fontSize: 12, color: AppTheme.secondaryColor, fontWeight: FontWeight.bold),
                      ),
                      Icon(Icons.chevron_right, size: 16, color: AppTheme.secondaryColor),
                    ],
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
