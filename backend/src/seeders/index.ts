import 'reflect-metadata';
import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import { Category } from '../entities/Category';
import { Product } from '../entities/Product';
import { Review } from '../entities/Review';
import { Order, OrderStatus } from '../entities/Order';
import { OrderItem } from '../entities/OrderItem';
import { Payment, PaymentStatus, PaymentMethod } from '../entities/Payment';
import * as bcrypt from 'bcryptjs';

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Initialize database connection
    await AppDataSource.initialize();
    console.log('Database connected successfully');

    // Clear existing data
    await clearDatabase();

    // Seed data
    await seedUsers();
    await seedCategories();
    await seedProducts();
    await seedReviews();
    await seedOrders();
    await seedPayments();

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

async function clearDatabase() {
  console.log('Clearing existing data...');
  
  const entities = [Payment, OrderItem, Order, Review, Product, Category, User];
  
  for (const entity of entities) {
    const repository = AppDataSource.getRepository(entity);
    await repository.clear();
  }
}

async function seedUsers() {
  console.log('Seeding users...');
  
  const userRepository = AppDataSource.getRepository(User);
  
  const users = [
    {
      email: 'admin@onlineshop.com',
      firstName: 'Admin',
      lastName: 'User',
      password: await bcrypt.hash('admin123', 12),
      role: 'admin',
      phone: '+1234567890',
      address: '123 Admin Street',
      city: 'Admin City',
      country: 'USA',
      postalCode: '12345',
    },
    {
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      password: await bcrypt.hash('password123', 12),
      role: 'customer',
      phone: '+1234567891',
      address: '456 Customer Street',
      city: 'Customer City',
      country: 'USA',
      postalCode: '54321',
    },
    {
      email: 'jane.smith@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      password: await bcrypt.hash('password123', 12),
      role: 'customer',
      phone: '+1234567892',
      address: '789 User Avenue',
      city: 'User City',
      country: 'USA',
      postalCode: '98765',
    },
  ];

  for (const userData of users) {
    const user = userRepository.create(userData);
    await userRepository.save(user);
  }

  console.log('Users seeded successfully');
}

async function seedCategories() {
  console.log('Seeding categories...');
  
  const categoryRepository = AppDataSource.getRepository(Category);
  
  // Create main categories
  const electronics = categoryRepository.create({
    name: 'Electronics',
    description: 'Electronic devices and gadgets',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
    isActive: true,
  });
  await categoryRepository.save(electronics);

  const clothing = categoryRepository.create({
    name: 'Clothing',
    description: 'Fashion and apparel',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500',
    isActive: true,
  });
  await categoryRepository.save(clothing);

  const home = categoryRepository.create({
    name: 'Home & Garden',
    description: 'Home improvement and garden supplies',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    isActive: true,
  });
  await categoryRepository.save(home);

  // Create subcategories
  const smartphones = categoryRepository.create({
    name: 'Smartphones',
    description: 'Mobile phones and accessories',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    isActive: true,
    parent: electronics,
  });
  await categoryRepository.save(smartphones);

  const laptops = categoryRepository.create({
    name: 'Laptops',
    description: 'Portable computers and accessories',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    isActive: true,
    parent: electronics,
  });
  await categoryRepository.save(laptops);

  const mensClothing = categoryRepository.create({
    name: "Men's Clothing",
    description: 'Clothing for men',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
    isActive: true,
    parent: clothing,
  });
  await categoryRepository.save(mensClothing);

  const womensClothing = categoryRepository.create({
    name: "Women's Clothing",
    description: 'Clothing for women',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500',
    isActive: true,
    parent: clothing,
  });
  await categoryRepository.save(womensClothing);

  console.log('Categories seeded successfully');
}

async function seedProducts() {
  console.log('Seeding products...');
  
  const productRepository = AppDataSource.getRepository(Product);
  const categoryRepository = AppDataSource.getRepository(Category);
  
  // Get categories
  const smartphones = await categoryRepository.findOne({ where: { name: 'Smartphones' } });
  const laptops = await categoryRepository.findOne({ where: { name: 'Laptops' } });
  const mensClothing = await categoryRepository.findOne({ where: { name: "Men's Clothing" } });
  const womensClothing = await categoryRepository.findOne({ where: { name: "Women's Clothing" } });

  const products = [
    {
      name: 'iPhone 15 Pro',
      description: 'Latest iPhone with advanced camera system and A17 Pro chip',
      price: 999.99,
      originalPrice: 1099.99,
      stock: 50,
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
      ],
      specifications: {
        'Display': '6.1-inch Super Retina XDR',
        'Processor': 'A17 Pro chip',
        'Storage': '128GB',
        'Camera': '48MP Main camera',
        'Battery': 'Up to 23 hours video playback'
      },
      sku: 'IPH15P-128',
      brand: 'Apple',
      weight: '187g',
      dimensions: '146.6 x 70.6 x 8.25 mm',
      categoryId: smartphones?.id,
    },
    {
      name: 'Samsung Galaxy S24',
      description: 'Premium Android smartphone with AI-powered features',
      price: 899.99,
      originalPrice: 999.99,
      stock: 30,
      images: [
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'
      ],
      specifications: {
        'Display': '6.2-inch Dynamic AMOLED 2X',
        'Processor': 'Snapdragon 8 Gen 3',
        'Storage': '256GB',
        'Camera': '50MP Main camera',
        'Battery': '4000mAh'
      },
      sku: 'SGS24-256',
      brand: 'Samsung',
      weight: '167g',
      dimensions: '147 x 70.6 x 7.6 mm',
      categoryId: smartphones?.id,
    },
    {
      name: 'MacBook Pro 14"',
      description: 'Powerful laptop for professionals with M3 chip',
      price: 1999.99,
      originalPrice: 2199.99,
      stock: 20,
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'
      ],
      specifications: {
        'Display': '14.2-inch Liquid Retina XDR',
        'Processor': 'Apple M3 chip',
        'Memory': '16GB unified memory',
        'Storage': '512GB SSD',
        'Graphics': '10-core GPU'
      },
      sku: 'MBP14-M3',
      brand: 'Apple',
      weight: '1.6kg',
      dimensions: '312.6 x 221.2 x 15.5 mm',
      categoryId: laptops?.id,
    },
    {
      name: 'Dell XPS 13',
      description: 'Ultrabook with stunning display and long battery life',
      price: 1299.99,
      originalPrice: 1399.99,
      stock: 25,
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'
      ],
      specifications: {
        'Display': '13.4-inch FHD+ InfinityEdge',
        'Processor': 'Intel Core i7-1360P',
        'Memory': '16GB LPDDR5',
        'Storage': '512GB SSD',
        'Graphics': 'Intel Iris Xe'
      },
      sku: 'DXPS13-I7',
      brand: 'Dell',
      weight: '1.27kg',
      dimensions: '295.7 x 199.04 x 14.8 mm',
      categoryId: laptops?.id,
    },
    {
      name: 'Classic White T-Shirt',
      description: 'Comfortable cotton t-shirt for everyday wear',
      price: 29.99,
      originalPrice: 39.99,
      stock: 100,
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500'
      ],
      specifications: {
        'Material': '100% Cotton',
        'Fit': 'Regular',
        'Care': 'Machine washable',
        'Sizes': 'S, M, L, XL, XXL'
      },
      sku: 'TSHIRT-WHITE',
      brand: 'BasicWear',
      weight: '200g',
      dimensions: 'One size',
      categoryId: mensClothing?.id,
    },
    {
      name: 'Summer Dress',
      description: 'Light and airy dress perfect for summer',
      price: 59.99,
      originalPrice: 79.99,
      stock: 75,
      images: [
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500',
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500'
      ],
      specifications: {
        'Material': 'Polyester blend',
        'Fit': 'A-line',
        'Care': 'Machine washable',
        'Sizes': 'XS, S, M, L, XL'
      },
      sku: 'DRESS-SUMMER',
      brand: 'FashionForward',
      weight: '300g',
      dimensions: 'One size',
      categoryId: womensClothing?.id,
    },
  ];

  for (const productData of products) {
    const product = productRepository.create(productData);
    await productRepository.save(product);
  }

  console.log('Products seeded successfully');
}

async function seedReviews() {
  console.log('Seeding reviews...');
  
  const reviewRepository = AppDataSource.getRepository(Review);
  const userRepository = AppDataSource.getRepository(User);
  const productRepository = AppDataSource.getRepository(Product);
  
  // Get users and products
  const users = await userRepository.find();
  const products = await productRepository.find();

  const reviews = [
    {
      rating: 5,
      comment: 'Excellent phone! The camera quality is amazing and the battery life is great.',
      productId: products[0]?.id,
      userId: users[1]?.id,
      isVerified: true,
      isApproved: true,
    },
    {
      rating: 4,
      comment: 'Good phone overall, but the price is a bit high.',
      productId: products[0]?.id,
      userId: users[2]?.id,
      isVerified: true,
      isApproved: true,
    },
    {
      rating: 5,
      comment: 'Love this laptop! Perfect for work and gaming.',
      productId: products[2]?.id,
      userId: users[1]?.id,
      isVerified: true,
      isApproved: true,
    },
    {
      rating: 4,
      comment: 'Great laptop, very fast and lightweight.',
      productId: products[3]?.id,
      userId: users[2]?.id,
      isVerified: true,
      isApproved: true,
    },
    {
      rating: 5,
      comment: 'Very comfortable t-shirt, great quality.',
      productId: products[4]?.id,
      userId: users[1]?.id,
      isVerified: true,
      isApproved: true,
    },
    {
      rating: 4,
      comment: 'Nice dress, fits well and looks good.',
      productId: products[5]?.id,
      userId: users[2]?.id,
      isVerified: true,
      isApproved: true,
    },
  ];

  for (const reviewData of reviews) {
    if (reviewData.productId && reviewData.userId) {
      const review = reviewRepository.create(reviewData);
      await reviewRepository.save(review);
    }
  }

  // Update product ratings
  for (const product of products) {
    const productReviews = await reviewRepository.find({
      where: { productId: product.id, isApproved: true },
    });

    if (productReviews.length > 0) {
      const totalRating = productReviews.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = totalRating / productReviews.length;

      product.averageRating = Math.round(averageRating * 10) / 10;
      product.reviewCount = productReviews.length;
      await productRepository.save(product);
    }
  }

  console.log('Reviews seeded successfully');
}

async function seedOrders() {
  console.log('Seeding orders...');
  
  const orderRepository = AppDataSource.getRepository(Order);
  const orderItemRepository = AppDataSource.getRepository(OrderItem);
  const userRepository = AppDataSource.getRepository(User);
  const productRepository = AppDataSource.getRepository(Product);
  
  // Get users and products
  const users = await userRepository.find();
  const products = await productRepository.find();

  // Create orders
  const orders = [
    {
      orderNumber: 'ORD-001',
      totalAmount: 1029.98,
      shippingCost: 9.99,
      taxAmount: 82.40,
      discountAmount: 100.00,
      status: OrderStatus.CONFIRMED,
      shippingAddress: '456 Customer Street, Customer City, USA 54321',
      billingAddress: '456 Customer Street, Customer City, USA 54321',
      userId: users[1]?.id,
      orderItems: [
        { productId: products[0]?.id, quantity: 1, price: products[0]?.price },
        { productId: products[4]?.id, quantity: 2, price: products[4]?.price },
      ],
    },
    {
      orderNumber: 'ORD-002',
      totalAmount: 59.99,
      shippingCost: 5.99,
      taxAmount: 4.80,
      discountAmount: 0,
      status: OrderStatus.SHIPPED,
      shippingAddress: '789 User Avenue, User City, USA 98765',
      billingAddress: '789 User Avenue, User City, USA 98765',
      trackingNumber: 'TRK123456789',
      userId: users[2]?.id,
      orderItems: [
        { productId: products[5]?.id, quantity: 1, price: products[5]?.price },
      ],
    },
  ];

  for (const orderData of orders) {
    if (orderData.userId) {
      const order = orderRepository.create({
        orderNumber: orderData.orderNumber,
        totalAmount: orderData.totalAmount,
        shippingCost: orderData.shippingCost,
        taxAmount: orderData.taxAmount,
        discountAmount: orderData.discountAmount,
        status: orderData.status,
        shippingAddress: orderData.shippingAddress,
        billingAddress: orderData.billingAddress,
        trackingNumber: orderData.trackingNumber,
        userId: orderData.userId,
      });

      const savedOrder = await orderRepository.save(order);

      // Create order items
      for (const item of orderData.orderItems) {
        if (item.productId) {
          const orderItem = orderItemRepository.create({
            orderId: savedOrder.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            totalPrice: item.price * item.quantity,
          });
          await orderItemRepository.save(orderItem);
        }
      }
    }
  }

  console.log('Orders seeded successfully');
}

async function seedPayments() {
  console.log('Seeding payments...');
  
  const paymentRepository = AppDataSource.getRepository(Payment);
  const orderRepository = AppDataSource.getRepository(Order);
  
  // Get orders
  const orders = await orderRepository.find();

  const payments = [
    {
      transactionId: 'TXN-001',
      amount: orders[0]?.totalAmount,
      method: PaymentMethod.CREDIT_CARD,
      status: PaymentStatus.COMPLETED,
      gatewayResponse: 'Payment successful',
      gatewayTransactionId: 'GTW-001',
      orderId: orders[0]?.id,
    },
    {
      transactionId: 'TXN-002',
      amount: orders[1]?.totalAmount,
      method: PaymentMethod.PAYPAL,
      status: PaymentStatus.COMPLETED,
      gatewayResponse: 'Payment successful',
      gatewayTransactionId: 'GTW-002',
      orderId: orders[1]?.id,
    },
  ];

  for (const paymentData of payments) {
    if (paymentData.orderId) {
      const payment = paymentRepository.create(paymentData);
      await paymentRepository.save(payment);
    }
  }

  console.log('Payments seeded successfully');
}

// Run the seeder
seedDatabase();
