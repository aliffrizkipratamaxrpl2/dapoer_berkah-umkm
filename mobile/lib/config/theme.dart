import 'package:flutter/material.dart';

/// Konfigurasi Palet Warna dan Desain Tema Visual Aplikasi Dapoer Berkah UMKM.
///
/// Menggunakan nuansa warna oranye hangat (Warm Amber/Culinary Orange) yang khas untuk
/// industri makanan & minuman (F&B), dipadukan dengan aksen hijau segar (Forest Green)
/// untuk menandakan transaksi sukses dan status siap saji.
class AppTheme {
  /// Warna utama aplikasi (Oranye Hangat Dapoer Berkah).
  static const Color primaryColor = Color(0xFFE65100);
  static const Color primaryLight = Color(0xFFFFB74D);
  static const Color primaryDark = Color(0xFFBF360C);

  /// Warna sekunder untuk indikator sukses / uang / siap hidang (Hijau Segar).
  static const Color secondaryColor = Color(0xFF2E7D32);

  /// Warna latar belakang halaman.
  static const Color backgroundColor = Color(0xFFF9F9FB);

  /// Warna latar belakang kartu konten.
  static const Color cardColor = Colors.white;

  /// Warna teks utama gelap.
  static const Color textDark = Color(0xFF263238);

  /// Warna teks pudar/keterangan sekunder.
  static const Color textMuted = Color(0xFF78909C);

  /// Menghasilkan konfigurasi ThemeData Material 3 yang konsisten di seluruh antarmuka aplikasi.
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primaryColor,
        primary: primaryColor,
        secondary: secondaryColor,
        surface: backgroundColor,
      ),
      scaffoldBackgroundColor: backgroundColor,
      appBarTheme: const AppBarTheme(
        backgroundColor: primaryColor,
        foregroundColor: Colors.white,
        elevation: 0,
        centerTitle: true,
        titleTextStyle: TextStyle(
          fontSize: 18,
          fontWeight: FontWeight.bold,
          color: Colors.white,
        ),
      ),
      cardTheme: CardThemeData(
        color: cardColor,
        elevation: 2,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primaryColor,
          foregroundColor: Colors.white,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          textStyle: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: Color(0xFFCFD8DC)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: Color(0xFFCFD8DC)),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: primaryColor, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: Colors.redAccent),
        ),
      ),
    );
  }
}
