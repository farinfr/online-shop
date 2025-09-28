# Online Shop - Full Stack E-commerce Application

A comprehensive online shopping platform built with Node.js, Express, TypeORM, PostgreSQL, React, and TypeScript.

## 🚀 Features

### Backend Features
- **User Authentication & Authorization**: JWT-based auth with role-based access control
- **Product Management**: CRUD operations for products with categories, images, and specifications
- **Order Management**: Complete order lifecycle with status tracking
- **Payment Processing**: Multiple payment methods with status tracking
- **Review System**: Product reviews and ratings
- **Search & Filtering**: Advanced product search and filtering capabilities
- **API Documentation**: Comprehensive Swagger/OpenAPI documentation
- **Database Seeding**: Sample data for testing and development

### Frontend Features
- **Modern UI**: Responsive design with Tailwind CSS
- **Product Catalog**: Browse products with filtering and sorting
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Login/register with form validation
- **Product Details**: Detailed product pages with reviews
- **Search Functionality**: Real-time product search
- **Category Navigation**: Browse products by categories
- **Order Management**: View order history and status

## 🛠 Tech Stack

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **TypeORM** for database operations
- **PostgreSQL** as the database
- **JWT** for authentication
- **Swagger** for API documentation
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend
- **React 18** with **TypeScript**
- **React Router** for navigation
- **React Query** for data fetching
- **React Hook Form** for form management
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

## 📁 Project Structure

```
online-shop/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── entities/         # TypeORM entities
│   │   ├── controllers/      # Route controllers
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Custom middleware
│   │   ├── services/         # Business logic
│   │   ├── seeders/          # Database seeders
│   │   └── utils/            # Utility functions
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React context
│   │   ├── services/         # API services
│   │   ├── types/            # TypeScript types
│   │   └── utils/             # Utility functions
│   ├── public/               # Static assets
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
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

The backend will be available at `http://localhost:3000`
API documentation will be available at `http://localhost:3000/api-docs`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the frontend directory:
   ```env
   REACT_APP_API_URL=http://localhost:3000/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:3000`

## 📚 API Documentation

The API documentation is automatically generated using Swagger/OpenAPI and is available at:
- **Swagger UI**: `http://localhost:3000/api-docs`
- **JSON Schema**: `http://localhost:3000/api-docs.json`

### Key API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

#### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search` - Search products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/category/:id` - Get products by category

#### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/tree` - Get category tree
- `GET /api/categories/:id` - Get category by ID

#### Orders
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status

#### Payments
- `GET /api/payments` - Get all payments (admin)
- `GET /api/payments/my-payments` - Get user payments
- `POST /api/payments` - Create payment
- `PATCH /api/payments/:id/status` - Update payment status

#### Reviews
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/product/:id` - Get product reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

## 🗄 Database Schema

### Core Entities
- **Users**: Customer and admin accounts
- **Categories**: Product categories with hierarchical structure
- **Products**: Product catalog with specifications and images
- **Orders**: Order management with status tracking
- **OrderItems**: Individual items within orders
- **Payments**: Payment processing and tracking
- **Reviews**: Product reviews and ratings

### Key Relationships
- Users can have multiple Orders
- Orders contain multiple OrderItems
- Products belong to Categories
- Products can have multiple Reviews
- Orders can have multiple Payments

## 🔧 Development

### Backend Development
```bash
# Run in development mode
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Run database migrations
npm run migration:run

# Generate new migration
npm run migration:generate -- -n MigrationName

# Seed database
npm run seed
```

### Frontend Development
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (not recommended)
npm run eject
```

## 🧪 Testing

### Backend Testing
The backend includes comprehensive API testing through Swagger UI. You can test all endpoints directly from the documentation interface.

### Frontend Testing
```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🚀 Deployment

### Backend Deployment
1. Build the application: `npm run build`
2. Set production environment variables
3. Run database migrations: `npm run migration:run`
4. Start the application: `npm start`

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure environment variables for production

## 📝 Sample Data

The application includes comprehensive sample data:
- **3 Users**: 1 admin, 2 customers
- **6 Categories**: Electronics, Clothing, Home & Garden with subcategories
- **6 Products**: Smartphones, laptops, clothing items
- **Sample Orders**: With order items and payments
- **Product Reviews**: Customer reviews and ratings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the API documentation at `/api-docs`
2. Review the sample data and database schema
3. Check the console for error messages
4. Ensure all environment variables are properly configured

## 🔮 Future Enhancements

- [ ] Advanced search with Elasticsearch
- [ ] Real-time notifications with WebSockets
- [ ] Image upload and management
- [ ] Email notifications
- [ ] Advanced analytics and reporting
- [ ] Mobile app with React Native
- [ ] Microservices architecture
- [ ] Redis caching
- [ ] Docker containerization
