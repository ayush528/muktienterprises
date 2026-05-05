-- Default admin (change password immediately after first login in production)
INSERT INTO admins (username, email, password_hash)
VALUES ('admin', 'admin@muktienterprises.live', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/5j4R3M6de');

-- Categories
INSERT INTO categories (name, slug, description, sort_order)
VALUES
  ('Pipes & Fittings', 'pipes-fittings', 'Durable PVC, CPVC, and GI pipes with essential fittings for residential and commercial plumbing.', 1),
  ('Valves & Taps', 'valves-taps', 'Reliable taps, mixers, and control valves for water flow management.', 2),
  ('Bathroom Fixtures', 'bathroom-fixtures', 'Functional and stylish sanitaryware and bathroom accessories.', 3),
  ('Tools & Accessories', 'tools-accessories', 'Hand tools, sealants, tapes, and installation accessories for everyday jobs.', 4);

-- Products
INSERT INTO products (name, slug, category_id, description, price, stock, unit, brand, sku, image_url, is_featured, is_active)
VALUES
  ('PVC Pipe 1 Inch', 'pvc-pipe-1-inch', 1, 'High-strength PVC pipe suitable for home water supply and drainage systems.', 180.00, 120, 'piece', 'Astral', 'ME-PF-001', 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80', 1, 1),
  ('CPVC Elbow Connector', 'cpvc-elbow-connector', 1, 'Heat-resistant CPVC elbow fitting designed for secure direction changes in pipelines.', 35.00, 300, 'piece', 'Ashirvad', 'ME-PF-002', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80', 0, 1),
  ('Brass Ball Valve', 'brass-ball-valve', 2, 'Quarter-turn brass ball valve for efficient shut-off control in plumbing networks.', 245.00, 85, 'piece', 'Jaquar', 'ME-VT-001', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80', 1, 1),
  ('Wall Mixer Tap', 'wall-mixer-tap', 2, 'Elegant wall-mounted mixer tap built for smooth operation and modern bathrooms.', 1650.00, 40, 'piece', 'Hindware', 'ME-VT-002', 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80', 1, 1),
  ('Ceramic Wash Basin', 'ceramic-wash-basin', 3, 'Premium ceramic wash basin ideal for compact and contemporary bathroom spaces.', 2250.00, 22, 'piece', 'Cera', 'ME-BF-001', 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80', 0, 1),
  ('Plumber Tool Kit', 'plumber-tool-kit', 4, 'Complete starter toolkit with wrench, cutter, tape, and accessories for installation work.', 3200.00, 15, 'set', 'Taparia', 'ME-TA-001', 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80', 1, 1);

-- Featured products
INSERT INTO featured_products (product_id, sort_order)
VALUES
  (1, 1),
  (3, 2),
  (4, 3),
  (6, 4);

-- Site content
INSERT INTO site_content (key, value, type, label)
VALUES
  ('hero_title', 'Trusted Plumbing & Hardware Solutions for Every Project', 'text', 'Homepage Hero Title'),
  ('hero_subtitle', 'Mukti Enterprises supplies quality plumbing materials, bathroom fittings, and on-call home service support across your city.', 'text', 'Homepage Hero Subtitle'),
  ('hero_cta', 'Request a Callback', 'text', 'Homepage Hero CTA'),
  ('about_text', 'Mukti Enterprises is a dependable plumbing and hardware partner serving homeowners, contractors, and businesses with quality products, honest pricing, and responsive support.', 'text', 'About Section Text'),
  ('whatsapp_number', '919876543210', 'text', 'WhatsApp Number'),
  ('contact_phone', '+91-9876543210', 'text', 'Contact Phone'),
  ('contact_address', '123 Market Road, Indore, Madhya Pradesh, India', 'text', 'Business Address'),
  ('business_hours', 'Mon-Sat: 9:00 AM - 7:00 PM', 'text', 'Business Hours');

-- Testimonials
INSERT INTO testimonials (name, location, rating, message, image_url, is_active, sort_order)
VALUES
  ('Rakesh Sharma', 'Indore', 5, 'Excellent range of plumbing materials and very helpful guidance for picking the right fittings.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', 1, 1),
  ('Priya Verma', 'Ujjain', 5, 'Quick callback service and genuine products. The bathroom fixtures quality exceeded expectations.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80', 1, 2),
  ('Amit Patel', 'Dewas', 4, 'Reliable supplier for our site needs. Good stock availability and fair pricing on bulk purchases.', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', 1, 3);
