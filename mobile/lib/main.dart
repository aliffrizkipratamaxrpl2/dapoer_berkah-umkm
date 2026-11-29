import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'config/theme.dart';
import 'providers/auth_provider.dart';
import 'providers/category_provider.dart';
import 'providers/product_provider.dart';
import 'screens/splash_screen.dart';

/// Titik awal eksekusi (Entry Point) aplikasi Flutter Dapoer Berkah UMKM.
/// Memastikan *binding framework* terinisialisasi sebelum rendering antarmuka pengguna.
void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const MyApp());
}

/// Root Widget aplikasi Dapoer Berkah UMKM.
/// Mengonfigurasi `MultiProvider` untuk injeksi dependency state management global
/// (AuthProvider, CategoryProvider, ProductProvider), tema aplikasi, serta halaman awal (SplashScreen).
class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider()),
        ChangeNotifierProvider(create: (_) => CategoryProvider()),
        ChangeNotifierProvider(create: (_) => ProductProvider()),
      ],
      child: MaterialApp(
        title: 'Dapoer Berkah UMKM',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        home: const SplashScreen(),
      ),
    );
  }
}
