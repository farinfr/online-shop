# Online Shop Frontend

A modern React e-commerce frontend built with TypeScript, Tailwind CSS, and React Query.

## 🚀 Features

- **Modern UI/UX** with responsive design
- **Product Catalog** with filtering and sorting
- **Shopping Cart** with persistent storage
- **User Authentication** with JWT tokens
- **Product Search** with real-time results
- **Category Navigation** with hierarchical structure
- **Product Reviews** and ratings display
- **Order Management** for users
- **Mobile Responsive** design

## 🛠 Tech Stack

- **React 18** with **TypeScript**
- **React Router** for navigation
- **React Query** for data fetching and caching
- **React Hook Form** for form management
- **Tailwind CSS** for styling
- **Axios** for API communication
- **React Hot Toast** for notifications
- **Lucide React** for icons
- **Context API** for state management

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.tsx          # Navigation header
│   │   │   ├── Footer.tsx          # Site footer
│   │   │   └── Layout.tsx          # Main layout wrapper
│   │   └── ProtectedRoute.tsx      # Route protection
│   ├── pages/
│   │   ├── Home.tsx                # Homepage
│   │   ├── Products.tsx            # Product listing
│   │   ├── ProductDetail.tsx       # Product details
│   │   ├── Cart.tsx                # Shopping cart
│   │   ├── Checkout.tsx            # Checkout process
│   │   ├── Login.tsx               # User login
│   │   ├── Register.tsx            # User registration
│   │   ├── Profile.tsx             # User profile
│   │   ├── Orders.tsx              # Order history
│   │   ├── Search.tsx              # Search results
│   │   └── Categories.tsx          # Category listing
│   ├── context/
│   │   ├── AuthContext.tsx         # Authentication context
│   │   └── CartContext.tsx         # Shopping cart context
│   ├── services/
│   │   └── api.ts                  # API service functions
│   ├── types/
│   │   └── index.ts                # TypeScript type definitions
│   ├── utils/                      # Utility functions
│   ├── App.tsx                     # Main app component
│   ├── index.tsx                   # Application entry point
│   └── index.css                   # Global styles
├── public/
│   └── index.html                  # HTML template
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the frontend directory:
   ```env
   REACT_APP_API_URL=http://localhost:3000/api
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## 🎨 UI Components

### Layout Components
- **Header**: Navigation with search, cart, and user menu
- **Footer**: Site links and contact information
- **Layout**: Main wrapper with header and footer

### Page Components
- **Home**: Hero section and featured products
- **Products**: Product grid with filtering and sorting
- **ProductDetail**: Detailed product view with reviews
- **Cart**: Shopping cart with quantity management
- **Login/Register**: Authentication forms
- **Profile**: User profile management
- **Orders**: Order history and tracking

### Features
- **Responsive Design**: Mobile-first approach
- **Dark/Light Mode**: Theme switching capability
- **Loading States**: Skeleton loaders and spinners
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time form validation
- **Toast Notifications**: Success and error messages

## 🔧 Development

### Available Scripts
```bash
# Development
npm start              # Start development server
npm run build         # Build for production
npm test              # Run tests
npm run eject         # Eject from Create React App

# Linting
npm run lint          # Run ESLint
```

### Environment Variables
```env
REACT_APP_API_URL=http://localhost:3000/api
```

## 🎯 Key Features

### Authentication
- **Login/Register** with form validation
- **JWT Token** management
- **Protected Routes** for authenticated users
- **User Profile** management
- **Role-based Access** for admin features

### Product Management
- **Product Listing** with pagination
- **Advanced Filtering** by category, price, rating
- **Search Functionality** with real-time results
- **Product Details** with images and specifications
- **Product Reviews** and ratings
- **Featured Products** on homepage

### Shopping Cart
- **Add/Remove Items** with quantity management
- **Persistent Storage** using localStorage
- **Cart Summary** with totals and taxes
- **Checkout Process** (placeholder)

### User Experience
- **Responsive Design** for all devices
- **Loading States** for better UX
- **Error Handling** with user-friendly messages
- **Toast Notifications** for actions
- **Smooth Animations** and transitions

## 🎨 Styling

### Tailwind CSS Configuration
- **Custom Color Palette** with primary colors
- **Component Classes** for consistent styling
- **Responsive Utilities** for mobile-first design
- **Custom Components** for buttons, inputs, cards

### Design System
```css
/* Primary Colors */
--primary-50: #eff6ff
--primary-600: #2563eb
--primary-700: #1d4ed8

/* Component Classes */
.btn-primary     /* Primary button style */
.btn-secondary   /* Secondary button style */
.btn-outline     /* Outline button style */
.input          /* Input field style */
.card           /* Card container style */
```

## 🔄 State Management

### Context API
- **AuthContext**: User authentication state
- **CartContext**: Shopping cart state

### React Query
- **Data Fetching**: API calls with caching
- **Background Updates**: Automatic data refresh
- **Error Handling**: Network error management
- **Loading States**: Query status management

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- **Touch-friendly** interface
- **Swipe gestures** for product images
- **Collapsible navigation** menu
- **Optimized forms** for mobile input

## 🧪 Testing

### Testing Strategy
- **Unit Tests**: Component testing with Jest
- **Integration Tests**: API integration testing
- **E2E Tests**: User flow testing (future)

### Test Commands
```bash
npm test              # Run tests
npm test -- --coverage # Run with coverage
```

## 🚀 Deployment

### Build Process
```bash
npm run build
```

### Environment Configuration
```env
# Production
REACT_APP_API_URL=https://your-api-domain.com/api
```

### Deployment Options
- **Netlify**: Static site hosting
- **Vercel**: React-optimized hosting
- **AWS S3**: Static website hosting
- **GitHub Pages**: Free hosting option

## 🔧 Configuration

### Tailwind CSS
```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ... custom color palette
        }
      }
    }
  },
  plugins: []
}
```

### TypeScript
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔮 Future Enhancements

- [ ] **PWA Support**: Progressive Web App features
- [ ] **Dark Mode**: Theme switching
- [ ] **Advanced Search**: Filters and sorting
- [ ] **Wishlist**: Save favorite products
- [ ] **Product Comparison**: Compare multiple products
- [ ] **Real-time Chat**: Customer support
- [ ] **Push Notifications**: Order updates
- [ ] **Offline Support**: Service worker caching
