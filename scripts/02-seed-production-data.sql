-- Insert categories
INSERT INTO categories (name, description, image_url) VALUES
('Nigerian Clothing', 'Traditional and modern Nigerian clothing including dresses, tops, and cultural wear', '/images/categories/nigerian-clothing.png'),
('Crocheted Bags & Purses', 'Handmade crocheted bags, purses, and accessories', '/images/categories/crocheted-bags.png'),
('Nigerian Accessories', 'Traditional jewelry, headwraps, and cultural accessories', '/images/categories/accessories.png'),
('Nigerian Confectioneries', 'Traditional Nigerian sweets, snacks, and confectioneries', '/images/categories/confectioneries.png'),
('Knitted Items', 'Hand-knitted scarves, sweaters, and warm clothing', '/images/categories/knitted-items.png'),
('Home Decor', 'Handmade home decoration items and crafts', '/images/categories/home-decor.png')
ON CONFLICT (name) DO NOTHING;

-- Insert admin settings
INSERT INTO admin_settings (key, value, description) VALUES
('site_name', '"KNITTED_GOURMET"', 'Website name'),
('site_description', '"Premium Nigerian handmade products and crafts"', 'Website description'),
('contact_email', '"info@knittedgourmet.com"', 'Contact email'),
('contact_phone', '"+234-800-KNITTED"', 'Contact phone'),
('shipping_fee', '2500', 'Default shipping fee in Naira'),
('free_shipping_threshold', '50000', 'Free shipping threshold in Naira'),
('tax_rate', '7.5', 'VAT rate percentage'),
('currency', '"NGN"', 'Default currency'),
('payment_methods', '["card", "bank_transfer", "ussd", "mobile_money"]', 'Available payment methods')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW();

-- Create sample vendor profiles (these will be created when vendors sign up)
-- The actual vendor data will be inserted when users register as vendors

-- Insert sample products (these would normally be added by vendors)
-- We'll create these after vendors are registered through the application
