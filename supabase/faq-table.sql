-- Create FAQ table
CREATE TABLE IF NOT EXISTS public.faq (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Disable RLS for simplicity
ALTER TABLE public.faq DISABLE ROW LEVEL SECURITY;

-- Insert default FAQ data
INSERT INTO public.faq (question, answer, display_order) VALUES
  ('Apa syarat domba yang sah untuk qurban?', 'Domba qurban harus sehat, tidak cacat, sudah cukup umur (minimal sudah poel/tumbuh 2 gigi dewasa, sekitar 1-2 tahun), dan memiliki kondisi fisik yang baik tanpa penyakit.', 1),
  ('Kapan waktu terbaik untuk memesan domba qurban?', 'Sebaiknya pesan jauh-jauh hari sebelum Idul Adha, minimal 1-2 bulan sebelumnya. Ini memastikan Anda mendapat pilihan domba terbaik dan menghindari kenaikan harga mendekati hari H.', 2),
  ('Bagaimana cara pemesanan dan pembayaran?', 'Anda bisa memesan melalui WhatsApp dengan mengklik tombol "Pesan via WhatsApp" pada domba pilihan Anda. Pembayaran bisa dilakukan via transfer bank, e-wallet, atau QRIS. Tersedia opsi DP dan cicilan.', 3),
  ('Apakah ada jaminan jika domba sakit atau mati sebelum hari H?', 'Ya, kami memberikan jaminan 100%. Jika domba sakit atau mati sebelum hari penyembelihan, kami akan mengganti dengan domba yang setara atau melakukan refund penuh.', 4),
  ('Apakah melayani pengiriman ke luar kota?', 'Kami melayani pengiriman ke seluruh area Jabodetabek dengan armada khusus. Untuk luar Jabodetabek, silakan hubungi kami untuk konfirmasi ketersediaan layanan pengiriman.', 5),
  ('Apakah menyediakan jasa penyembelihan dan pembagian daging?', 'Ya, kami menyediakan paket lengkap termasuk jasa penyembelihan sesuai syariat, pembagian daging, dan dokumentasi (foto/video). Cocok untuk yang tidak bisa hadir langsung.', 6),
  ('Berapa lama domba bisa diantar sebelum hari H?', 'Domba bisa diantar H-1 atau pada hari H sesuai permintaan Anda. Kami akan koordinasikan jadwal pengiriman yang paling sesuai dengan kebutuhan Anda.', 7),
  ('Apakah bisa melihat domba secara langsung sebelum membeli?', 'Tentu! Anda bisa mengunjungi peternakan kami untuk melihat domba secara langsung. Silakan hubungi kami terlebih dahulu untuk membuat janji kunjungan.', 8);
