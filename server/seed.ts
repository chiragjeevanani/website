import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './models/User';
import { Product } from './models/Product';
import { connectDB } from './db';

async function seed() {
  try {
    await connectDB();

    console.log('🌱 Seeding database...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create admin user
    const adminPassword = await bcrypt.hash('password123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      isAdmin: true,
    });
    console.log('✅ Created admin user: admin@example.com / password123');

    // Create regular user
    const userPassword = await bcrypt.hash('password123', 10);
    await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: userPassword,
      isAdmin: false,
    });
    console.log('✅ Created regular user: user@example.com / password123');

    // Create sample products
    const products = [
      {
        title: 'Wireless Bluetooth Headphones',
        description: 'Premium noise-canceling wireless headphones with 30-hour battery life. Crystal clear sound quality with deep bass and comfortable over-ear design.',
        price: 129.99,
        category: 'Electronics',
        stock: 50,
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Smart Fitness Watch',
        description: 'Track your health and fitness goals with this advanced smartwatch. Features heart rate monitoring, GPS, and 7-day battery life.',
        price: 199.99,
        category: 'Electronics',
        stock: 30,
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Organic Cotton T-Shirt',
        description: 'Comfortable and eco-friendly organic cotton t-shirt. Available in multiple colors. Perfect for everyday wear.',
        price: 29.99,
        category: 'Clothing',
        stock: 100,
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Classic Denim Jeans',
        description: 'Premium quality denim jeans with a classic fit. Durable and comfortable for all-day wear.',
        price: 79.99,
        category: 'Clothing',
        stock: 75,
        images: [
          'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Modern Table Lamp',
        description: 'Elegant minimalist table lamp with adjustable brightness. Perfect for your desk or bedside table.',
        price: 49.99,
        category: 'Home & Garden',
        stock: 40,
        images: [
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Indoor Plant Set',
        description: 'Set of 3 beautiful low-maintenance indoor plants. Includes decorative pots. Perfect for home or office.',
        price: 59.99,
        category: 'Home & Garden',
        stock: 25,
        images: [
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Professional Yoga Mat',
        description: 'Extra thick non-slip yoga mat with carrying strap. Eco-friendly materials. Perfect for all types of yoga and exercises.',
        price: 39.99,
        category: 'Sports',
        stock: 60,
        images: [
          'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1592432678016-e910b452ab6a?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Basketball - Official Size',
        description: 'Official size basketball with superior grip and bounce. Suitable for indoor and outdoor play.',
        price: 34.99,
        category: 'Sports',
        stock: 45,
        images: [
          'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Programming Masterclass Book',
        description: 'Comprehensive guide to modern programming. Covers best practices, design patterns, and real-world projects.',
        price: 44.99,
        category: 'Books',
        stock: 35,
        images: [
          'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=800&fit=crop',
        ],
      },
      {
        title: 'Educational Building Blocks',
        description: 'Colorful building blocks set for kids. Encourages creativity and problem-solving skills. Safe and non-toxic materials.',
        price: 24.99,
        category: 'Toys',
        stock: 80,
        images: [
          'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&h=800&fit=crop',
        ],
      },
    ];

    await Product.insertMany(products);
    console.log(`✅ Created ${products.length} sample products`);

    console.log('\n🎉 Seeding completed successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin: admin@example.com / password123');
    console.log('   User: user@example.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
