-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: sheep (domba)
CREATE TABLE sheep (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    breed VARCHAR(100) NOT NULL,
    weight DECIMAL(10, 2) NOT NULL,
    age VARCHAR(100) NOT NULL,
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('Jantan', 'Betina')),
    price DECIMAL(15, 2) NOT NULL,
    cost_price DECIMAL(15, 2), -- Harga beli (untuk hitung laba)
    status VARCHAR(50) NOT NULL DEFAULT 'Tersedia' CHECK (status IN ('Tersedia', 'DP', 'Lunas', 'Terjual', 'Sudah Kirim')),
    images TEXT[], -- Array of image URLs
    video_url TEXT,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: customers
CREATE TABLE customers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    address TEXT,
    notes TEXT,
    total_purchases INTEGER DEFAULT 0,
    total_spent DECIMAL(15, 2) DEFAULT 0,
    tags TEXT[], -- ['VIP', 'Repeat', 'Corporate', etc]
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: transactions
CREATE TABLE transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    sheep_id UUID REFERENCES sheep(id) ON DELETE SET NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    
    -- Customer info (denormalized untuk record)
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_address TEXT,
    
    -- Sheep info (denormalized)
    sheep_name VARCHAR(255) NOT NULL,
    sheep_breed VARCHAR(100),
    
    -- Financial
    selling_price DECIMAL(15, 2) NOT NULL,
    cost_price DECIMAL(15, 2), -- Harga modal
    profit DECIMAL(15, 2) GENERATED ALWAYS AS (selling_price - COALESCE(cost_price, 0)) STORED,
    
    -- Payment tracking
    payment_status VARCHAR(50) NOT NULL DEFAULT 'Belum Bayar' CHECK (
        payment_status IN ('Belum Bayar', 'DP', 'Cicilan', 'Lunas')
    ),
    amount_paid DECIMAL(15, 2) DEFAULT 0,
    amount_remaining DECIMAL(15, 2) GENERATED ALWAYS AS (selling_price - COALESCE(amount_paid, 0)) STORED,
    
    -- Delivery
    delivery_status VARCHAR(50) DEFAULT 'Belum Kirim' CHECK (
        delivery_status IN ('Belum Kirim', 'Dijadwalkan', 'Dalam Perjalanan', 'Sudah Kirim')
    ),
    delivery_date DATE,
    delivery_address TEXT,
    
    -- Notes
    notes TEXT,
    
    -- Timestamps
    transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: payments (track cicilan/DP)
CREATE TABLE payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
    amount DECIMAL(15, 2) NOT NULL,
    payment_method VARCHAR(50) CHECK (
        payment_method IN ('Cash', 'Transfer Bank', 'E-Wallet', 'QRIS', 'Lainnya')
    ),
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: site_settings
CREATE TABLE site_settings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    site_name VARCHAR(255) DEFAULT 'Meeva Jaya Qurban',
    logo_url TEXT,
    whatsapp_number VARCHAR(20),
    email VARCHAR(255),
    address TEXT,
    hero_title TEXT,
    hero_subtitle TEXT,
    about_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO site_settings (site_name, whatsapp_number, hero_title, hero_subtitle, about_text)
VALUES (
    'Meeva Jaya Qurban',
    '628123456789',
    'Domba Qurban Berkualitas, Terpercaya & Amanah',
    'Pilih domba qurban terbaik untuk ibadah Anda. Dijamin sehat, sudah poel, dan sesuai syariat.',
    'Meeva Jaya Qurban adalah penyedia domba qurban terpercaya dengan pengalaman lebih dari 10 tahun. Kami menjamin setiap domba yang kami jual memenuhi syarat qurban: sehat, cukup umur, dan tidak cacat.'
);

-- Table: testimonials
CREATE TABLE testimonials (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image_url TEXT,
    text TEXT NOT NULL,
    rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    date VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_sheep_status ON sheep(status);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_customer ON transactions(customer_id);
CREATE INDEX idx_payments_transaction ON payments(transaction_id);
CREATE INDEX idx_customers_phone ON customers(phone);

-- Enable Row Level Security (RLS)
ALTER TABLE sheep ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Public read policies (untuk customer view)
CREATE POLICY "Public can view available sheep" ON sheep
    FOR SELECT USING (status = 'Tersedia');

CREATE POLICY "Public can view testimonials" ON testimonials
    FOR SELECT USING (true);

CREATE POLICY "Public can view site settings" ON site_settings
    FOR SELECT USING (true);

-- Admin policies (authenticated users can do everything)
CREATE POLICY "Authenticated users can do everything on sheep" ON sheep
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can do everything on customers" ON customers
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can do everything on transactions" ON transactions
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can do everything on payments" ON payments
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update site settings" ON site_settings
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage testimonials" ON testimonials
    FOR ALL USING (auth.role() = 'authenticated');

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_sheep_updated_at BEFORE UPDATE ON sheep
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
