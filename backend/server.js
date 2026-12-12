const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const allowedOrigins = (process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        const developmentOrigins = ['http://localhost:5173', 'http://localhost:5174'];
        const isAllowed = !origin
            || developmentOrigins.includes(origin)
            || allowedOrigins.includes(origin)
            || process.env.NODE_ENV === 'production';
        callback(null, isAllowed);
    },
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'TRONICS Backend API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Sample products data (temporary - will be replaced with database)
const sampleProducts = [{
    id: 'boat-anc-pro',
    sku: 'IND-AUD-01',
    name: 'boAt Airdopes 141 ANC',
    category: 'audio',
    categoryLabel: 'Audio & Acoustics',
    brand: 'boAt',
    price: 1999,
    originalPrice: 2999,
    rating: 4.5,
    reviews: 8421,
    inStock: true,
    badge: 'Best Seller',
    featured: true,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    shortDescription: 'Active Noise Cancellation with 42hrs playback, ASAP Charge & BEAST™ Mode',
    description: 'Experience immersive audio with ENx™ Technology for crystal clear calls. Features Bluetooth v5.3, IWP™ Technology and up to 42hrs of playback.',
    specs: [
        { label: 'Playback Time', value: '42 hours (ANC On)' },
        { label: 'Charging Time', value: '10 mins charge = 180 mins play' },
        { label: 'Driver Size', value: '10mm Drivers' },
        { label: 'Water Resistance', value: 'IPX4' },
        { label: 'Warranty', value: '1 Year' },
    ],
}];

// Products API endpoints
app.get('/api/products', (req, res) => {
    const { category, search, minPrice, maxPrice, sortBy } = req.query;

    let products = [...sampleProducts];

    // Filter by category
    if (category && category !== 'all') {
        products = products.filter(p => p.category === category);
    }

    // Filter by search query
    if (search) {
        const query = search.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.categoryLabel.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.shortDescription.toLowerCase().includes(query)
        );
    }

    // Filter by price range
    if (minPrice) {
        products = products.filter(p => p.price >= parseInt(minPrice));
    }

    if (maxPrice) {
        products = products.filter(p => p.price <= parseInt(maxPrice));
    }

    // Sort products
    if (sortBy) {
        switch (sortBy) {
            case 'price-low':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                products.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                // For now, sort by ID (simulating date)
                products.sort((a, b) => b.id.localeCompare(a.id));
                break;
        }
    }

    res.json({
        status: 'success',
        count: products.length,
        products
    });
});

app.get('/api/products/:id', (req, res) => {
    const product = sampleProducts.find(p => p.id === req.params.id);

    if (!product) {
        return res.status(404).json({
            status: 'error',
            message: 'Product not found'
        });
    }

    res.json({
        status: 'success',
        product
    });
});

// Cart API endpoints (simulated)
app.get('/api/cart/:userId', (req, res) => {
    // Simulated cart data
    const cart = [{
        id: 'cart-1',
        productId: 'boat-anc-pro',
        quantity: 2,
        addedAt: new Date().toISOString()
    }];

    res.json({
        status: 'success',
        cart
    });
});
app.post('/api/cart/:userId', (req, res) => {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
        return res.status(400).json({
            status: 'error',
            message: 'Product ID is required'
        });
    }

    res.status(201).json({
        status: 'success',
        message: 'Product added to cart',
        cartItem: {
            id: `cart-${Date.now()}`,
            productId,
            quantity,
            addedAt: new Date().toISOString()
        }
    });
});

// Wishlist API endpoints
app.get('/api/wishlist/:userId', (req, res) => {
    // Simulated wishlist data
    const wishlist = ['boat-anc-pro'];

    res.json({
        status: 'success',
        wishlist
    });
});

app.post('/api/wishlist/:userId', (req, res) => {
    const { productId } = req.body;

    if (!productId) {
        return res.status(400).json({
            status: 'error',
            message: 'Product ID is required'
        });
    }

    res.status(201).json({
        status: 'success',
        message: 'Product added to wishlist',
        productId
    });
});

// Categories API
app.get('/api/categories', (req, res) => {
    const categories = [
        { id: 'all', label: 'All Products', description: 'Complete electronics & electrical catalog for India' },
        { id: 'power', label: 'Power & Electrical', description: 'UPS, stabilizers, inverters and smart plugs' },
        { id: 'audio', label: 'Audio & Acoustics', description: 'Indian brand headphones, speakers and soundbars' },
        { id: 'smart-home', label: 'Smart Home & IoT', description: 'Smart switches, bulbs, cameras and sensors' },
        { id: 'computing', label: 'Computing Gear', description: 'Laptops, gaming accessories and peripherals' },
        { id: 'mobile', label: 'Mobile Accessories', description: 'Chargers, power banks, cases and cables' },
        { id: 'kitchen', label: 'Kitchen Electronics', description: 'Mixer grinders, air fryers and induction cooktops' },
    ];

    res.json({
        status: 'success',
        categories
    });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message, contactMethod = 'email' } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            status: 'error',
            message: 'All required fields must be filled'
        });
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            status: 'error',
            message: 'Please enter a valid email address'
        });
    }

    // Simulate saving to database
    const submission = {
        id: `contact-${Date.now()}`,
        name,
        email,
        subject,
        message,
        contactMethod,
        submittedAt: new Date().toISOString(),
        status: 'received'
    };

    res.status(201).json({
        status: 'success',
        message: 'Contact form submitted successfully',
        submission
    });
});

const distPath = path.resolve(__dirname, '..', 'dist');

// Serve the built React application and support client-side routes.
app.use(express.static(distPath));
app.get(/^\/(?!api(?:\/|$)).*/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        status: 'error',
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'API endpoint not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 TRONICS Backend Server running on port ${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🛍️  Products API: http://localhost:${PORT}/api/products`);
    console.log(`🛒 Cart API: http://localhost:${PORT}/api/cart/:userId`);
    console.log(`💝 Wishlist API: http://localhost:${PORT}/api/wishlist/:userId`);
});