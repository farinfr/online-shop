# Online Shop Backend

A robust Node.js backend API for an e-commerce platform built with Express, TypeORM, and PostgreSQL.

## 🚀 Features

- **RESTful API** with comprehensive endpoints
- **JWT Authentication** with role-based access control
- **TypeORM** for database operations with PostgreSQL
- **Swagger Documentation** for API testing and documentation
- **Input Validation** with express-validator
- **Password Hashing** with bcryptjs
- **Database Seeding** with sample data
- **Error Handling** with custom middleware
- **Rate Limiting** for API protection

## 🛠 Tech Stack

- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **TypeORM** for database operations
- **PostgreSQL** as the database
- **JWT** for authentication
- **Swagger** for API documentation
- **bcryptjs** for password hashing
- **express-validator** for input validation

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # Database configuration
│   ├── entities/
│   │   ├── User.ts              # User entity
│   │   ├── Category.ts          # Category entity
│   │   ├── Product.ts           # Product entity
│   │   ├── Order.ts             # Order entity
│   │   ├── OrderItem.ts         # Order item entity
│   │   ├── Payment.ts           # Payment entity
│   │   └── Review.ts            # Review entity
│   ├── controllers/
│   │   ├── authController.ts    # Authentication controller
│   │   ├── productController.ts # Product controller
│   │   ├── categoryController.ts# Category controller
│   │   ├── orderController.ts   # Order controller
│   │   ├── paymentController.ts # Payment controller
│   │   ├── reviewController.ts  # Review controller
│   │   └── userController.ts    # User controller
│   ├── routes/
│   │   ├── auth.ts              # Authentication routes
│   │   ├── product.ts           # Product routes
│   │   ├── category.ts          # Category routes
│   │   ├── order.ts             # Order routes
│   │   ├── payment.ts           # Payment routes
│   │   ├── review.ts            # Review routes
│   │   └── user.ts              # User routes
│   ├── middleware/
│   │   ├── auth.ts              # Authentication middleware
│   │   ├── errorHandler.ts      # Error handling middleware
│   │   └── notFound.ts          # 404 handler
│   ├── seeders/
│   │   └── index.ts             # Database seeder
│   ├── utils/                   # Utility functions
│   └── index.ts                 # Application entry point
├── package.json
├── tsconfig.json
└── env.example
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   DB_NAME=online_shop
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=7d
   PORT=3000
   NODE_ENV=development
   ```

3. **Database Setup**
   Create a PostgreSQL database named `online_shop`

4. **Run database migrations**
   ```bash
   npm run migration:run
   ```

5. **Seed the database**
   ```bash
   npm run seed
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`
API documentation will be available at `http://localhost:3000/api-docs`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Product Endpoints
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search` - Search products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/category/:id` - Get products by category
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Category Endpoints
- `GET /api/categories` - Get all categories
- `GET /api/categories/tree` - Get category tree
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category (admin)
- `PUT /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

### Order Endpoints
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/:id/items` - Get order items
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status (admin)

### Payment Endpoints
- `GET /api/payments` - Get all payments (admin)
- `GET /api/payments/my-payments` - Get user payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create payment
- `PATCH /api/payments/:id/status` - Update payment status (admin)

### Review Endpoints
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/product/:id` - Get product reviews
- `GET /api/reviews/my-reviews` - Get user reviews
- `GET /api/reviews/:id` - Get review by ID
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

## 🗄 Database Schema

### Entities

#### User
- `id`, `email`, `firstName`, `lastName`, `password`
- `role`, `isActive`, `phone`, `address`, `city`, `country`, `postalCode`
- `createdAt`, `updatedAt`

#### Category
- `id`, `name`, `description`, `image`, `isActive`
- `parent`, `children` (hierarchical structure)
- `createdAt`, `updatedAt`

#### Product
- `id`, `name`, `description`, `price`, `originalPrice`
- `stock`, `sold`, `images`, `specifications`
- `isActive`, `averageRating`, `reviewCount`
- `sku`, `brand`, `weight`, `dimensions`
- `categoryId`, `createdAt`, `updatedAt`

#### Order
- `id`, `orderNumber`, `totalAmount`, `shippingCost`
- `taxAmount`, `discountAmount`, `status`
- `notes`, `shippingAddress`, `billingAddress`
- `trackingNumber`, `estimatedDelivery`
- `userId`, `createdAt`, `updatedAt`

#### OrderItem
- `id`, `quantity`, `price`, `totalPrice`
- `orderId`, `productId`, `createdAt`, `updatedAt`

#### Payment
- `id`, `transactionId`, `amount`, `method`, `status`
- `gatewayResponse`, `gatewayTransactionId`, `notes`
- `orderId`, `createdAt`, `updatedAt`

#### Review
- `id`, `rating`, `comment`, `isVerified`, `isApproved`
- `productId`, `userId`, `createdAt`, `updatedAt`

## 🔧 Development

### Available Scripts
```bash
# Development
npm run dev              # Start development server with hot reload

# Production
npm run build           # Build TypeScript to JavaScript
npm start              # Start production server

# Database
npm run migration:generate -- -n MigrationName  # Generate migration
npm run migration:run   # Run migrations
npm run migration:revert # Revert last migration

# Seeding
npm run seed           # Seed database with sample data
```

### Environment Variables
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=online_shop

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Server
PORT=3000
NODE_ENV=development

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=uploads
```

## 🧪 Testing

### API Testing with Swagger
1. Start the development server
2. Navigate to `http://localhost:3000/api-docs`
3. Use the interactive Swagger UI to test endpoints
4. Authenticate using the login endpoint
5. Test protected routes with the JWT token

### Sample Data
The seeder creates:
- **3 Users**: 1 admin, 2 customers
- **6 Categories**: Electronics, Clothing, Home & Garden
- **6 Products**: Smartphones, laptops, clothing
- **Sample Orders**: With order items and payments
- **Product Reviews**: Customer reviews and ratings

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Configure production database
3. Set secure JWT secret
4. Run migrations: `npm run migration:run`
5. Build application: `npm run build`
6. Start server: `npm start`

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔒 Security Features

- **JWT Authentication** with secure token handling
- **Password Hashing** with bcryptjs
- **Input Validation** with express-validator
- **Rate Limiting** to prevent abuse
- **CORS Configuration** for cross-origin requests
- **Helmet** for security headers
- **Role-based Access Control** for admin functions

## 📊 Monitoring

- **Health Check**: `GET /health`
- **Error Logging**: Console and file logging
- **Request Validation**: Input sanitization
- **Response Formatting**: Consistent API responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
