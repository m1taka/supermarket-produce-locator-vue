# Quick Start Guide

## Installation & Setup

```powershell
# Navigate to project directory
cd c:\apps\supermarket-produce-locator-vue

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

The application will be available at http://localhost:3000

## Features Available

✅ Product search with real-time filtering
✅ Category and aisle filters
✅ Organic and local product filters
✅ Beautiful glassmorphism UI design
✅ Product cards with nutrition info
✅ List view with sorting
✅ Admin dashboard (login required)
✅ Store locations page
✅ Sample data fallback (works without backend)

## Login Credentials

For admin access:
- **Email**: admin@supermarket.com
- **Password**: admin123

## Optional: Connect to Backend API

If you want to connect to the MongoDB backend:

1. Navigate to the backend folder:
```powershell
cd ..\supermarket-produce-locator\backend
```

2. Install backend dependencies:
```powershell
npm install
```

3. Configure backend .env:
```
MONGODB_URI=mongodb://localhost:27017/supermarket-locator
PORT=5000
```

4. Seed database:
```powershell
npm run seed
```

5. Start backend:
```powershell
npm run dev
```

The Vue app will automatically try to connect to the API, but falls back to sample data if unavailable.

## Build for Production

```powershell
npm run build
npm run preview
```

## Generate Static Site

```powershell
npm run generate
```
