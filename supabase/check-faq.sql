-- Check apakah data FAQ sudah masuk
SELECT * FROM public.faq ORDER BY display_order;

-- Check jumlah FAQ
SELECT COUNT(*) as total_faq FROM public.faq;
