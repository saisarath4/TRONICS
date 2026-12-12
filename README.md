# TRONICS - Indian Electronics E-commerce Store

TRONICS is a modern e-commerce website for electronics and home appliances tailored for the Indian market. Built with React, Vite, and Supabase.

## Features

- **Indian Market Focus**: Products, pricing, and features tailored for Indian consumers
- **Modern UI/UX**: Clean, responsive design with dark/light themes
- **Product Catalog**: Browse products by categories (Audio, Computing, Mobile, Kitchen, etc.)
- **Shopping Cart**: Add, update, and remove items from cart
- **Wishlist**: Save products for later
- **Search & Filters**: Find products by name, category, brand, price range
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Indian Payment Options**: Cash on Delivery, UPI, Net Banking

## Technologies Used

- **Frontend**: React 18, React Router DOM
- **Build Tool**: Vite
- **Styling**: CSS Modules with custom design system
- **Icons**: Lucide React
- **State Management**: React Context API
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **Deployment**: Vercel/Netlify ready

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Supabase account (for backend)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tronics
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your Supabase credentials:
```
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

5. Run the development server:
```bash
npm run dev
```

6. Build for production:
```bash
npm run build
```

7. Preview the build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── CartDrawer.jsx
│   └── ...
├── pages/         # Page components
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── AboutPage.jsx
│   └── ContactPage.jsx
├── context/       # React Context providers
│   └── StoreContext.jsx
├── data/          # Static data
│   ├── products.js
│   └── services.js
├── lib/           # Utility functions
│   ├── supabase.js
│   └── supabaseService.js
└── styles/        # Global styles
    └── global.css
```

## Key Features Implemented

### For Indian Market
- **Indian Rupees (₹)**: All prices displayed in Indian currency
- **Indian Brands**: Products from boAt, Noise, Micromax, Prestige, Crompton, etc.
- **Local Categories**: Mobile accessories, kitchen appliances, UPS/inverters
- **Payment Methods**: Cash on Delivery, UPI, Net Banking options
- **Shipping**: Free shipping on orders over ₹5000
- **Contact Info**: Indian phone numbers and addresses
- **GST/PAN**: Business registration details in footer

### E-commerce Features
- Product catalog with categories and filters
- Shopping cart with quantity management
- Wishlist functionality
- Product search with live suggestions
- Promo code application (TRONICS10 for 10% off)
- Responsive design for all devices
- Toast notifications for user feedback

## Supabase Setup

1. Create a new project on [Supabase](https://supabase.com)
2. Create the following tables in your database:

### Products Table
```sql
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  sku TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT NOT NULL,
  brand TEXT NOT NULL,
  price DECIMAL NOT NULL,
  original_price DECIMAL,
  rating DECIMAL DEFAULT 0,
  reviews INTEGER DEFAULT 0,
  in_stock BOOLEAN DEFAULT true,
  badge TEXT,
  featured BOOLEAN DEFAULT false,
  image TEXT,
  short_description TEXT,
  description TEXT,
  specs JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Cart Items Table
```sql
CREATE TABLE cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  product_id TEXT REFERENCES products(id),
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Wishlist Items Table
```sql
CREATE TABLE wishlist_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  product_id TEXT REFERENCES products(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);
```

## Deployment

### Vercel
1. Connect your GitHub repository to Vercel
2. Set `VITE_API_URL` to the public Render API URL
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` if Supabase is used
4. Deploy with default settings

### Render
1. Use the included `render.yaml` Blueprint
2. Render builds both the Vite frontend and Express backend
3. Set `FRONTEND_URL` to the deployed frontend URL if a separate frontend is used

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

## License

MIT

## Contact

For support or queries, visit: https://tronics.in/contact

---

**Note**: This is a demo project for educational purposes. Product images are from Unsplash and brands are for demonstration only.