CREATE TYPE order_status AS ENUM (
  'PLACED', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'
);

CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) UNIQUE NOT NULL,
  phone      VARCHAR(15),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE categories (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100) UNIQUE NOT NULL,
  slug      VARCHAR(100) UNIQUE NOT NULL,
  image_url TEXT
);

CREATE TABLE products (
  id               SERIAL PRIMARY KEY,
  name             VARCHAR(255) NOT NULL,
  slug             VARCHAR(255) UNIQUE NOT NULL,
  description      TEXT,
  price            NUMERIC(10,2) NOT NULL,
  original_price   NUMERIC(10,2),
  discount_percent INT,
  stock            INT DEFAULT 0,
  rating           NUMERIC(2,1),
  review_count     INT DEFAULT 0,
  brand            VARCHAR(100),
  category_id      INT REFERENCES categories(id) ON DELETE SET NULL,
  created_at       TIMESTAMP DEFAULT NOW()
);

CREATE TABLE product_images (
  id         SERIAL PRIMARY KEY,
  product_id INT REFERENCES products(id) ON DELETE CASCADE,
  url        TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE
);

CREATE TABLE product_specs (
  id         SERIAL PRIMARY KEY,
  product_id INT REFERENCES products(id) ON DELETE CASCADE,
  key        VARCHAR(100) NOT NULL,
  value      VARCHAR(255) NOT NULL
);

CREATE TABLE carts (
  id         SERIAL PRIMARY KEY,
  user_id    INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE cart_items (
  id         SERIAL PRIMARY KEY,
  cart_id    INT REFERENCES carts(id) ON DELETE CASCADE,
  product_id INT REFERENCES products(id) ON DELETE CASCADE,
  quantity   INT DEFAULT 1,
  UNIQUE(cart_id, product_id)
);

CREATE TABLE addresses (
  id         SERIAL PRIMARY KEY,
  user_id    INT REFERENCES users(id) ON DELETE CASCADE,
  full_name  VARCHAR(100) NOT NULL,
  phone      VARCHAR(15) NOT NULL,
  line1      TEXT NOT NULL,
  line2      TEXT,
  city       VARCHAR(100) NOT NULL,
  state      VARCHAR(100) NOT NULL,
  pincode    VARCHAR(10) NOT NULL,
  is_default BOOLEAN DEFAULT FALSE
);

CREATE TABLE orders (
  id           SERIAL PRIMARY KEY,
  user_id      INT REFERENCES users(id),
  address_id   INT REFERENCES addresses(id),
  status       order_status DEFAULT 'PLACED',
  total_amount NUMERIC(10,2) NOT NULL,
  created_at   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INT REFERENCES orders(id) ON DELETE CASCADE,
  product_id INT REFERENCES products(id),
  quantity   INT NOT NULL,
  price      NUMERIC(10,2) NOT NULL
);

CREATE TABLE wishlist (
  id         SERIAL PRIMARY KEY,
  user_id    INT REFERENCES users(id) ON DELETE CASCADE,
  product_id INT REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE(user_id, product_id)
);
