// seed/seedProducts.js - Inserts 8 dummy products into MongoDB
require('dotenv').config({ path: '../backend/.env' });
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI;

// ─── Dummy Products ───────────────────────────────────────────────────────────
const products = [
  {
    title: 'Apple iPhone 15 Pro',
    description:
      'The latest iPhone with A17 Pro chip, titanium design, and a 48MP camera system. Features ProMotion display and Action Button.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop',
    category: 'Smartphones',
  },
  {
    title: 'Nike Air Max 270',
    description:
      "Men's lifestyle shoe featuring Nike's largest heel Air unit for all-day comfort. Lightweight and breathable mesh upper.",
    price: 150,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Footwear',
  },
  {
    title: 'Dell XPS 15 Laptop',
    description:
      'Powerful 15.6" laptop with Intel Core i7, 16GB RAM, 512GB SSD, and NVIDIA RTX 4060. Perfect for professionals and creators.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop',
    category: 'Laptops',
  },
  {
    title: 'Sony WH-1000XM5 Headphones',
    description:
      'Industry-leading noise cancelling headphones with 30-hour battery life, multipoint connection, and crystal clear hands-free calling.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Audio',
  },
  {
    title: 'Samsung Galaxy Watch 6',
    description:
      'Advanced health monitoring smartwatch with ECG, sleep tracking, and 40-hour battery. Available in 40mm and 44mm sizes.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'Wearables',
  },
  {
    title: 'iPad Pro 12.9" M2',
    description:
      'The ultimate iPad experience with the M2 chip, Liquid Retina XDR display, and 5G connectivity. Compatible with Apple Pencil 2.',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop',
    category: 'Tablets',
  },
  {
    title: 'Nikon Z6 III Camera',
    description:
      'Full-frame mirrorless camera with 24.5MP sensor, 6K video recording, and advanced autofocus system. Great for professionals.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
    category: 'Cameras',
  },
  {
    title: 'Bose SoundLink Max Speaker',
    description:
      "Portable Bluetooth speaker with immersive 360° sound, 20-hour battery life, and water-resistant design. Perfect for outdoors.",
    price: 399,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    category: 'Audio',
  },
];

// ─── Seed Function ────────────────────────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Load Product model (define inline to avoid path issues when running standalone)
    const productSchema = new mongoose.Schema(
      {
        title: String,
        description: String,
        price: Number,
        image: String,
        category: { type: String, default: 'General' },
      },
      { timestamps: true }
    );

    // Use existing model if already registered
    const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert dummy products
    const inserted = await Product.insertMany(products);
    console.log(`✅ Inserted ${inserted.length} products:`);
    inserted.forEach((p) => console.log(`   - ${p.title} ($${p.price})`));

    await mongoose.disconnect();
    console.log('\n🎉 Seeding complete! Run the backend server and start using TrustCart.');
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
}

seed();
