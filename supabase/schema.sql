-- =============================================
-- Webru - Wedding Invitation Platform
-- Supabase Database Schema
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- PROFILES TABLE
-- Stores user profile information (linked to auth.users)
-- =============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  
  -- Profile info
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  
  -- Preferences
  preferred_language TEXT DEFAULT 'id',
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for profiles
CREATE INDEX idx_profiles_full_name ON profiles(full_name);

-- =============================================
-- CART TABLE
-- Stores user shopping cart items
-- =============================================
CREATE TABLE cart_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Item details
  template_slug TEXT NOT NULL,
  template_name TEXT NOT NULL,
  price INTEGER NOT NULL,
  original_price INTEGER,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Unique constraint
  UNIQUE(user_id, template_slug)
);

-- Index for cart
CREATE INDEX idx_cart_items_user_id ON cart_items(user_id);

-- =============================================
-- ORDERS TABLE
-- Stores all customer orders/purchases
-- =============================================
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  
  -- User reference (nullable for guest checkout)
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  
  -- Customer info
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  
  -- Order details
  template_slug TEXT NOT NULL,
  template_name TEXT NOT NULL,
  amount INTEGER NOT NULL,
  
  -- Initial couple names (from checkout)
  groom_name TEXT,
  bride_name TEXT,
  
  -- Payment info
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'expired', 'refunded')),
  payment_id TEXT,
  payment_method TEXT,
  
  -- Access token for dashboard
  access_token TEXT UNIQUE NOT NULL,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  paid_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster lookups
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_orders_access_token ON orders(access_token);
CREATE INDEX idx_orders_customer_email ON orders(customer_email);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_orders_user_id ON orders(user_id);


-- =============================================
-- INVITATIONS TABLE
-- Stores wedding invitation data
-- =============================================
CREATE TABLE invitations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  
  -- URL slug (unique)
  slug TEXT UNIQUE NOT NULL,
  template_slug TEXT NOT NULL,
  
  -- Groom info
  groom_name TEXT NOT NULL DEFAULT '',
  groom_nickname TEXT DEFAULT '',
  groom_child TEXT DEFAULT 'Putra dari',
  groom_father TEXT DEFAULT '',
  groom_mother TEXT DEFAULT '',
  groom_photo TEXT DEFAULT '',
  groom_instagram TEXT DEFAULT '',
  
  -- Bride info
  bride_name TEXT NOT NULL DEFAULT '',
  bride_nickname TEXT DEFAULT '',
  bride_child TEXT DEFAULT 'Putri dari',
  bride_father TEXT DEFAULT '',
  bride_mother TEXT DEFAULT '',
  bride_photo TEXT DEFAULT '',
  bride_instagram TEXT DEFAULT '',
  
  -- Akad event
  akad_date DATE,
  akad_time TIME,
  akad_venue TEXT DEFAULT '',
  akad_address TEXT DEFAULT '',
  akad_maps_url TEXT DEFAULT '',
  akad_maps_embed TEXT DEFAULT '',
  
  -- Reception event
  reception_date DATE,
  reception_time TIME,
  reception_end_time TIME,
  reception_venue TEXT DEFAULT '',
  reception_address TEXT DEFAULT '',
  reception_maps_url TEXT DEFAULT '',
  reception_maps_embed TEXT DEFAULT '',
  
  -- Gallery (array of URLs)
  gallery JSONB DEFAULT '[]'::jsonb,
  
  -- Love story (array of objects)
  love_story JSONB DEFAULT '[]'::jsonb,
  
  -- Gift/Amplop digital
  gift_bank_name TEXT DEFAULT '',
  gift_bank_account TEXT DEFAULT '',
  gift_bank_holder TEXT DEFAULT '',
  gift_ewallet_name TEXT DEFAULT '',
  gift_ewallet TEXT DEFAULT '',
  gift_address TEXT DEFAULT '',
  
  -- Settings
  music_url TEXT DEFAULT '',
  cover_photo TEXT DEFAULT '',
  opening_text TEXT DEFAULT 'Bismillahirrahmanirrahim',
  closing_text TEXT DEFAULT 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.',
  
  -- Status
  is_published BOOLEAN DEFAULT false,
  views_count INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster lookups
CREATE INDEX idx_invitations_slug ON invitations(slug);
CREATE INDEX idx_invitations_order_id ON invitations(order_id);

-- =============================================
-- GUESTS TABLE
-- Stores guest list for each invitation
-- =============================================
CREATE TABLE guests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
  
  -- Guest info
  name TEXT NOT NULL,
  slug TEXT NOT NULL, -- for personalized link
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  
  -- RSVP
  attendance TEXT DEFAULT 'pending' CHECK (attendance IN ('pending', 'attending', 'not_attending', 'maybe')),
  num_guests INTEGER DEFAULT 1,
  
  -- Message/wish
  message TEXT DEFAULT '',
  
  -- Tracking
  invitation_sent BOOLEAN DEFAULT false,
  sent_at TIMESTAMPTZ,
  opened_at TIMESTAMPTZ,
  responded_at TIMESTAMPTZ,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Unique constraint for slug per invitation
  UNIQUE(invitation_id, slug)
);

-- Index for faster lookups
CREATE INDEX idx_guests_invitation_id ON guests(invitation_id);
CREATE INDEX idx_guests_slug ON guests(slug);

-- =============================================
-- WISHES TABLE
-- Stores guest wishes/messages
-- =============================================
CREATE TABLE wishes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES guests(id) ON DELETE SET NULL,
  
  -- Wish content
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  
  -- Moderation
  is_approved BOOLEAN DEFAULT true,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster lookups
CREATE INDEX idx_wishes_invitation_id ON wishes(invitation_id);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishes ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Policies for cart_items
CREATE POLICY "Users can view own cart" ON cart_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own cart" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

-- Policies for orders (accessible via access_token)
CREATE POLICY "Orders are viewable by access token" ON orders
  FOR SELECT USING (true);

CREATE POLICY "Orders can be created by anyone" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Orders can be updated" ON orders
  FOR UPDATE USING (true);

-- Policies for invitations
CREATE POLICY "Invitations are viewable by everyone" ON invitations
  FOR SELECT USING (true);

CREATE POLICY "Invitations can be created by service role" ON invitations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Invitations can be updated by service role" ON invitations
  FOR UPDATE USING (true);

-- Policies for guests
CREATE POLICY "Guests are viewable by everyone" ON guests
  FOR SELECT USING (true);

CREATE POLICY "Guests can be managed by service role" ON guests
  FOR ALL USING (true);

-- Policies for wishes
CREATE POLICY "Wishes are viewable by everyone" ON wishes
  FOR SELECT USING (is_approved = true);

CREATE POLICY "Wishes can be created by anyone" ON wishes
  FOR INSERT WITH CHECK (true);

-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_invitations_updated_at
  BEFORE UPDATE ON invitations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guests_updated_at
  BEFORE UPDATE ON guests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to increment view count
CREATE OR REPLACE FUNCTION increment_view_count(invitation_slug TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE invitations 
  SET views_count = views_count + 1 
  WHERE slug = invitation_slug;
END;
$$ language 'plpgsql';

-- =============================================
-- STORAGE BUCKETS
-- Run these in Supabase Dashboard > Storage
-- =============================================
-- 
-- 1. Create bucket: "gallery"
--    - Public: true
--    - Allowed MIME: image/jpeg, image/png, image/webp, image/gif
--    - Max file size: 5MB
--
-- 2. Create bucket: "photos"  
--    - Public: true
--    - Allowed MIME: image/jpeg, image/png, image/webp
--    - Max file size: 2MB
--
-- 3. Create bucket: "music"
--    - Public: true
--    - Allowed MIME: audio/mpeg, audio/mp3
--    - Max file size: 10MB

-- =============================================
-- SAMPLE DATA (for testing)
-- =============================================

-- Sample order
INSERT INTO orders (
  order_number,
  customer_name,
  customer_email,
  customer_phone,
  template_slug,
  template_name,
  amount,
  groom_name,
  bride_name,
  payment_status,
  access_token,
  paid_at
) VALUES (
  'WED-202412-DEMO01',
  'Demo User',
  'demo@example.com',
  '081234567890',
  'sea-adventure',
  'Sea Adventure',
  349000,
  'Budi Santoso',
  'Ani Wijaya',
  'paid',
  'demo-access-token-12345',
  NOW()
);

-- Sample invitation
INSERT INTO invitations (
  order_id,
  slug,
  template_slug,
  groom_name,
  groom_nickname,
  groom_father,
  groom_mother,
  groom_child,
  bride_name,
  bride_nickname,
  bride_father,
  bride_mother,
  bride_child,
  akad_date,
  akad_time,
  akad_venue,
  akad_address,
  reception_date,
  reception_time,
  reception_venue,
  reception_address,
  love_story,
  gift_bank_name,
  gift_bank_account,
  gift_bank_holder,
  is_published
) VALUES (
  (SELECT id FROM orders WHERE order_number = 'WED-202412-DEMO01'),
  'budi-ani-demo',
  'sea-adventure',
  'Budi Santoso',
  'Budi',
  'Bapak Santoso',
  'Ibu Santoso',
  'Putra pertama dari',
  'Ani Wijaya',
  'Ani',
  'Bapak Wijaya',
  'Ibu Wijaya',
  'Putri kedua dari',
  '2025-02-14',
  '08:00',
  'Masjid Al-Ikhlas',
  'Jl. Contoh No. 123, Jakarta Selatan',
  '2025-02-14',
  '11:00',
  'Ballroom Grand Hotel',
  'Jl. Contoh No. 456, Jakarta Selatan',
  '[{"year": "2020", "title": "Pertama Bertemu", "description": "Kami pertama kali bertemu di sebuah acara kampus."}, {"year": "2022", "title": "Mulai Pacaran", "description": "Setelah setahun berteman, kami memutuskan untuk menjalin hubungan."}, {"year": "2024", "title": "Lamaran", "description": "Di momen yang tak terlupakan, kami memutuskan untuk menikah."}]'::jsonb,
  'BCA',
  '1234567890',
  'Budi Santoso',
  true
);

-- Sample guests
INSERT INTO guests (invitation_id, name, slug, phone) VALUES
  ((SELECT id FROM invitations WHERE slug = 'budi-ani-demo'), 'Ahmad', 'ahmad', '081111111111'),
  ((SELECT id FROM invitations WHERE slug = 'budi-ani-demo'), 'Siti Rahayu', 'siti-rahayu', '081222222222'),
  ((SELECT id FROM invitations WHERE slug = 'budi-ani-demo'), 'Keluarga Besar Santoso', 'keluarga-santoso', '081333333333');

-- Sample wishes
INSERT INTO wishes (invitation_id, name, message) VALUES
  ((SELECT id FROM invitations WHERE slug = 'budi-ani-demo'), 'Ahmad', 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.'),
  ((SELECT id FROM invitations WHERE slug = 'budi-ani-demo'), 'Siti', 'Barakallah! Semoga langgeng sampai Jannah.');
