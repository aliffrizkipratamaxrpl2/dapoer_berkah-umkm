const fs = require('fs');
const path = require('path');

function escapeXml(unsafe) {
  if (typeof unsafe !== 'string') return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// ====================================================
// 1. USE CASE DIAGRAM (LENGKAP: 3 ROLE, TRANSAKSI, COUNTDOWN REALTIME, RIWAYAT & AUTO-DISMISS)
// ====================================================
function getUseCaseDiagram() {
  const cells = [
    `<mxCell id="0" />`,
    `<mxCell id="1" parent="0" />`,
    
    // Header Banner
    `<mxCell id="uc_header" value="&lt;b&gt;&lt;font style=&quot;font-size: 20px;&quot;&gt;USE CASE DIAGRAM - SISTEM UMKM DAPOER BERKAH&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 13px; color: #455A64;&quot;&gt;Arsitektur 3 Peran: Admin (Pemilik Usaha), Kasir (Pelayan Konter), dan Pelanggan (Konsumen)&lt;/font&gt;" style="text;html=1;align=center;verticalAlign=middle;resizable=0;points=[];autosize=1;strokeColor=none;fillColor=none;" vertex="1" parent="1">
      <mxGeometry x="270" y="15" width="760" height="45" as="geometry" />
    </mxCell>`,

    // System Boundary
    `<mxCell id="boundary" value="&lt;b&gt;SISTEM APLIKASI DAPOER BERKAH (FLUTTER MOBILE + NODE.JS REST API)&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#FAFAFA;strokeColor=#455A64;fontColor=#263238;strokeWidth=2;startSize=35;arcSize=10;rounded=1;collapsible=0;" vertex="1" parent="1">
      <mxGeometry x="270" y="75" width="760" height="970" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // KOTAK 1: FITUR BERSAMA (SEMUA PENGGUNA)
    // ----------------------------------------------------
    `<mxCell id="box_public" value="&lt;b style=&quot;color: #2E7D32;&quot;&gt;1. FITUR BERSAMA (Dapat Diakses Admin, Kasir, &amp;amp; Pelanggan)&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#E8F5E9;strokeColor=#81C784;fontColor=#1B5E20;startSize=26;rounded=1;collapsible=0;strokeWidth=1.5;" vertex="1" parent="boundary">
      <mxGeometry x="30" y="45" width="700" height="155" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_login" value="&lt;b&gt;1. Registrasi &amp;amp; Login Akun&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Masuk sebagai Admin, Kasir, atau Pelanggan)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#4CAF50;strokeWidth=1.5;fontColor=#1B5E20;" vertex="1" parent="box_public">
      <mxGeometry x="20" y="38" width="310" height="48" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_view" value="&lt;b&gt;2. Melihat Katalog Menu Makanan&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Lihat nama, foto asli, harga, dan sisa stok)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#4CAF50;strokeWidth=1.5;fontColor=#1B5E20;" vertex="1" parent="box_public">
      <mxGeometry x="360" y="38" width="315" height="48" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_filter" value="&lt;b&gt;3. Mencari &amp;amp; Memfilter Kategori Menu&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Pilih Makanan Utama, Minuman Segar, atau Cemilan)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#4CAF50;strokeWidth=1.5;fontColor=#1B5E20;" vertex="1" parent="box_public">
      <mxGeometry x="190" y="96" width="330" height="48" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // KOTAK 2: TRANSAKSI, PROSES MEMASAK REALTIME & ANTREAN DAPUR
    // ----------------------------------------------------
    `<mxCell id="box_order" value="&lt;b style=&quot;color: #0D47A1;&quot;&gt;2. TRANSAKSI, HITUNG MUNDUR MEMASAK &amp;amp; ANTREAN DAPUR (Pelanggan &amp;amp; Kasir)&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#E3F2FD;strokeColor=#64B5F6;fontColor=#0D47A1;startSize=26;rounded=1;collapsible=0;strokeWidth=2;" vertex="1" parent="boundary">
      <mxGeometry x="30" y="220" width="700" height="340" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_buy" value="&lt;b&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;4. Membeli Menu &amp;amp; Pilih Metode Bayar&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 10.5px; color: #1565C0;&quot;&gt;(Pilihan: Tunai, QRIS E-Wallet, Transfer Bank, Debit)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#BBDEFB;strokeColor=#1976D2;strokeWidth=2;fontColor=#0D47A1;" vertex="1" parent="box_order">
      <mxGeometry x="20" y="40" width="310" height="52" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_stock" value="&lt;b&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;5. Potong Stok Otomatis&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 10.5px; color: #B71C1C;&quot;&gt;(UPDATE products SET stock = stock - qty)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFF3E0;strokeColor=#FF9800;strokeWidth=2;fontColor=#BF360C;" vertex="1" parent="box_order">
      <mxGeometry x="370" y="40" width="300" height="52" as="geometry" />
    </mxCell>`,
    `<mxCell id="inc_buy_stock" value="&amp;lt;&amp;lt;include&amp;gt;&amp;gt;" style="edgeStyle=orthogonalEdgeStyle;dashed=1;html=1;endArrow=open;strokeWidth=2;strokeColor=#1976D2;fontColor=#0D47A1;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;" edge="1" parent="box_order" source="uc_buy" target="uc_stock">
      <mxGeometry relative="1" as="geometry" />
    </mxCell>`,

    `<mxCell id="uc_cook" value="&lt;b&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;6. Pantau Hitung Mundur Memasak (MM:SS)&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 10.5px; color: #E65100;&quot;&gt;(Countdown realtime timer &amp;amp; Simulasi Cepat Uji Level)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFDE7;strokeColor=#FBC02D;strokeWidth=1.5;fontColor=#E65100;" vertex="1" parent="box_order">
      <mxGeometry x="20" y="112" width="310" height="54" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_back_menu" value="&lt;b&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;7. Beli Menu Lain Saat Memasak&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 10.5px; color: #4A148C;&quot;&gt;(Kembali ke katalog tanpa membatalkan masakan dapur)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#EDE7F6;strokeColor=#7E57C2;strokeWidth=1.5;fontColor=#4A148C;" vertex="1" parent="box_order">
      <mxGeometry x="370" y="112" width="300" height="54" as="geometry" />
    </mxCell>`,

    `<mxCell id="uc_history" value="&lt;b&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;8. Riwayat Pesanan &amp;amp; Durasi Realtime&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 10.5px; color: #1B5E20;&quot;&gt;(Tab: Semua, Sedang Dimasak, Siap Dihidangkan &amp;amp; Struk)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#C8E6C9;strokeColor=#2E7D32;strokeWidth=2;fontColor=#1B5E20;" vertex="1" parent="box_order">
      <mxGeometry x="20" y="186" width="310" height="54" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_dismiss" value="&lt;b&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;9. Otomatis Terhapus Saat Disajikan&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 10.5px; color: #B71C1C;&quot;&gt;(Pesanan selesai dihidangkan &amp;amp; antrean otomatis bersih)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFEBEE;strokeColor=#E53935;strokeWidth=1.5;fontColor=#B71C1C;" vertex="1" parent="box_order">
      <mxGeometry x="370" y="186" width="300" height="54" as="geometry" />
    </mxCell>`,
    `<mxCell id="inc_hist_dismiss" value="&amp;lt;&amp;lt;include&amp;gt;&amp;gt;" style="edgeStyle=orthogonalEdgeStyle;dashed=1;html=1;endArrow=open;strokeWidth=2;strokeColor=#2E7D32;fontColor=#1B5E20;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;" edge="1" parent="box_order" source="uc_history" target="uc_dismiss">
      <mxGeometry relative="1" as="geometry" />
    </mxCell>`,

    `<mxCell id="note_buy" value="&lt;i&gt;*Setiap transaksi mencatat nota unik DB-XXXXXX, potong stok otomatis, timer presisi server, dan auto-dismiss saat hidangan selesai.*&lt;/i&gt;" style="text;html=1;align=center;verticalAlign=middle;resizable=0;points=[];autosize=1;strokeColor=none;fillColor=none;fontSize=11;fontColor=#455A64;" vertex="1" parent="box_order">
      <mxGeometry x="10" y="270" width="680" height="30" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // KOTAK 3: FITUR KHUSUS ADMIN
    // ----------------------------------------------------
    `<mxCell id="box_admin" value="&lt;b style=&quot;color: #D84315;&quot;&gt;3. FITUR KELOLA RESTORAN &amp;amp; MASTER DATA (Khusus Hak Akses Role Admin)&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#FFF3E0;strokeColor=#FFB74D;fontColor=#BF360C;startSize=26;rounded=1;collapsible=0;strokeWidth=1.5;" vertex="1" parent="boundary">
      <mxGeometry x="30" y="580" width="700" height="370" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_add" value="&lt;b&gt;10. Menambah Menu Baru &amp;amp; Upload Foto&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Input nama makanan, harga, stok, dan foto kamera/galeri)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;strokeWidth=1.5;fontColor=#BF360C;" vertex="1" parent="box_admin">
      <mxGeometry x="20" y="45" width="315" height="52" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_edit" value="&lt;b&gt;11. Mengubah Data &amp;amp; Update Stok Menu&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Ganti harga, ubah nama, atau restock porsi)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;strokeWidth=1.5;fontColor=#BF360C;" vertex="1" parent="box_admin">
      <mxGeometry x="365" y="45" width="315" height="52" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_del" value="&lt;b&gt;12. Menghapus Menu Makanan&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Konfirmasi dialog 'Yakin hapus?' &amp;amp; hapus berkas foto fisik)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFEBEE;strokeColor=#E53935;strokeWidth=1.5;fontColor=#C62828;" vertex="1" parent="box_admin">
      <mxGeometry x="20" y="118" width="315" height="52" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_cat" value="&lt;b&gt;13. Mengelola Master Kategori Menu&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Tambah, edit, dan hapus kategori hidangan kuliner)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;strokeWidth=1.5;fontColor=#BF360C;" vertex="1" parent="box_admin">
      <mxGeometry x="365" y="118" width="315" height="52" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_dash" value="&lt;b&gt;14. Dashboard Ringkasan &amp;amp; Peringatan Stok Menipis&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #555;&quot;&gt;(Total menu, stok &amp;lt; 10 porsi, dan visualisasi status operasional)&lt;/font&gt;" style="ellipse;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;strokeWidth=1.5;fontColor=#BF360C;" vertex="1" parent="box_admin">
      <mxGeometry x="160" y="190" width="380" height="55" as="geometry" />
    </mxCell>`,
    `<mxCell id="uc_logout" value="&lt;b&gt;15. Logout Akun&lt;/b&gt; (Hapus Sesi Token JWT SharedPreferences)" style="ellipse;whiteSpace=wrap;html=1;fillColor=#ECEFF1;strokeColor=#78909C;strokeWidth=1;fontColor=#37474F;" vertex="1" parent="box_admin">
      <mxGeometry x="220" y="270" width="260" height="45" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // 3 AKTOR (SISI KIRI)
    // ----------------------------------------------------
    `<mxCell id="actor_admin" value="&lt;b&gt;ADMIN&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #E65100;&quot;&gt;Pemilik UMKM&lt;/font&gt;" style="shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;fillColor=#FFE082;strokeColor=#FF8F00;strokeWidth=2.5;fontColor=#BF360C;fontStyle=1;" vertex="1" parent="1">
      <mxGeometry x="70" y="660" width="60" height="110" as="geometry" />
    </mxCell>`,
    `<mxCell id="actor_kasir" value="&lt;b&gt;KASIR&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #2E7D32;&quot;&gt;Staf Pelayan&lt;/font&gt;" style="shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;fillColor=#C8E6C9;strokeColor=#388E3C;strokeWidth=2.5;fontColor=#1B5E20;fontStyle=1;" vertex="1" parent="1">
      <mxGeometry x="70" y="390" width="60" height="110" as="geometry" />
    </mxCell>`,
    `<mxCell id="actor_pelanggan" value="&lt;b&gt;PELANGGAN&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 11px; color: #1565C0;&quot;&gt;Konsumen Pembeli&lt;/font&gt;" style="shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;fillColor=#BBDEFB;strokeColor=#1976D2;strokeWidth=2.5;fontColor=#0D47A1;fontStyle=1;" vertex="1" parent="1">
      <mxGeometry x="70" y="140" width="60" height="110" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // GARIS PENGHUBUNG AKTOR KE FITUR
    // ----------------------------------------------------
    // Pelanggan -> Kotak 1 & 2
    `<mxCell id="edge_plg_box1" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.5;entryDx=0;entryDy=0;endArrow=none;strokeColor=#1976D2;strokeWidth=2;" edge="1" parent="1" source="actor_pelanggan" target="box_public"><mxGeometry relative="1" as="geometry" /></mxCell>`,
    `<mxCell id="edge_plg_box2" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.35;entryDx=0;entryDy=0;endArrow=none;strokeColor=#1976D2;strokeWidth=2.5;" edge="1" parent="1" source="actor_pelanggan" target="box_order"><mxGeometry relative="1" as="geometry" /></mxCell>`,

    // Kasir -> Kotak 1 & 2
    `<mxCell id="edge_ksr_box1" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.8;entryDx=0;entryDy=0;endArrow=none;strokeColor=#2E7D32;strokeWidth=2;" edge="1" parent="1" source="actor_kasir" target="box_public"><mxGeometry relative="1" as="geometry" /></mxCell>`,
    `<mxCell id="edge_ksr_box2" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.65;entryDx=0;entryDy=0;endArrow=none;strokeColor=#2E7D32;strokeWidth=2.5;" edge="1" parent="1" source="actor_kasir" target="box_order"><mxGeometry relative="1" as="geometry" /></mxCell>`,

    // Admin -> Kotak 1, 2, & 3
    `<mxCell id="edge_adm_box1" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.9;entryDx=0;entryDy=0;endArrow=none;strokeColor=#FF8F00;strokeWidth=1.5;" edge="1" parent="1" source="actor_admin" target="box_public"><mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="180" y="690"/><mxPoint x="180" y="200"/></Array></mxGeometry></mxCell>`,
    `<mxCell id="edge_adm_box2" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.9;entryDx=0;entryDy=0;endArrow=none;strokeColor=#FF8F00;strokeWidth=1.5;" edge="1" parent="1" source="actor_admin" target="box_order"><mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="200" y="710"/><mxPoint x="200" y="530"/></Array></mxGeometry></mxCell>`,
    `<mxCell id="edge_adm_box3" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;entryX=0;entryY=0.5;entryDx=0;entryDy=0;endArrow=none;strokeColor=#FF8F00;strokeWidth=3;" edge="1" parent="1" source="actor_admin" target="box_admin"><mxGeometry relative="1" as="geometry" /></mxCell>`,

    // ----------------------------------------------------
    // KOTAK CONTEKAN PRESENTASI (SISI KANAN)
    // ----------------------------------------------------
    `<mxCell id="card_guide" value="&lt;b&gt;&lt;font style=&quot;font-size: 14px; color: #D84315;&quot;&gt;💡 CONTEKAN PRESENTASI UJI LEVEL&lt;/font&gt;&lt;/b&gt;&lt;hr&gt;&lt;br&gt;&lt;b style=&quot;color: #0D47A1;&quot;&gt;1. Pelanggan (Konsumen):&lt;/b&gt;&lt;br&gt;• Registrasi akun &amp;amp; masuk ke katalog.&lt;br&gt;• Pilih menu, jumlah porsi, dan &lt;b&gt;metode pembayaran&lt;/b&gt; (Tunai, QRIS, Transfer, Debit).&lt;br&gt;• Memantau &lt;b&gt;waktu memasak realtime (MM:SS)&lt;/b&gt;.&lt;br&gt;• Bisa menekan &lt;b&gt;Beli Menu Lain&lt;/b&gt; selagi masakan dapur tetap berjalan.&lt;br&gt;• Memantau antrean di &lt;b&gt;Riwayat Pesanan&lt;/b&gt; beserta struk digital nota.&lt;br&gt;&lt;br&gt;&lt;b style=&quot;color: #2E7D32;&quot;&gt;2. Kasir (Pelayan):&lt;/b&gt;&lt;br&gt;• Melayani pesanan langsung di kasir.&lt;br&gt;• Memantau status antrean dapur.&lt;br&gt;• Menyerahkan hidangan ke meja pelanggan dan menyelesaikan pesanan.&lt;br&gt;&lt;br&gt;&lt;b style=&quot;color: #E65100;&quot;&gt;3. Admin (Pemilik Toko):&lt;/b&gt;&lt;br&gt;• Kelola penuh menu (CRUD) &amp;amp; &lt;b&gt;upload foto asli kamera/galeri&lt;/b&gt;.&lt;br&gt;• Memantau peringatan &lt;b&gt;stok menipis (&amp;lt; 10 porsi)&lt;/b&gt; di dashboard.&lt;br&gt;&lt;br&gt;&lt;b style=&quot;color: #C62828;&quot;&gt;★ Alur Transaksi Otomatis:&lt;/b&gt;&lt;br&gt;Beli ➔ Potong Stok (UPDATE stock = stock - qty) ➔ Hitung Mundur Memasak ➔ Siap Dihidangkan ➔ Otomatis Terhapus dari Riwayat Antrean." style="shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;darkOpacity=0.05;fillColor=#FFFDE7;strokeColor=#FBC02D;fontColor=#263238;align=left;verticalAlign=top;spacingLeft=12;spacingTop=12;spacingRight=12;strokeWidth=1.5;" vertex="1" parent="1">
      <mxGeometry x="1070" y="85" width="350" height="950" as="geometry" />
    </mxCell>`
  ];

  return `  <diagram id="diagram_usecase" name="1. Use Case Diagram">
    <mxGraphModel dx="1450" dy="1100" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1480" pageHeight="1100" background="#FFFFFF" math="0" shadow="0">
      <root>
${cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
}

// ====================================================
// 2. ACTIVITY DIAGRAM (ALUR TRANSAKSI REALTIME, MEMASAK, MULTI-BUY, AUTO-DISMISS)
// ====================================================
function getActivityDiagram() {
  const cells = [
    `<mxCell id="0" />`,
    `<mxCell id="1" parent="0" />`,

    // Title
    `<mxCell id="act_title" value="&lt;b&gt;&lt;font style=&quot;font-size: 20px;&quot;&gt;ACTIVITY DIAGRAM - ALUR OPERASIONAL UTAMA DAPOER BERKAH&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 13px; color: #455A64;&quot;&gt;Dilengkapi alur Transaksi Stok Realtime, Hitung Mundur Memasak, Navigasi Beli Menu Lain, dan Auto-Dismiss Riwayat&lt;/font&gt;" style="text;html=1;align=center;verticalAlign=middle;resizable=0;points=[];autosize=1;strokeColor=none;fillColor=none;" vertex="1" parent="1">
      <mxGeometry x="380" y="15" width="940" height="45" as="geometry" />
    </mxCell>`,

    // =========================================================================
    // ALUR 1 (KIRI - BIRU): PEMBELIAN, HITUNG MUNDUR, BELI MENU LAIN & AUTO-DISMISS
    // =========================================================================
    `<mxCell id="lane_buy" value="&lt;b&gt;ALUR 1: PEMBELIAN, HITUNG MUNDUR MEMASAK, &amp;amp; ANTREAN DAPUR&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#E3F2FD;strokeColor=#1976D2;fontColor=#0D47A1;startSize=32;rounded=1;collapsible=0;strokeWidth=2;" vertex="1" parent="1">
      <mxGeometry x="40" y="80" width="540" height="1060" as="geometry" />
    </mxCell>`,

    `<mxCell id="start_buy" value="" style="ellipse;html=1;shape=startState;fillColor=#1976D2;strokeColor=#0D47A1;" vertex="1" parent="lane_buy"><mxGeometry x="255" y="45" width="30" height="30" as="geometry" /></mxCell>`,

    `<mxCell id="step1_buy" value="&lt;b&gt;1. Pilih Menu &amp;amp; Jumlah Porsi&lt;/b&gt;&lt;br&gt;Pelanggan menentukan kuantitas dengan tombol [+] / [-]" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#1976D2;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_buy">
      <mxGeometry x="105" y="95" width="330" height="45" as="geometry" />
    </mxCell>`,

    `<mxCell id="dec_buy" value="&lt;b&gt;Apakah Stok&lt;br&gt;Mencukupi?&lt;/b&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#FFF9C4;strokeColor=#FBC02D;strokeWidth=2;fontColor=#F57F17;fontStyle=1;" vertex="1" parent="lane_buy">
      <mxGeometry x="195" y="160" width="150" height="60" as="geometry" />
    </mxCell>`,

    `<mxCell id="warn_habis" value="&lt;b&gt;Stok Tidak Cukup!&lt;/b&gt;&lt;br&gt;Tombol beli dinonaktifkan" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFEBEE;strokeColor=#E53935;arcSize=15;fontColor=#C62828;" vertex="1" parent="lane_buy">
      <mxGeometry x="20" y="240" width="150" height="45" as="geometry" />
    </mxCell>`,

    `<mxCell id="step2_pay" value="&lt;b&gt;2. Pilih Metode Transaksi Pembayaran&lt;/b&gt;&lt;br&gt;Pilihan: &lt;b&gt;Tunai&lt;/b&gt;, &lt;b&gt;QRIS E-Wallet&lt;/b&gt;, &lt;b&gt;Transfer Bank&lt;/b&gt;, atau &lt;b&gt;Debit&lt;/b&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#E8F5E9;strokeColor=#2E7D32;arcSize=15;strokeWidth=1.5;fontColor=#1B5E20;" vertex="1" parent="lane_buy">
      <mxGeometry x="190" y="240" width="330" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="step3_buy" value="&lt;b&gt;3. Klik 'Konfirmasi &amp;amp; Bayar'&lt;/b&gt;&lt;br&gt;Backend terbitkan nota DB-XXXXXX &amp;amp; kurangi stok otomatis:&lt;br&gt;&lt;font style=&quot;color: #D84315; font-family: monospace;&quot;&gt;&lt;b&gt;UPDATE products SET stock = stock - qty&lt;/b&gt;&lt;/font&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFF3E0;strokeColor=#FF9800;arcSize=15;strokeWidth=2;fontColor=#BF360C;" vertex="1" parent="lane_buy">
      <mxGeometry x="70" y="320" width="400" height="65" as="geometry" />
    </mxCell>`,

    `<mxCell id="step4_cook" value="&lt;b&gt;4. Masuk Layar Memasak: Hitung Mundur Realtime&lt;/b&gt;&lt;br&gt;Timer berjalan mundur presisi per detik (Contoh: 02:44 Menit)&lt;br&gt;&lt;font style=&quot;color: #2E7D32;&quot;&gt;Tersedia tombol demo: &lt;b&gt;⚡ Percepat Memasak (Simulasi Uji Level)&lt;/b&gt;&lt;/font&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFDE7;strokeColor=#FBC02D;arcSize=15;strokeWidth=2;fontColor=#E65100;" vertex="1" parent="lane_buy">
      <mxGeometry x="60" y="415" width="420" height="65" as="geometry" />
    </mxCell>`,

    // Fork Pilihan Aksi Saat Memasak
    `<mxCell id="fork_action" value="" style="line;strokeWidth=3;fillColor=none;align=left;verticalAlign=middle;strokeColor=#1976D2;" vertex="1" parent="lane_buy">
      <mxGeometry x="120" y="505" width="300" height="8" as="geometry" />
    </mxCell>`,

    `<mxCell id="step4_back" value="&lt;b&gt;Opsi A: Tombol 'Beli Menu Lain'&lt;/b&gt;&lt;br&gt;Pelanggan kembali ke katalog makanan untuk memesan menu lain tanpa mengganggu pesanan dapur" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#EDE7F6;strokeColor=#7E57C2;arcSize=15;fontColor=#4A148C;fontSize=11;" vertex="1" parent="lane_buy">
      <mxGeometry x="30" y="540" width="220" height="65" as="geometry" />
    </mxCell>`,

    `<mxCell id="step4_hist" value="&lt;b&gt;Opsi B: Tombol 'Riwayat Pesanan'&lt;/b&gt;&lt;br&gt;Membuka antrean dapur untuk memantau sisa durasi memasak &amp;amp; melihat nota digital transaksi" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#E8F5E9;strokeColor=#43A047;arcSize=15;fontColor=#1B5E20;fontSize=11;" vertex="1" parent="lane_buy">
      <mxGeometry x="280" y="540" width="230" height="65" as="geometry" />
    </mxCell>`,

    `<mxCell id="join_action" value="" style="line;strokeWidth=3;fillColor=none;align=left;verticalAlign=middle;strokeColor=#1976D2;" vertex="1" parent="lane_buy">
      <mxGeometry x="120" y="635" width="300" height="8" as="geometry" />
    </mxCell>`,

    `<mxCell id="step5_ready" value="&lt;b&gt;5. 🎉 Hidangan Matang: 'Siap Dihidangkan'&lt;/b&gt;&lt;br&gt;Countdown berakhir (00:00), status otomatis berubah 'Siap Dihidangkan'&lt;br&gt;Staf kasir / pelayan menyajikan hidangan ke meja makan pelanggan" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#C8E6C9;strokeColor=#2E7D32;arcSize=15;fontColor=#1B5E20;fontStyle=1;strokeWidth=2;" vertex="1" parent="lane_buy">
      <mxGeometry x="60" y="670" width="420" height="65" as="geometry" />
    </mxCell>`,

    `<mxCell id="step6_dismiss" value="&lt;b&gt;6. Selesai Dihidangkan: Otomatis Menghilang 🗑️&lt;/b&gt;&lt;br&gt;Setelah pesanan selesai dinikmati, pengguna / kasir mengonfirmasi:&lt;br&gt;&lt;font style=&quot;color: #C62828; font-family: monospace;&quot;&gt;&lt;b&gt;DELETE FROM orders WHERE order_number = ?&lt;/b&gt;&lt;/font&gt;&lt;br&gt;Pesanan otomatis terhapus dari antrean agar layar dapur tetap bersih" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFEBEE;strokeColor=#E53935;arcSize=15;fontColor=#C62828;fontStyle=1;strokeWidth=2;" vertex="1" parent="lane_buy">
      <mxGeometry x="60" y="765" width="420" height="75" as="geometry" />
    </mxCell>`,

    `<mxCell id="end_buy" value="" style="ellipse;html=1;shape=endState;fillColor=#D32F2F;strokeColor=#B71C1C;" vertex="1" parent="lane_buy"><mxGeometry x="255" y="875" width="30" height="30" as="geometry" /></mxCell>`,

    // Edges Lane 1
    `<mxCell id="e_b1" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_buy" source="start_buy" target="step1_buy"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b2" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_buy" source="step1_buy" target="dec_buy"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b3_no" value="Tidak Cukup" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeColor=#E53935;fontColor=#C62828;" edge="1" parent="lane_buy" source="dec_buy" target="warn_habis"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b3_yes" value="Stok Cukup (Ya)" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeColor=#2E7D32;fontColor=#1B5E20;strokeWidth=1.5;" edge="1" parent="lane_buy" source="dec_buy" target="step2_pay"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b4" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_buy" source="step2_pay" target="step3_buy"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b5" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2;strokeColor=#E65100;" edge="1" parent="lane_buy" source="step3_buy" target="step4_cook"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b5_fork" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=none;strokeWidth=2;" edge="1" parent="lane_buy" source="step4_cook" target="fork_action"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_fork_a" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_buy" source="fork_action" target="step4_back"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_fork_b" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_buy" source="fork_action" target="step4_hist"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_join_a" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=none;strokeWidth=1.5;" edge="1" parent="lane_buy" source="step4_back" target="join_action"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_join_b" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=none;strokeWidth=1.5;" edge="1" parent="lane_buy" source="step4_hist" target="join_action"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b6" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2;strokeColor=#2E7D32;" edge="1" parent="lane_buy" source="join_action" target="step5_ready"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b7" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2.5;strokeColor=#E53935;" edge="1" parent="lane_buy" source="step5_ready" target="step6_dismiss"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_b8" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_buy" source="step6_dismiss" target="end_buy"><mxGeometry relative="1" as="geometry"/></mxCell>`,

    // =========================================================================
    // ALUR 2 (TENGAH - HIJAU): AUTENTIKASI LOGIN (SEMUA PENGGUNA)
    // =========================================================================
    `<mxCell id="lane_login" value="&lt;b&gt;ALUR 2: AUTENTIKASI &amp;amp; CEK SERVER (3 PERAN)&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#E8F5E9;strokeColor=#4CAF50;fontColor=#1B5E20;startSize=32;rounded=1;collapsible=0;strokeWidth=2;" vertex="1" parent="1">
      <mxGeometry x="610" y="80" width="480" height="1060" as="geometry" />
    </mxCell>`,

    `<mxCell id="start_login" value="" style="ellipse;html=1;shape=startState;fillColor=#4CAF50;strokeColor=#1B5E20;" vertex="1" parent="lane_login"><mxGeometry x="225" y="45" width="30" height="30" as="geometry" /></mxCell>`,

    `<mxCell id="step1_log" value="&lt;b&gt;1. Buka Aplikasi &amp;amp; Cek Indikator Server&lt;/b&gt;&lt;br&gt;Sistem mendeteksi koneksi backend (🟢 Online / 🔴 Offline)&lt;br&gt;Tersedia tombol Quick Login: Admin, Kasir, atau Pelanggan" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#4CAF50;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_login">
      <mxGeometry x="75" y="100" width="330" height="55" as="geometry" />
    </mxCell>`,

    `<mxCell id="step2_log" value="&lt;b&gt;2. Masukkan Kredensial Email &amp;amp; Password&lt;/b&gt;&lt;br&gt;Pengguna menginput akun lalu menekan tombol 'Masuk'" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#4CAF50;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_login">
      <mxGeometry x="75" y="185" width="330" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="dec_log" value="&lt;b&gt;Apakah Email &amp;amp;&lt;br&gt;Password Valid?&lt;/b&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#FFF9C4;strokeColor=#FBC02D;strokeWidth=2;fontColor=#F57F17;fontStyle=1;" vertex="1" parent="lane_login">
      <mxGeometry x="155" y="270" width="170" height="65" as="geometry" />
    </mxCell>`,

    `<mxCell id="err_log" value="&lt;b&gt;Login Gagal!&lt;/b&gt;&lt;br&gt;Muncul SnackBar merah 'Email atau password salah'" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFEBEE;strokeColor=#E53935;arcSize=15;fontColor=#C62828;" vertex="1" parent="lane_login">
      <mxGeometry x="15" y="360" width="180" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="step3_log" value="&lt;b&gt;3. Verifikasi Cocok &amp;amp; Terima Token JWT&lt;/b&gt;&lt;br&gt;Server mengirim token JWT dan data peran pengguna (Role)&lt;br&gt;Disimpan aman ke dalam SharedPreferences perangkat" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#4CAF50;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_login">
      <mxGeometry x="220" y="360" width="250" height="55" as="geometry" />
    </mxCell>`,

    `<mxCell id="step4_log" value="&lt;b&gt;4. Masuk Beranda Sesuai Hak Akses (Role)&lt;/b&gt;&lt;br&gt;• Admin: Dashboard operasional, kelola produk &amp;amp; kategori&lt;br&gt;• Kasir &amp;amp; Pelanggan: Katalog menu, pesanan &amp;amp; antrean dapur" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#C8E6C9;strokeColor=#2E7D32;arcSize=15;fontColor=#1B5E20;fontStyle=1;strokeWidth=2;" vertex="1" parent="lane_login">
      <mxGeometry x="75" y="450" width="330" height="65" as="geometry" />
    </mxCell>`,

    `<mxCell id="end_log" value="" style="ellipse;html=1;shape=endState;fillColor=#D32F2F;strokeColor=#B71C1C;" vertex="1" parent="lane_login"><mxGeometry x="225" y="555" width="30" height="30" as="geometry" /></mxCell>`,

    // Edges Lane 2
    `<mxCell id="e_l1" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_login" source="start_login" target="step1_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_l2" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_login" source="step1_log" target="step2_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_l3" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_login" source="step2_log" target="dec_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_l4_no" value="Salah" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeColor=#E53935;fontColor=#C62828;" edge="1" parent="lane_login" source="dec_log" target="err_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_l4_err_loop" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeColor=#E53935;entryX=0;entryY=0.5;entryDx=0;entryDy=0;" edge="1" parent="lane_login" source="err_log" target="step2_log"><mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="45" y="210"/></Array></mxGeometry></mxCell>`,
    `<mxCell id="e_l4_yes" value="Valid (Benar)" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeColor=#2E7D32;fontColor=#1B5E20;strokeWidth=1.5;" edge="1" parent="lane_login" source="dec_log" target="step3_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_l5" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_login" source="step3_log" target="step4_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_l6" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_login" source="step4_log" target="end_log"><mxGeometry relative="1" as="geometry"/></mxCell>`,

    // =========================================================================
    // ALUR 3 (KANAN - ORANYE): ADMIN TAMBAH MENU & UPLOAD FOTO MULTIPART
    // =========================================================================
    `<mxCell id="lane_add" value="&lt;b&gt;ALUR 3: KELOLA MENU &amp;amp; FOTO FISIK (KHUSUS ADMIN)&lt;/b&gt;" style="swimlane;whiteSpace=wrap;html=1;fillColor=#FFF3E0;strokeColor=#FF9800;fontColor=#BF360C;startSize=32;rounded=1;collapsible=0;strokeWidth=2;" vertex="1" parent="1">
      <mxGeometry x="1120" y="80" width="480" height="1060" as="geometry" />
    </mxCell>`,

    `<mxCell id="start_add" value="" style="ellipse;html=1;shape=startState;fillColor=#FF9800;strokeColor=#BF360C;" vertex="1" parent="lane_add"><mxGeometry x="225" y="45" width="30" height="30" as="geometry" /></mxCell>`,

    `<mxCell id="step1_add" value="&lt;b&gt;1. Klik Tombol Tambah [+] / FAB&lt;/b&gt;&lt;br&gt;Admin membuka halaman Form Tambah Menu Baru" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_add">
      <mxGeometry x="75" y="100" width="330" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="step2_add" value="&lt;b&gt;2. Input Informasi Hidangan Kuliner&lt;/b&gt;&lt;br&gt;Pilih Kategori, isi Nama Menu, Harga Jual, dan Stok Awal Porsi" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_add">
      <mxGeometry x="75" y="180" width="330" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="step3_add" value="&lt;b&gt;3. Pilih Berkas Foto (Kamera / Galeri)&lt;/b&gt;&lt;br&gt;Memotret hidangan langsung atau mengambil gambar dari galeri HP" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_add">
      <mxGeometry x="75" y="260" width="330" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="step4_add" value="&lt;b&gt;4. Kirim Request Multipart/Form-Data&lt;/b&gt;&lt;br&gt;Aplikasi mengunggah file foto fisik dan data ke endpoint API" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#FF9800;arcSize=15;strokeWidth=1.5;" vertex="1" parent="lane_add">
      <mxGeometry x="75" y="340" width="330" height="50" as="geometry" />
    </mxCell>`,

    `<mxCell id="step5_add" value="&lt;b&gt;5. Simpan ke Database Aiven Cloud &amp;amp; Storage&lt;/b&gt;&lt;br&gt;Server menyimpan foto di folder /uploads dan data ke tabel products" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#FFE0B2;strokeColor=#FB8C00;arcSize=15;strokeWidth=2;fontColor=#E65100;" vertex="1" parent="lane_add">
      <mxGeometry x="65" y="420" width="350" height="55" as="geometry" />
    </mxCell>`,

    `<mxCell id="step6_add" value="&lt;b&gt;6. Katalog Menu Otomatis Ter-update&lt;/b&gt;&lt;br&gt;Katalog me-refresh secara otomatis dan menampilkan menu baru" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#C8E6C9;strokeColor=#2E7D32;arcSize=15;fontColor=#1B5E20;fontStyle=1;strokeWidth=2;" vertex="1" parent="lane_add">
      <mxGeometry x="75" y="505" width="330" height="55" as="geometry" />
    </mxCell>`,

    `<mxCell id="end_add" value="" style="ellipse;html=1;shape=endState;fillColor=#D32F2F;strokeColor=#B71C1C;" vertex="1" parent="lane_add"><mxGeometry x="225" y="590" width="30" height="30" as="geometry" /></mxCell>`,

    // Edges Lane 3
    `<mxCell id="e_a1" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_add" source="start_add" target="step1_add"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_a2" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_add" source="step1_add" target="step2_add"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_a3" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_add" source="step2_add" target="step3_add"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_a4" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_add" source="step3_add" target="step4_add"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_a5" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2;strokeColor=#E65100;" edge="1" parent="lane_add" source="step4_add" target="step5_add"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_a6" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2;strokeColor=#2E7D32;" edge="1" parent="lane_add" source="step5_add" target="step6_add"><mxGeometry relative="1" as="geometry"/></mxCell>`,
    `<mxCell id="e_a7" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=1.5;" edge="1" parent="lane_add" source="step6_add" target="end_add"><mxGeometry relative="1" as="geometry"/></mxCell>`
  ];

  return `  <diagram id="diagram_activity" name="2. Activity Diagram">
    <mxGraphModel dx="1600" dy="1150" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1680" pageHeight="1150" background="#FFFFFF" math="0" shadow="0">
      <root>
${cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
}

// ====================================================
// 3. CLASS DIAGRAM (STRUKTUR LENGKAP: 4 MODEL, API SERVICE, & 2 CONTROLLER SCREEN)
// ====================================================
function getClassDiagram() {
  const cells = [
    `<mxCell id="0" />`,
    `<mxCell id="1" parent="0" />`,

    // Title
    `<mxCell id="cls_title" value="&lt;b&gt;&lt;font style=&quot;font-size: 20px;&quot;&gt;CLASS DIAGRAM - ARSITEKTUR KELAS SISTEM DAPOER BERKAH&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 13px; color: #455A64;&quot;&gt;Struktur OOP: UserModel, CategoryModel, ProductModel, OrderModel, ApiService, dan Layar Pemrosesan Pesanan&lt;/font&gt;" style="text;html=1;align=center;verticalAlign=middle;resizable=0;points=[];autosize=1;strokeColor=none;fillColor=none;" vertex="1" parent="1">
      <mxGeometry x="250" y="15" width="960" height="45" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // CLASS 1: PENGGUNA (USER MODEL)
    // ----------------------------------------------------
    `<mxCell id="cls_user" value="&lt;b&gt;UserModel&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#E3F2FD;strokeColor=#1976D2;fontColor=#0D47A1;strokeWidth=1.5;" vertex="1" parent="1">
      <mxGeometry x="40" y="85" width="270" height="250" as="geometry" />
    </mxCell>`,
    `<mxCell id="u_attrs" value="+ id : int&#xa;+ name : String&#xa;+ email : String&#xa;+ role : String ('admin'|'kasir'|'pelanggan')&#xa;+ isAdmin : bool&#xa;+ isKasir : bool&#xa;+ isPelanggan : bool" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_user">
      <mxGeometry y="28" width="270" height="115" as="geometry" />
    </mxCell>`,
    `<mxCell id="u_line" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="cls_user"><mxGeometry y="143" width="270" height="6" as="geometry" /></mxCell>`,
    `<mxCell id="u_methods" value="+ fromJson(Map&lt;String, dynamic&gt;) : UserModel&#xa;+ toJson() : Map&lt;String, dynamic&gt;&#xa;+ getRoleBadgeColor() : Color" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_user">
      <mxGeometry y="149" width="270" height="95" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // CLASS 2: KATEGORI (CATEGORY MODEL)
    // ----------------------------------------------------
    `<mxCell id="cls_cat" value="&lt;b&gt;CategoryModel&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#E8F5E9;strokeColor=#388E3C;fontColor=#1B5E20;strokeWidth=1.5;" vertex="1" parent="1">
      <mxGeometry x="360" y="85" width="270" height="240" as="geometry" />
    </mxCell>`,
    `<mxCell id="c_attrs" value="+ id : int&#xa;+ name : String&#xa;+ description : String?&#xa;+ totalProducts : int&#xa;+ createdAt : String" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_cat">
      <mxGeometry y="28" width="270" height="95" as="geometry" />
    </mxCell>`,
    `<mxCell id="c_line" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="cls_cat"><mxGeometry y="123" width="270" height="6" as="geometry" /></mxCell>`,
    `<mxCell id="c_methods" value="+ fromJson(Map&lt;String, dynamic&gt;) : CategoryModel&#xa;+ toJson() : Map&lt;String, dynamic&gt;" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_cat">
      <mxGeometry y="129" width="270" height="105" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // CLASS 3: PRODUK MENU (PRODUCT MODEL)
    // ----------------------------------------------------
    `<mxCell id="cls_prod" value="&lt;b&gt;ProductModel&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#FFF3E0;strokeColor=#F57C00;fontColor=#BF360C;strokeWidth=2;" vertex="1" parent="1">
      <mxGeometry x="680" y="85" width="310" height="290" as="geometry" />
    </mxCell>`,
    `<mxCell id="p_attrs" value="+ id : int&#xa;+ categoryId : int&#xa;+ categoryName : String&#xa;+ name : String&#xa;+ description : String?&#xa;+ price : double&#xa;&lt;b style=&quot;color: #D84315;&quot;&gt;+ stock : int (Sisa Stok Porsi Hidangan)&lt;/b&gt;&#xa;+ imageUrl : String?&#xa;+ imageFullUrl : String" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_prod">
      <mxGeometry y="28" width="310" height="150" as="geometry" />
    </mxCell>`,
    `<mxCell id="p_line" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="cls_prod"><mxGeometry y="178" width="310" height="6" as="geometry" /></mxCell>`,
    `<mxCell id="p_methods" value="+ fromJson(Map&lt;String, dynamic&gt;) : ProductModel&#xa;+ toJson() : Map&lt;String, dynamic&gt;&#xa;+ formattedPrice : String (Format Rp)&#xa;+ isStockAvailable(qty) : bool" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_prod">
      <mxGeometry y="184" width="310" height="100" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // CLASS 4: PESANAN & ANTREAN DAPUR (ORDER MODEL)
    // ----------------------------------------------------
    `<mxCell id="cls_order" value="&lt;b&gt;OrderModel (Antrean Dapur &amp;amp; Riwayat)&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#EDE7F6;strokeColor=#512DA8;fontColor=#311B92;strokeWidth=2;" vertex="1" parent="1">
      <mxGeometry x="340" y="440" width="350" height="360" as="geometry" />
    </mxCell>`,
    `<mxCell id="o_attrs" value="+ id : int&#xa;+ orderNumber : String (Contoh: DB-239560)&#xa;+ userId : int?&#xa;+ buyerName : String&#xa;+ productId : int&#xa;+ productName : String&#xa;+ quantity : int&#xa;+ pricePerItem : double&#xa;+ totalPrice : double&#xa;+ paymentMethod : String ('Tunai'|'QRIS'|'Transfer'|'Debit')&#xa;+ status : String ('Sedang Dimasak'|'Siap Dihidangkan'|'Selesai')&#xa;+ estimatedMinutes : int (Default: 3 Menit)&#xa;+ createdAt : String&#xa;+ serverRemainingSeconds : int? (Hitung Server)" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_order">
      <mxGeometry y="28" width="350" height="215" as="geometry" />
    </mxCell>`,
    `<mxCell id="o_line" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="cls_order"><mxGeometry y="243" width="350" height="6" as="geometry" /></mxCell>`,
    `<mxCell id="o_methods" value="+ remainingSeconds : int (Hitung Mundur Realtime)&#xa;+ formattedRemainingTime : String ('MM:SS')&#xa;+ isCooking : bool&#xa;+ isCookingTimeFinished : bool&#xa;+ dynamicStatus : String&#xa;+ formattedTotalPrice : String" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_order">
      <mxGeometry y="249" width="350" height="105" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // CLASS 5: API SERVICE (HTTP CLIENT)
    // ----------------------------------------------------
    `<mxCell id="cls_api" value="&lt;b&gt;ApiService (Komunikasi HTTP REST API)&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#ECEFF1;strokeColor=#607D8B;fontColor=#263238;strokeWidth=1.5;" vertex="1" parent="1">
      <mxGeometry x="750" y="440" width="340" height="340" as="geometry" />
    </mxCell>`,
    `<mxCell id="api_attrs" value="- tokenKey : String&#xa;+ baseUrl : String (http://localhost:5000/api)" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_api">
      <mxGeometry y="28" width="340" height="45" as="geometry" />
    </mxCell>`,
    `<mxCell id="api_line" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="cls_api"><mxGeometry y="73" width="340" height="6" as="geometry" /></mxCell>`,
    `<mxCell id="api_methods" value="+ login(email, password) : ApiResponse&#xa;+ register(name, email, pass, role) : ApiResponse&#xa;+ getProducts(categoryId, search) : ApiResponse&#xa;+ buyProduct(id, qty, paymentMethod) : ApiResponse&#xa;&lt;b style=&quot;color: #0D47A1;&quot;&gt;+ getOrders(myOrders) : ApiResponse&amp;lt;List&amp;lt;OrderModel&amp;gt;&amp;gt;&lt;/b&gt;&#xa;&lt;b style=&quot;color: #2E7D32;&quot;&gt;+ updateOrderStatus(orderNo, status) : ApiResponse&lt;/b&gt;&#xa;&lt;b style=&quot;color: #C62828;&quot;&gt;+ deleteOrder(orderNo) : ApiResponse (Auto-Dismiss)&lt;/b&gt;&#xa;+ createProduct(data, photoFile) : ApiResponse&#xa;+ updateProduct(id, data, photoFile) : ApiResponse&#xa;+ deleteProduct(id) : ApiResponse" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="cls_api">
      <mxGeometry y="79" width="340" height="255" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // RELASI ANTAR KELAS
    // ----------------------------------------------------
    // Kategori menaungi Produk (1 to Many)
    `<mxCell id="rel_cat_prod" value="1          1..*&#xa;menaungi" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=open;strokeWidth=2;strokeColor=#388E3C;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;" edge="1" parent="1" source="cls_cat" target="cls_prod">
      <mxGeometry relative="1" as="geometry" />
    </mxCell>`,

    // Pengguna membuat Pesanan (1 to Many)
    `<mxCell id="rel_user_order" value="1&#xa;memesan&#xa;&#xa;0..*" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2;strokeColor=#1976D2;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0;entryY=0.3;entryDx=0;entryDy=0;" edge="1" parent="1" source="cls_user" target="cls_order">
      <mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="175" y="548"/></Array></mxGeometry>
    </mxCell>`,

    // Pesanan memesan Produk (Many to 1) & memotong stok
    `<mxCell id="rel_order_prod" value="memesan &amp;amp;&#xa;potong stok&#xa;(qty)" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=classic;strokeWidth=2.5;strokeColor=#D84315;exitX=0.9;exitY=0;exitDx=0;exitDy=0;entryX=0.5;entryY=1;entryDx=0;entryDy=0;" edge="1" parent="1" source="cls_order" target="cls_prod">
      <mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="655" y="400"/><mxPoint x="835" y="400"/></Array></mxGeometry>
    </mxCell>`,

    // OrderModel diproses lewat ApiService
    `<mxCell id="rel_order_api" value="diproses lewat" style="edgeStyle=orthogonalEdgeStyle;dashed=1;html=1;endArrow=open;strokeWidth=1.5;strokeColor=#607D8B;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;" edge="1" parent="1" source="cls_order" target="cls_api">
      <mxGeometry relative="1" as="geometry" />
    </mxCell>`,

    // ----------------------------------------------------
    // CARD CONTEKAN TEKNIS OOP (SISI KANAN)
    // ----------------------------------------------------
    `<mxCell id="cls_note" value="&lt;b&gt;💡 PENJELASAN ARSITEKTUR KELAS UNTUK PENGUJI:&lt;/b&gt;&lt;br&gt;&lt;br&gt;1. &lt;b&gt;UserModel&lt;/b&gt;: Model akun dengan 3 role (&lt;i&gt;admin, kasir, pelanggan&lt;/i&gt;) dan helper pengecekan hak akses.&lt;br&gt;&lt;br&gt;2. &lt;b&gt;CategoryModel&lt;/b&gt;: Master klasifikasi kuliner (Makanan Utama, Minuman, Cemilan).&lt;br&gt;&lt;br&gt;3. &lt;b&gt;ProductModel&lt;/b&gt;: Menyimpan informasi produk fisik, harga satuan, dan kuantitas sisa stok.&lt;br&gt;&lt;br&gt;4. &lt;b&gt;OrderModel&lt;/b&gt;: Struktur sentral alur dapur. Memiliki getter hitung mundur dinamis (&lt;code&gt;remainingSeconds&lt;/code&gt; &amp;amp; &lt;code&gt;formattedRemainingTime&lt;/code&gt;) yang sinkron dengan waktu pembuatan di database.&lt;br&gt;&lt;br&gt;5. &lt;b&gt;ApiService&lt;/b&gt;: Lapisan komunikasi REST API yang menangani autentikasi, CRUD produk, transaksi pengurangan stok, serta pembaruan status dan penghapusan otomatis (&lt;i&gt;auto-dismiss&lt;/i&gt;) antrean pesanan yang telah selesai dihidangkan." style="shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;darkOpacity=0.05;fillColor=#FFFDE7;strokeColor=#FBC02D;fontColor=#263238;align=left;verticalAlign=top;spacingLeft=14;spacingTop=12;spacingRight=12;" vertex="1" parent="1">
      <mxGeometry x="1130" y="85" width="310" height="715" as="geometry" />
    </mxCell>`
  ];

  return `  <diagram id="diagram_class" name="3. Class Diagram">
    <mxGraphModel dx="1500" dy="1000" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1480" pageHeight="950" background="#FFFFFF" math="0" shadow="0">
      <root>
${cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
}

// ====================================================
// 4. ERD DATABASE DIAGRAM (LENGKAP 4 TABEL: USERS, CATEGORIES, PRODUCTS, ORDERS)
// ====================================================
function getErdDiagram() {
  const cells = [
    `<mxCell id="0" />`,
    `<mxCell id="1" parent="0" />`,

    // Title
    `<mxCell id="erd_title" value="&lt;b&gt;&lt;font style=&quot;font-size: 18px;&quot;&gt;ENTITY RELATIONSHIP DIAGRAM (ERD) - DATABASE SISTEM DAPOER BERKAH&lt;/font&gt;&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 12px; color: #546E7A;&quot;&gt;Skema Basis Data Relasional MySQL pada Aiven Cloud: users, categories, products, dan orders (Antrean Dapur)&lt;/font&gt;" style="text;html=1;align=center;verticalAlign=middle;resizable=0;points=[];autosize=1;strokeColor=none;fillColor=none;" vertex="1" parent="1">
      <mxGeometry x="320" y="15" width="760" height="40" as="geometry" />
    </mxCell>`,

    // Entity 1: users
    `<mxCell id="ent_users" value="&lt;b&gt;users (Tabel Akun Pengguna)&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#E8EAF6;strokeColor=#3F51B5;fontColor=#1A237E;" vertex="1" parent="1">
      <mxGeometry x="40" y="80" width="330" height="235" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_users_1" value="PK | id : INT (AUTO_INCREMENT)" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;spacingLeft=8;overflow=hidden;rotatable=0;fontStyle=1;fontColor=#B71C1C;" vertex="1" parent="ent_users">
      <mxGeometry y="28" width="330" height="26" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_users_div1" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="ent_users">
      <mxGeometry y="54" width="330" height="6" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_users_fields" value="   name : VARCHAR(100) NOT NULL (Nama Lengkap)&#xa;UK | email : VARCHAR(100) NOT NULL UNIQUE&#xa;   password : VARCHAR(255) NOT NULL (Bcrypt Hash)&#xa;&lt;b style=&quot;color: #0D47A1;&quot;&gt;   role : ENUM('admin','kasir','pelanggan') DEFAULT 'pelanggan'&lt;/b&gt;&#xa;   created_at : TIMESTAMP DEFAULT CURRENT_TIMESTAMP&#xa;   updated_at : TIMESTAMP ON UPDATE CURRENT_TIMESTAMP" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="ent_users">
      <mxGeometry y="60" width="330" height="175" as="geometry" />
    </mxCell>`,

    // Entity 2: categories
    `<mxCell id="ent_categories" value="&lt;b&gt;categories (Tabel Kategori Menu)&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#E8F5E9;strokeColor=#388E3C;fontColor=#1B5E20;" vertex="1" parent="1">
      <mxGeometry x="420" y="80" width="310" height="210" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_cat_1" value="PK | id : INT (AUTO_INCREMENT)" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;spacingLeft=8;overflow=hidden;rotatable=0;fontStyle=1;fontColor=#B71C1C;" vertex="1" parent="ent_categories">
      <mxGeometry y="28" width="310" height="26" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_cat_div1" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="ent_categories">
      <mxGeometry y="54" width="310" height="6" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_cat_fields" value="   name : VARCHAR(100) NOT NULL (Nama Kategori)&#xa;   description : TEXT NULL (Deskripsi Kategori)&#xa;   created_at : TIMESTAMP DEFAULT CURRENT_TIMESTAMP&#xa;   updated_at : TIMESTAMP ON UPDATE CURRENT_TIMESTAMP" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;" vertex="1" parent="ent_categories">
      <mxGeometry y="60" width="310" height="150" as="geometry" />
    </mxCell>`,

    // Entity 3: products
    `<mxCell id="ent_products" value="&lt;b&gt;products (Tabel Produk Kuliner)&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#FFF3E0;strokeColor=#F57C00;fontColor=#E65100;" vertex="1" parent="1">
      <mxGeometry x="780" y="80" width="340" height="280" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_prod_1" value="PK | id : INT (AUTO_INCREMENT)" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;spacingLeft=8;overflow=hidden;rotatable=0;fontStyle=1;fontColor=#B71C1C;" vertex="1" parent="ent_products">
      <mxGeometry y="28" width="340" height="26" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_prod_div1" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="ent_products">
      <mxGeometry y="54" width="340" height="6" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_prod_fields" value="FK | category_id : INT NOT NULL (Ref: categories.id)&#xa;   name : VARCHAR(150) NOT NULL (Nama Menu)&#xa;   description : TEXT NULL (Penjelasan Menu)&#xa;   price : DECIMAL(12,2) DEFAULT 0.00 (Harga Jual)&#xa;&lt;b style=&quot;color: #D84315;&quot;&gt;   stock : INT DEFAULT 0 (Stok Porsi Berkurang Otomatis)&lt;/b&gt;&#xa;   image_url : VARCHAR(255) NULL (Nama Berkas Foto)&#xa;   created_at : TIMESTAMP DEFAULT CURRENT_TIMESTAMP&#xa;   updated_at : TIMESTAMP ON UPDATE CURRENT_TIMESTAMP" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="ent_products">
      <mxGeometry y="60" width="340" height="220" as="geometry" />
    </mxCell>`,

    // Entity 4: orders
    `<mxCell id="ent_orders" value="&lt;b&gt;orders (Tabel Antrean Dapur &amp;amp; Riwayat Pesanan)&lt;/b&gt;" style="swimlane;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=0;marginBottom=0;html=1;fillColor=#EDE7F6;strokeColor=#512DA8;fontColor=#311B92;strokeWidth=2;" vertex="1" parent="1">
      <mxGeometry x="380" y="420" width="390" height="340" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_ord_1" value="PK | id : INT (AUTO_INCREMENT)" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;spacingLeft=8;overflow=hidden;rotatable=0;fontStyle=1;fontColor=#B71C1C;" vertex="1" parent="ent_orders">
      <mxGeometry y="28" width="390" height="26" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_ord_div1" value="" style="line;strokeWidth=1;fillColor=none;align=left;verticalAlign=middle;spacingTop=-1;" vertex="1" parent="ent_orders">
      <mxGeometry y="54" width="390" height="6" as="geometry" />
    </mxCell>`,
    `<mxCell id="f_ord_fields" value="   order_number : VARCHAR(50) NOT NULL (Nota Unik DB-XXXXXX)&#xa;FK | user_id : INT NULL (Ref: users.id)&#xa;   buyer_name : VARCHAR(100) NOT NULL (Nama Pelanggan)&#xa;FK | product_id : INT NOT NULL (Ref: products.id)&#xa;   product_name : VARCHAR(150) NOT NULL&#xa;   quantity : INT NOT NULL DEFAULT 1&#xa;   price_per_item : DECIMAL(12,2) NOT NULL&#xa;   total_price : DECIMAL(12,2) NOT NULL&#xa;   payment_method : VARCHAR(50) DEFAULT 'Tunai'&#xa;   status : VARCHAR(50) DEFAULT 'Sedang Dimasak'&#xa;   estimated_minutes : INT NOT NULL DEFAULT 3&#xa;   created_at : TIMESTAMP DEFAULT CURRENT_TIMESTAMP" style="text;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=8;overflow=hidden;rotatable=0;html=1;" vertex="1" parent="ent_orders">
      <mxGeometry y="60" width="390" height="280" as="geometry" />
    </mxCell>`,

    // Relations
    // categories -> products (1 to Many)
    `<mxCell id="rel_cat_prod_erd" value="1          0..*&#xa;menaungi (CASCADE)" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=ERmany;startArrow=ERone;strokeWidth=2;strokeColor=#388E3C;exitX=1;exitY=0.4;exitDx=0;exitDy=0;entryX=0;entryY=0.35;entryDx=0;entryDy=0;" edge="1" parent="1" source="ent_categories" target="ent_products">
      <mxGeometry relative="1" as="geometry" />
    </mxCell>`,

    // users -> orders (1 to Many)
    `<mxCell id="rel_user_ord_erd" value="1          0..*&#xa;membuat transaksi" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=ERmany;startArrow=ERone;strokeWidth=2;strokeColor=#3F51B5;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0;entryY=0.3;entryDx=0;entryDy=0;" edge="1" parent="1" source="ent_users" target="ent_orders">
      <mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="205" y="522"/></Array></mxGeometry>
    </mxCell>`,

    // products -> orders (1 to Many)
    `<mxCell id="rel_prod_ord_erd" value="1          0..*&#xa;dipesan &amp;amp; potong stok" style="edgeStyle=orthogonalEdgeStyle;html=1;endArrow=ERmany;startArrow=ERone;strokeWidth=2;strokeColor=#F57C00;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=1;entryY=0.3;entryDx=0;entryDy=0;" edge="1" parent="1" source="ent_products" target="ent_orders">
      <mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="950" y="522"/></Array></mxGeometry>
    </mxCell>`,

    // Technical note
    `<mxCell id="erd_note" value="&lt;b&gt;💡 PENJELASAN SKEMA BASIS DATA UNTUK PENGUJI:&lt;/b&gt;&lt;br&gt;&lt;br&gt;1. &lt;b&gt;4 Tabel Utama MySQL pada Aiven Cloud:&lt;/b&gt;&lt;br&gt;• &lt;code&gt;users&lt;/code&gt;: Menyimpan akun terenkripsi Bcrypt dengan 3 peranan (Admin, Kasir, Pelanggan).&lt;br&gt;• &lt;code&gt;categories&lt;/code&gt;: Mengelompokkan menu (Makanan Utama, Minuman Segar, Cemilan).&lt;br&gt;• &lt;code&gt;products&lt;/code&gt;: Menyimpan daftar hidangan kuliner, harga, dan jumlah kuantitas stok.&lt;br&gt;• &lt;code&gt;orders&lt;/code&gt;: Antrean dapur aktif yang mencatat nomor nota unik DB-XXXXXX, estimasi menit memasak, dan status pemesanan.&lt;br&gt;&lt;br&gt;2. &lt;b&gt;Logika Pengurangan Stok Otomatis Saat Pembelian:&lt;/b&gt;&lt;br&gt;Ketika pembeli menyelesaikan transaksi, sistem menjalankan instruksi SQL atomic:&lt;br&gt;&lt;code style=&quot;color: #D84315; font-weight: bold;&quot;&gt;UPDATE products SET stock = stock - ? WHERE id = ?&lt;/code&gt;&lt;br&gt;&lt;br&gt;3. &lt;b&gt;Pembersihan Antrean Otomatis (Auto-Dismiss):&lt;/b&gt;&lt;br&gt;Saat makanan selesai disajikan, sistem mengeksekusi &lt;code style=&quot;color: #C62828; font-weight: bold;&quot;&gt;DELETE FROM orders WHERE order_number = ?&lt;/code&gt; sehingga daftar riwayat pesanan aktif hanya menampilkan antrean yang sedang berjalan di dapur." style="shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;darkOpacity=0.05;fillColor=#FFFDE7;strokeColor=#FBC02D;fontColor=#37474F;align=left;verticalAlign=top;spacingLeft=14;spacingTop=12;spacingRight=12;" vertex="1" parent="1">
      <mxGeometry x="840" y="420" width="370" height="340" as="geometry" />
    </mxCell>`
  ];

  return `  <diagram id="diagram_erd" name="4. ERD Database">
    <mxGraphModel dx="1400" dy="950" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1350" pageHeight="850" background="#FFFFFF" math="0" shadow="0">
      <root>
${cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
}

// ====================================================
// BUILD MASTER & INDIVIDUAL DRAWIO FILES
// ====================================================
function main() {
  const masterXml = `<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Mozilla/5.0" version="21.0.0" type="device">
${getUseCaseDiagram()}
${getActivityDiagram()}
${getClassDiagram()}
${getErdDiagram()}
</mxfile>`;

  const outMasterPath = path.join(__dirname, 'DIAGRAM_DAN_ERD_DAPOER_BERKAH.drawio');
  fs.writeFileSync(outMasterPath, masterXml, 'utf8');
  console.log(`[SUCCESS] Master draw.io file updated: ${outMasterPath}`);

  // Folder individual
  const drawioDir = path.join(__dirname, 'drawio');
  if (!fs.existsSync(drawioDir)) {
    fs.mkdirSync(drawioDir);
  }

  // 1. Use case
  const ucXml = `<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Mozilla/5.0" version="21.0.0" type="device">\n${getUseCaseDiagram()}\n</mxfile>`;
  fs.writeFileSync(path.join(drawioDir, '1_Use_Case_Diagram.drawio'), ucXml, 'utf8');

  // 2. Activity
  const actXml = `<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Mozilla/5.0" version="21.0.0" type="device">\n${getActivityDiagram()}\n</mxfile>`;
  fs.writeFileSync(path.join(drawioDir, '2_Activity_Diagram.drawio'), actXml, 'utf8');

  // 3. Class
  const clsXml = `<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Mozilla/5.0" version="21.0.0" type="device">\n${getClassDiagram()}\n</mxfile>`;
  fs.writeFileSync(path.join(drawioDir, '3_Class_Diagram.drawio'), clsXml, 'utf8');

  // 4. ERD
  const erdXml = `<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Mozilla/5.0" version="21.0.0" type="device">\n${getErdDiagram()}\n</mxfile>`;
  fs.writeFileSync(path.join(drawioDir, '4_ERD_Database.drawio'), erdXml, 'utf8');

  console.log(`[SUCCESS] All 4 individual draw.io files updated in ${drawioDir}`);
}

main();
