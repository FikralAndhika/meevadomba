-- =====================================================
-- SAMPLE DATA UNTUK MEEVA JAYA QURBAN
-- =====================================================
-- Jalankan SQL ini di Supabase SQL Editor
-- Ini akan mengisi database dengan data contoh
-- =====================================================

-- 1. HAPUS DATA LAMA (kalau ada)
DELETE FROM sheep;
DELETE FROM testimonials;
DELETE FROM site_settings;

-- 2. INSERT SITE SETTINGS (Pengaturan Website)
INSERT INTO site_settings (site_name, logo_url, whatsapp_number, email, address, hero_title, hero_subtitle, about_text)
VALUES (
    'Meeva Jaya Qurban',
    '/logo.png',
    '628123456789',
    'info@meevajayaqurban.com',
    'Jl. Peternakan Raya No. 123, Bogor, Jawa Barat 16151',
    'Domba Qurban Berkualitas, Terpercaya & Amanah',
    'Pilih domba qurban terbaik untuk ibadah Anda. Dijamin sehat, sudah poel, dan sesuai syariat.',
    'Meeva Jaya Qurban adalah penyedia domba qurban terpercaya dengan pengalaman lebih dari 10 tahun. Kami menjamin setiap domba yang kami jual memenuhi syarat qurban: sehat, cukup umur, dan tidak cacat. Peternakan kami berlokasi di Bogor dengan fasilitas modern dan pemeliharaan yang baik.'
);

-- 3. INSERT 6 DOMBA CONTOH (dengan emoji, tanpa foto URL)
INSERT INTO sheep (name, breed, weight, age, gender, price, cost_price, status, images, description) VALUES
('Domba Garut Premium A1', 'Garut', 45, 'Sudah Poel (2 tahun)', 'Jantan', 4500000, 3500000, 'Tersedia', ARRAY[]::text[], 'Domba garut berkualitas premium, sehat dan aktif. Sudah memenuhi syarat qurban dengan umur lebih dari 1 tahun (sudah poel). Bulu tebal, postur bagus, tidak ada cacat.'),
('Domba Merino B2', 'Merino', 50, 'Sudah Poel (2.5 tahun)', 'Jantan', 5200000, 4000000, 'Tersedia', ARRAY[]::text[], 'Domba merino dengan bulu tebal dan tubuh besar. Sangat sehat dan tidak memiliki cacat. Cocok untuk qurban keluarga besar.'),
('Domba Texel C3', 'Texel', 55, 'Sudah Poel (3 tahun)', 'Jantan', 6000000, 4500000, 'Tersedia', ARRAY[]::text[], 'Domba texel dengan bobot besar, sangat cocok untuk qurban keluarga besar atau jamaah. Kesehatan prima.'),
('Domba Garut Premium D4', 'Garut', 42, 'Sudah Poel (2 tahun)', 'Jantan', 4200000, 3200000, 'DP', ARRAY[]::text[], 'Domba garut dengan postur bagus dan sehat. Sudah dipesan (DP) untuk qurban tahun ini.'),
('Domba Merino E5', 'Merino', 48, 'Sudah Poel (2 tahun)', 'Jantan', 4800000, 3700000, 'Tersedia', ARRAY[]::text[], 'Domba merino dengan kesehatan prima, cocok untuk qurban individu. Bulu lebat dan warna cerah.'),
('Domba Garut F6', 'Garut', 40, 'Sudah Poel (2 tahun)', 'Jantan', 4000000, 3100000, 'Tersedia', ARRAY[]::text[], 'Domba garut dengan harga terjangkau namun kualitas tetap terjaga. Memenuhi semua syarat qurban.');

-- 4. INSERT 6 TESTIMONI CONTOH
INSERT INTO testimonials (name, image_url, text, rating, date) VALUES
('Bapak Ahmad Hidayat', 'https://i.pravatar.cc/150?img=12', 'Alhamdulillah domba yang saya pesan sesuai dengan foto dan video. Pelayanan sangat memuaskan, pengiriman tepat waktu. Recommended!', 5, '15 Juli 2026'),
('Ibu Siti Nurhaliza', 'https://i.pravatar.cc/150?img=5', 'Sudah 3 tahun berturut-turut pesan di Meeva Jaya Qurban. Domba selalu sehat dan gemuk. Harga juga bersaing. Jazakallah khoir!', 5, '20 Juni 2026'),
('Bapak Ridwan', 'https://i.pravatar.cc/150?img=33', 'Proses pemesanan mudah, bisa via WhatsApp. Admin responsif dan membantu. Domba sampai dengan selamat. Sangat puas!', 5, '10 Juli 2026'),
('Ibu Fatimah', 'https://i.pravatar.cc/150?img=9', 'Kualitas domba sangat baik, sehat dan tidak cacat. Penyembelihan juga dibantu dengan profesional. Terima kasih Meeva Jaya Qurban!', 5, '18 Juli 2026'),
('Bapak Usman', 'https://i.pravatar.cc/150?img=52', 'Harga kompetitif, domba berkualitas. Sudah langganan 2 tahun. Tahun depan insyaallah pesan lagi di sini.', 5, '25 Juni 2026'),
('Ibu Aisyah', 'https://i.pravatar.cc/150?img=24', 'Pengiriman cepat ke Tangerang, domba sesuai ekspektasi. Pelayanan ramah dan amanah. Barakallah!', 5, '12 Juli 2026');

-- 5. INSERT FAQ (8 FAQ Default)
INSERT INTO faq (question, answer, display_order) VALUES
('Apa syarat domba yang sah untuk qurban?', 'Domba qurban harus sehat, tidak cacat, sudah cukup umur (minimal sudah poel/tumbuh 2 gigi dewasa, sekitar 1-2 tahun), dan memiliki kondisi fisik yang baik tanpa penyakit.', 1),
('Kapan waktu terbaik untuk memesan domba qurban?', 'Sebaiknya pesan jauh-jauh hari sebelum Idul Adha, minimal 1-2 bulan sebelumnya. Ini memastikan Anda mendapat pilihan domba terbaik dan menghindari kenaikan harga mendekati hari H.', 2),
('Bagaimana cara pemesanan dan pembayaran?', 'Anda bisa memesan melalui WhatsApp dengan mengklik tombol "Pesan via WhatsApp" pada domba pilihan Anda. Pembayaran bisa dilakukan via transfer bank, e-wallet, atau QRIS. Tersedia opsi DP dan cicilan.', 3),
('Apakah ada jaminan jika domba sakit atau mati sebelum hari H?', 'Ya, kami memberikan jaminan 100%. Jika domba sakit atau mati sebelum hari penyembelihan, kami akan mengganti dengan domba yang setara atau melakukan refund penuh.', 4),
('Apakah melayani pengiriman ke luar kota?', 'Kami melayani pengiriman ke seluruh area Jabodetabek dengan armada khusus. Untuk luar Jabodetabek, silakan hubungi kami untuk konfirmasi ketersediaan layanan pengiriman.', 5),
('Apakah menyediakan jasa penyembelihan dan pembagian daging?', 'Ya, kami menyediakan paket lengkap termasuk jasa penyembelihan sesuai syariat, pembagian daging, dan dokumentasi (foto/video). Cocok untuk yang tidak bisa hadir langsung.', 6),
('Berapa lama domba bisa diantar sebelum hari H?', 'Domba bisa diantar H-1 atau pada hari H sesuai permintaan Anda. Kami akan koordinasikan jadwal pengiriman yang paling sesuai dengan kebutuhan Anda.', 7),
('Apakah bisa melihat domba secara langsung sebelum membeli?', 'Tentu! Anda bisa mengunjungi peternakan kami untuk melihat domba secara langsung. Silakan hubungi kami terlebih dahulu untuk membuat janji kunjungan.', 8);

-- 6. SUCCESS MESSAGE
SELECT 'Sample data berhasil diinsert! 🎉' as message;
SELECT '6 domba, 6 testimoni, dan 8 FAQ telah ditambahkan.' as info;
SELECT 'Silakan refresh website Anda!' as next_step;
