# 🛒 Supermarket Produce Locator - Vue/Nuxt

A modern, interactive web application that helps users locate various produce items within a supermarket. Built with **Nuxt 3**, **Vue 3**, and featuring a beautiful glassmorphism design with **Tailwind CSS 4**.

This is a 1:1 port of the original Next.js/React application to Vue.js/Nuxt framework.

## ✨ Features

- **🗺️ Interactive Store Map**: Realistic supermarket floor plan with department layouts
- **🔍 Smart Search**: Real-time search with filters for category, organic, and local products
- **📱 Modern UI/UX**: Glassmorphism design with backdrop blur effects and smooth animations
- **🌿 Product Information**: Detailed nutritional info, pricing, and stock levels
- **📍 Location Tracking**: Visual indicators showing exact aisle and section locations
- **⚡ Real-time Updates**: Live stock levels and product availability
- **🎯 Category-based Organization**: Smart product positioning based on supermarket departments
- **🔐 Admin Dashboard**: Secure admin area for product and store management

## 🚀 Tech Stack

### Frontend
- **Nuxt 3** - Vue.js framework with server-side rendering
- **Vue 3** - Progressive JavaScript framework with Composition API
- **Tailwind CSS 4** - Modern utility-first CSS framework
- **TypeScript** - Type-safe development
- **Lucide Vue Next** - Beautiful icon library
- **Pinia** - Vue state management
- **VueUse** - Collection of Vue composition utilities

### Backend (Shared)
- **Express.js** - Node.js web framework
- **MongoDB & Mongoose** - Database and ODM
- **TypeScript** - Type-safe server development
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
supermarket-produce-locator-vue/
├── assets/
│   └── css/
│       └── main.css              # Global styles with Tailwind CSS
├── components/
│   ├── ErrorMessage.vue          # Error display component
│   ├── FilterPanel.vue           # Product filtering UI
│   ├── LoadingSpinner.vue        # Loading state indicator
│   ├── ProduceCard.vue           # Product card component
│   ├── ProduceList.vue           # Product list view
│   └── SearchBar.vue             # Search input with filters
├── composables/
│   ├── useAuth.ts                # Authentication composable
│   └── useProduceApi.ts          # API integration composable
├── data/
│   └── sampleData.ts             # Fallback sample data
├── layouts/
│   └── default.vue               # Default layout with header/footer
├── pages/
│   ├── index.vue                 # Home page with map/list view
│   ├── login.vue                 # Login page
│   ├── admin/
│   │   └── index.vue             # Admin dashboard
│   └── supermarkets/
│       └── index.vue             # Store locations
├── types/
│   └── index.ts                  # TypeScript type definitions
├── nuxt.config.ts                # Nuxt configuration
├── package.json                  # Dependencies
└── tsconfig.json                 # TypeScript configuration
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- MongoDB (optional - falls back to sample data)

### Installation

1. **Clone or navigate to the project**:
   ```bash
   cd supermarket-produce-locator-vue
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**:
   ```bash
   # Copy environment template
   cp .env.example .env
   ```

   Edit `.env` and configure:
   ```env
   NUXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   ```

4. **Backend Setup** (Optional - if using with API):
   
   Navigate to the shared backend folder:
   ```bash
   cd ../supermarket-produce-locator/backend
   npm install
   ```

   Configure backend `.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/supermarket-locator
   PORT=5000
   ```

   Seed the database:
   ```bash
   npm run seed
   ```

   Start backend server:
   ```bash
   npm run dev
   ```

5. **Start Development Server**:
   ```bash
   npm run dev
   ```

   Open your browser to `http://localhost:3000`

## 📖 Usage

### Main Features

1. **Product Search**: Use the search bar on the home page to find products by name, category, or brand
2. **Filters**: Apply filters for organic, local, in-stock items, and specific categories
3. **View Modes**:
   - **List View**: Browse products in a grid layout with detailed cards
   - **Map View**: See product locations on an interactive store map (placeholder)
4. **Store Locations**: Visit the "Stores" page to see available supermarket locations
5. **Admin Area**: Login with demo credentials to access the admin dashboard

### Demo Credentials

```
Email: admin@supermarket.com
Password: admin123
```

## 🎨 Key Components

### SearchBar
Real-time search with debouncing and animated UI feedback

### FilterPanel
Multi-category filtering system with checkboxes for organic, local, and stock status

### ProduceCard
Beautiful glassmorphism card design showing product details, nutrition info, and availability

### ProduceList
Responsive grid layout with loading states and empty state handling

## 🔧 Configuration

### Nuxt Config
Key configurations in `nuxt.config.ts`:
- Tailwind CSS PostCSS plugin
- Runtime config for API URL
- TypeScript strict mode
- Pinia state management
- VueUse utilities

### Tailwind CSS
Custom theme variables defined in `assets/css/main.css`:
- Primary/secondary color palettes
- Custom animations (slide-up, slide-down, fade-in, etc.)
- Enhanced scrollbar styling
- Glassmorphism utilities

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Generate Static Site

```bash
npm run generate
```

## 🆚 Differences from Next.js Version

### Framework Changes
- **Next.js/React** → **Nuxt 3/Vue 3**
- React hooks → Vue Composition API
- Next.js routing → Nuxt file-based routing
- React Context → Pinia stores + composables
- `useEffect` → `onMounted`, `watch`, etc.
- JSX → Vue SFC (Single File Components)

### State Management
- React `useState` → Vue `ref`/`reactive`
- React Context → Nuxt `useState` + composables
- Props drilling → Provide/inject or composables

### API Integration
- Next.js API routes → External Express backend
- `fetch` → Nuxt `$fetch` with auto-import

### Styling
- Same Tailwind CSS 4 configuration
- Vue-specific class binding syntax

## 🤝 Contributing

Contributions are welcome! This project maintains feature parity with the original Next.js version.

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Original Next.js implementation
- Tailwind CSS team for the amazing framework
- Nuxt team for the excellent Vue framework
- Lucide for beautiful icons

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Note**: This application falls back to sample data if the backend API is not available, allowing you to explore the UI without setting up MongoDB.
