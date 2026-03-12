const pool = require('../config/db');

const seed = async () => {
  try {
    // ─── DEFAULT USER ───────────────────────────────────────
    await pool.query(`
      INSERT INTO users (name, email, phone) VALUES
      ('Mayank Kant', 'mayank@example.com', '9999999999')
      ON CONFLICT (email) DO NOTHING;
    `);

    // ─── CATEGORIES ─────────────────────────────────────────
    await pool.query(`
      INSERT INTO categories (name, slug, image_url) VALUES
      ('Mobiles', 'mobiles', 'https://rukminim2.flixcart.com/flap/128/128/image/22fddf3c7da4c4f4.png'),
      ('Laptops', 'laptops', 'https://rukminim2.flixcart.com/flap/128/128/image/69c6589653afdb9a.png'),
      ('TVs', 'tvs', 'https://rukminim2.flixcart.com/flap/128/128/image/60d3b3e3e3e3e3e3.png'),
      ('Fashion', 'fashion', 'https://rukminim2.flixcart.com/flap/128/128/image/f15c02bfeb02d15d.png'),
      ('Appliances', 'appliances', 'https://rukminim2.flixcart.com/flap/128/128/image/d8b08d2e2e2e2e2e.png')
      ON CONFLICT (slug) DO NOTHING;
    `);

    // ─── PRODUCTS ────────────────────────────────────────────
    const products = [
      // Mobiles
      {
        name: 'Samsung Galaxy M35 5G',
        slug: 'samsung-galaxy-m35-5g',
        description: 'Latest Samsung 5G smartphone with 6000mAh battery and Super AMOLED display.',
        price: 18999, original_price: 24999, discount_percent: 24,
        stock: 50, rating: 4.3, review_count: 8923, brand: 'Samsung', category: 'Mobiles',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/y/d/n/-original-imah2fy3hqgmhzhe.jpeg', is_primary: true },
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/p/b/k/-original-imah2fy3nqzgyhzk.jpeg', is_primary: false },
        ],
        specs: [
          { key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '128 GB' },
          { key: 'Battery', value: '6000 mAh' }, { key: 'Display', value: '6.6 inch Super AMOLED' },
          { key: 'Processor', value: 'Exynos 1380' }, { key: 'Camera', value: '50 MP' },
        ]
      },
      {
        name: 'Redmi Note 13 Pro 5G',
        slug: 'redmi-note-13-pro-5g',
        description: '200MP camera smartphone with Snapdragon 7s Gen 2 processor.',
        price: 23999, original_price: 29999, discount_percent: 20,
        stock: 75, rating: 4.4, review_count: 12043, brand: 'Redmi', category: 'Mobiles',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/n/s/l/-original-imah2g3hqqhyhzhe.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '256 GB' },
          { key: 'Battery', value: '5100 mAh' }, { key: 'Display', value: '6.67 inch AMOLED' },
          { key: 'Processor', value: 'Snapdragon 7s Gen 2' }, { key: 'Camera', value: '200 MP' },
        ]
      },
      // Laptops
      {
        name: 'HP Pavilion 15 Laptop',
        slug: 'hp-pavilion-15-laptop',
        description: 'HP Pavilion with Intel Core i5 12th Gen, 16GB RAM and 512GB SSD.',
        price: 52990, original_price: 67990, discount_percent: 22,
        stock: 30, rating: 4.3, review_count: 4521, brand: 'HP', category: 'Laptops',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/computer/j/p/o/-original-imaghgygzjhgfhzh.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'Processor', value: 'Intel Core i5 12th Gen' }, { key: 'RAM', value: '16 GB DDR4' },
          { key: 'Storage', value: '512 GB SSD' }, { key: 'Display', value: '15.6 inch FHD' },
          { key: 'OS', value: 'Windows 11' }, { key: 'Graphics', value: 'Intel Iris Xe' },
        ]
      },
      {
        name: 'Lenovo IdeaPad Slim 3',
        slug: 'lenovo-ideapad-slim-3',
        description: 'Thin and light laptop with AMD Ryzen 5 and long battery life.',
        price: 42990, original_price: 55990, discount_percent: 23,
        stock: 40, rating: 4.2, review_count: 3102, brand: 'Lenovo', category: 'Laptops',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/computer/z/p/l/-original-imaghgygzhgfhzkl.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'Processor', value: 'AMD Ryzen 5 7520U' }, { key: 'RAM', value: '16 GB' },
          { key: 'Storage', value: '512 GB SSD' }, { key: 'Display', value: '15.6 inch FHD' },
          { key: 'OS', value: 'Windows 11' }, { key: 'Battery', value: '45 Whr' },
        ]
      },
      // TVs
      {
        name: 'Sony Bravia 43 inch 4K TV',
        slug: 'sony-bravia-43-4k-tv',
        description: 'Sony 4K Ultra HD Smart LED TV with Google TV and Dolby Atmos.',
        price: 42990, original_price: 59990, discount_percent: 28,
        stock: 20, rating: 4.5, review_count: 2341, brand: 'Sony', category: 'TVs',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/television/e/z/p/-original-imaghgygzjhgfhzz.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'Screen Size', value: '43 inch' }, { key: 'Resolution', value: '4K Ultra HD' },
          { key: 'Display Type', value: 'LED' }, { key: 'OS', value: 'Google TV' },
          { key: 'Audio', value: 'Dolby Atmos 20W' }, { key: 'Refresh Rate', value: '60 Hz' },
        ]
      },
      {
        name: 'Mi 40 inch Full HD Android TV',
        slug: 'mi-40-inch-fhd-android-tv',
        description: 'Xiaomi Full HD Smart TV with Android OS and 24W Dolby audio.',
        price: 22999, original_price: 32999, discount_percent: 30,
        stock: 35, rating: 4.2, review_count: 5621, brand: 'Mi', category: 'TVs',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/television/a/b/c/-original-imaghgyaaabcde.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'Screen Size', value: '40 inch' }, { key: 'Resolution', value: 'Full HD 1080p' },
          { key: 'OS', value: 'Android TV' }, { key: 'Audio', value: '24W Dolby' },
          { key: 'RAM', value: '1.5 GB' }, { key: 'Storage', value: '8 GB' },
        ]
      },
      // Fashion
      {
        name: 'Nike Air Max 270 Sneakers',
        slug: 'nike-air-max-270-sneakers',
        description: 'Iconic Nike Air Max 270 with large Air unit for all-day comfort.',
        price: 7495, original_price: 12995, discount_percent: 42,
        stock: 100, rating: 4.5, review_count: 9812, brand: 'Nike', category: 'Fashion',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/shoe/y/z/a/-original-imaghgygzabc123.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'Material', value: 'Mesh + Synthetic' }, { key: 'Sole', value: 'Rubber' },
          { key: 'Closure', value: 'Lace-Up' }, { key: 'Ideal For', value: 'Men' },
        ]
      },
      // Appliances
      {
        name: 'LG 7 Kg Front Load Washing Machine',
        slug: 'lg-7kg-front-load-washing-machine',
        description: 'LG front load washer with AI DD technology and 5 star rating.',
        price: 34990, original_price: 44990, discount_percent: 22,
        stock: 15, rating: 4.4, review_count: 1823, brand: 'LG', category: 'Appliances',
        images: [
          { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/washing-machine/new/a/b/-original-imaghgygzabclg.jpeg', is_primary: true },
        ],
        specs: [
          { key: 'Capacity', value: '7 kg' }, { key: 'Type', value: 'Front Load' },
          { key: 'Energy Rating', value: '5 Star' }, { key: 'Spin Speed', value: '1400 RPM' },
          { key: 'Wash Programs', value: '14' }, { key: 'Warranty', value: '2 Years' },
        ]
      },
    ];

    for (const p of products) {
      // Get category id
      const catResult = await pool.query(
        'SELECT id FROM categories WHERE name = $1', [p.category]
      );
      const categoryId = catResult.rows[0].id;

      // Insert product
      const productResult = await pool.query(`
        INSERT INTO products 
          (name, slug, description, price, original_price, discount_percent, stock, rating, review_count, brand, category_id)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
        ON CONFLICT (slug) DO NOTHING
        RETURNING id;
      `, [p.name, p.slug, p.description, p.price, p.original_price, p.discount_percent, p.stock, p.rating, p.review_count, p.brand, categoryId]);

      if (productResult.rows.length === 0) continue; // already exists
      const productId = productResult.rows[0].id;

      // Insert images
      for (const img of p.images) {
        await pool.query(
          'INSERT INTO product_images (product_id, url, is_primary) VALUES ($1,$2,$3)',
          [productId, img.url, img.is_primary]
        );
      }

      // Insert specs
      for (const spec of p.specs) {
        await pool.query(
          'INSERT INTO product_specs (product_id, key, value) VALUES ($1,$2,$3)',
          [productId, spec.key, spec.value]
        );
      }

      // Create cart for default user
      await pool.query(`
        INSERT INTO carts (user_id) VALUES (1)
        ON CONFLICT (user_id) DO NOTHING;
      `);

      console.log(`✅ Seeded: ${p.name}`);
    }

    console.log('\n🎉 Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
