#!/bin/bash

# Online Shop Setup Script
echo "🚀 Setting up Online Shop Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup Backend
echo "📦 Setting up backend..."
cd backend

# Install dependencies
echo "Installing backend dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp env.example .env
    echo "⚠️  Please update the .env file with your database credentials"
fi

# Setup Frontend
echo "📦 Setting up frontend..."
cd ../frontend

# Install dependencies
echo "Installing frontend dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file..."
    echo "REACT_APP_API_URL=http://localhost:3000/api" > .env
fi

cd ..

echo "✅ Setup completed!"
echo ""
echo "📋 Next steps:"
echo "1. Update backend/.env with your database credentials"
echo "2. Create a PostgreSQL database named 'online_shop'"
echo "3. Start the backend: cd backend && npm run dev"
echo "4. In a new terminal, start the frontend: cd frontend && npm start"
echo "5. Visit http://localhost:3000 for the API documentation"
echo "6. Visit http://localhost:3000 for the frontend application"
echo ""
echo "🎉 Happy coding!"
