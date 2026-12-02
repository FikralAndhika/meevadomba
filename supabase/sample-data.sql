-- Sample Data untuk Meeva Jaya Qurban
-- Run this in Supabase SQL Editor to populate with dummy data

-- Insert Site Settings (if not exists)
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
)
ON CONFLICT DO NOTHING;

-- Insert 6 Sample Sheep (tanpa foto, akan pakai emoji domba)
INSERT INTO sheep (name, breed, weight, age, gender, price, cost_price, status, images, description) VALUES
('Domba Garut Premium A1', 'Garut', 45, 'Sudah Poel (2 tahun)', 'Jantan', 4500000, 3500000, 'Tersedia', ARRAY[]::text[], 'Domba garut berkualitas premium, sehat dan aktif. Sudah memenuhi syarat qurban dengan umur lebih dari 1 tahun (sudah poel). Bulu tebal, postur bagus, tidak ada cacat.'),
('Domba Merino B2', 'Merino', 50, 'Sudah Poel (2.5 tahun)', 'Jantan', 5200000, 4000000, 'Tersedia', ARRAY[]::text[], 'Domba merino dengan bulu tebal dan tubuh besar. Sangat sehat dan tidak memiliki cacat. Cocok untuk qurban keluarga besar.'),
('Domba Texel C3', 'Texel', 55, 'Sudah Poel (3 tahun)', 'Jantan', 6000000, 4500000, 'Tersedia', ARRAY[]::text[], 'Domba texel dengan bobot besar, sangat cocok untuk qurban keluarga besar atau jamaah. Kesehatan prima.'),
('Domba Garut Premium D4', 'Garut', 42, 'Sudah Poel (2 tahun)', 'Jantan', 4200000, 3200000, 'DP', ARRAY[]::text[], 'Domba garut dengan postur bagus dan sehat. Sudah dipesan (DP) untuk qurban tahun ini.'),
('Domba Merino E5', 'Merino', 48, 'Sudah Poel (2 tahun)', 'Jantan', 4800000, 3700000, 'Tersedia', ARRAY[]::text[], 'Domba merino dengan kesehatan prima, cocok untuk qurban individu. Bulu lebat dan warna cerah.'),
('Domba Garut F6', 'Garut', 40, 'Sudah Poel (2 tahun)', 'Jantan', 4000000, 3100000, 'Tersedia', ARRAY[]::text[], 'Domba garut dengan harga terjangkau namun kualitas tetap terjaga. Memenuhi semua syarat qurban.');

-- Insert Sample Testimonials
INSERT INTO testimonials (name, image_url, text, rating, date) VALUES
(
    'Bapak Ahmad Hidayat',
    'https://i.pravatar.cc/150?img=12',
    'Alhamdulillah domba yang saya pesan sesuai dengan foto dan video. Pelayanan sangat memuaskan, pengiriman tepat waktu. Recommended!',
    5,
    '15 Juli 2026'
),
(
    'Ibu Siti Nurhaliza',
    'https://i.pravatar.cc/150?img=5',
    'Sudah 3 tahun berturut-turut pesan di Meeva Jaya Qurban. Domba selalu sehat dan gemuk. Harga juga bersaing. Jazakallah khoir!',
    5,
    '20 Juni 2026'
),
(
    'Bapak Ridwan Kamil',
    'https://i.pravatar.cc/150?img=33',
    'Proses pemesanan mudah, bisa via WhatsApp. Admin responsif dan membantu. Domba sampai dengan selamat. Sangat puas!',
    5,
    '10 Juli 2026'
),
(
    'Ibu Fatimah Azzahra',
    'https://i.pravatar.cc/150?img=9',
    'Kualitas domba sangat baik, sehat dan tidak cacat. Penyembelihan juga dibantu dengan profesional. Terima kasih Meeva Jaya Qurban!',
    5,
    '18 Juli 2026'
),
(
    'Bapak Usman Abdullah',
    'https://i.pravatar.cc/150?img=52',
    'Harga kompetitif, domba berkualitas. Sudah langganan 2 tahun. Tahun depan insyaallah pesan lagi di sini.',
    5,
    '25 Juni 2026'
),
(
    'Ibu Aisyah Rahmawati',
    'https://i.pravatar.cc/150?img=24',
    'Pengiriman cepat ke Tangerang, domba sesuai ekspektasi. Pelayanan ramah dan amanah. Barakallah!',
    5,
    '12 Juli 2026'
);

-- Success message
SELECT 'Sample data inserted successfully! 🎉' as message;
SELECT '6 domba dan 6 testimoni telah ditambahkan.' as info;
