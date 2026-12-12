const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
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

const productSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    sku: String,
    name: { type: String, required: true },
    category: String,
    categoryLabel: String,
    brand: String,
    price: Number,
    originalPrice: Number,
    rating: Number,
    reviews: Number,
    inStock: { type: Boolean, default: true },
    badge: String,
    featured: { type: Boolean, default: false },
    image: String,
    shortDescription: String,
    description: String,
    specs: [{ label: String, value: String }]
}, { timestamps: true });

const cartItemSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    productId: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 }
}, { timestamps: true });

const wishlistItemSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    productId: { type: String, required: true }
}, { timestamps: true });

wishlistItemSchema.index({ userId: 1, productId: 1 }, { unique: true });

const contactSubmissionSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    contactMethod: { type: String, default: 'email' },
    status: { type: String, default: 'received' }
}, { timestamps: true });

const employeeSchema = new mongoose.Schema({
    employeeId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    designation: { type: String, required: true },
    phone: String,
    joiningDate: { type: Date, required: true },
    salary: {
        baseSalary: { type: Number, required: true },
        allowances: { type: Number, default: 0 },
        deductions: { type: Number, default: 0 },
        grossSalary: { type: Number, required: true },
        netSalary: { type: Number, required: true },
        currency: { type: String, default: 'INR' }
    }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
const CartItem = mongoose.model('CartItem', cartItemSchema);
const WishlistItem = mongoose.model('WishlistItem', wishlistItemSchema);
const ContactSubmission = mongoose.model('ContactSubmission', contactSubmissionSchema);
const Employee = mongoose.model('Employee', employeeSchema);

async function connectDatabase() {
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is not configured');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'TRONICS Backend API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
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
app.get('/api/products', async (req, res, next) => {
    try {
        const { category, search, minPrice, maxPrice, sortBy } = req.query;
        const filter = {};
        if (category && category !== 'all') filter.category = category;
        if (search) {
            const pattern = new RegExp(search, 'i');
            filter.$or = [{ name: pattern }, { categoryLabel: pattern }, { brand: pattern }, { shortDescription: pattern }];
        }
        if (minPrice) filter.price = { ...filter.price, $gte: parseInt(minPrice) };
        if (maxPrice) filter.price = { ...filter.price, $lte: parseInt(maxPrice) };

        let query = Product.find(filter);
        if (sortBy === 'price-low') query = query.sort({ price: 1 });
        if (sortBy === 'price-high') query = query.sort({ price: -1 });
        if (sortBy === 'rating') query = query.sort({ rating: -1 });
        if (sortBy === 'newest') query = query.sort({ createdAt: -1 });

        const products = await query.lean();
        res.json({ status: 'success', count: products.length, products });
    } catch (error) {
        next(error);
    }
});

app.get('/api/products/:id', async (req, res, next) => {
    try {
    const product = await Product.findOne({ id: req.params.id }).lean();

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
    } catch (error) {
        next(error);
    }
});

// Cart API endpoints (simulated)
app.get('/api/cart/:userId', async (req, res, next) => {
    try {
    const cart = await CartItem.find({ userId: req.params.userId }).sort({ createdAt: -1 }).lean();

    res.json({
        status: 'success',
        cart
    });
    } catch (error) {
        next(error);
    }
});
app.post('/api/cart/:userId', async (req, res, next) => {
    try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
        return res.status(400).json({
            status: 'error',
            message: 'Product ID is required'
        });
    }

    const cartItem = await CartItem.findOneAndUpdate(
        { userId: req.params.userId, productId },
        { $inc: { quantity: parseInt(quantity) } },
        { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    res.status(201).json({
        status: 'success',
        message: 'Product added to cart',
        cartItem
    });
    } catch (error) {
        next(error);
    }
});

// Wishlist API endpoints
app.get('/api/wishlist/:userId', async (req, res, next) => {
    try {
    const items = await WishlistItem.find({ userId: req.params.userId }).lean();
    const wishlist = items.map(item => item.productId);

    res.json({
        status: 'success',
        wishlist
    });
    } catch (error) {
        next(error);
    }
});

app.post('/api/wishlist/:userId', async (req, res, next) => {
    try {
    const { productId } = req.body;

    if (!productId) {
        return res.status(400).json({
            status: 'error',
            message: 'Product ID is required'
        });
    }

    await WishlistItem.findOneAndUpdate(
        { userId: req.params.userId, productId },
        { $setOnInsert: { userId: req.params.userId, productId } },
        { upsert: true, new: true }
    );

    res.status(201).json({
        status: 'success',
        message: 'Product added to wishlist',
        productId
    });
    } catch (error) {
        next(error);
    }
});

const demoEmployees = [
    {
        employeeId: 'EMP001',
        name: 'Aarav Sharma',
        email: 'aarav.sharma@example.com',
        department: 'Engineering',
        designation: 'Senior Electronics Engineer',
        phone: '+91-9876543210',
        joiningDate: new Date('2023-04-10'),
        salary: { baseSalary: 50000, allowances: 12000, deductions: 5000, grossSalary: 62000, netSalary: 57000, currency: 'INR' }
    },
    {
        employeeId: 'EMP002',
        name: 'Diya Patel',
        email: 'diya.patel@example.com',
        department: 'Sales',
        designation: 'Sales Manager',
        phone: '+91-9876543211',
        joiningDate: new Date('2022-08-15'),
        salary: { baseSalary: 42000, allowances: 10000, deductions: 4200, grossSalary: 52000, netSalary: 47800, currency: 'INR' }
    },
    {
        employeeId: 'EMP003',
        name: 'Vihaan Reddy',
        email: 'vihaan.reddy@example.com',
        department: 'Operations',
        designation: 'Operations Executive',
        phone: '+91-9876543212',
        joiningDate: new Date('2024-01-08'),
        salary: { baseSalary: 30000, allowances: 7000, deductions: 3000, grossSalary: 37000, netSalary: 34000, currency: 'INR' }
    },
    {
        employeeId: 'EMP004',
        name: 'Ananya Iyer',
        email: 'ananya.iyer@example.com',
        department: 'Finance',
        designation: 'Accounts Analyst',
        phone: '+91-9876543213',
        joiningDate: new Date('2023-11-20'),
        salary: { baseSalary: 36000, allowances: 8000, deductions: 3600, grossSalary: 44000, netSalary: 40400, currency: 'INR' }
    },
    {
        employeeId: 'EMP005',
        name: 'Kabir Singh',
        email: 'kabir.singh@example.com',
        department: 'Customer Support',
        designation: 'Support Lead',
        phone: '+91-9876543214',
        joiningDate: new Date('2022-06-01'),
        salary: { baseSalary: 34000, allowances: 8000, deductions: 3400, grossSalary: 42000, netSalary: 38600, currency: 'INR' }
    }
];

app.get('/api/employees', async (req, res, next) => {
    try {
        const employees = await Employee.find().sort({ employeeId: 1 }).lean();
        res.json({ status: 'success', count: employees.length, employees });
    } catch (error) {
        next(error);
    }
});

app.post('/api/employees/seed', async (req, res, next) => {
    try {
        const operations = demoEmployees.map(employee => ({
            updateOne: {
                filter: { employeeId: employee.employeeId },
                update: { $set: employee },
                upsert: true
            }
        }));
        const result = await Employee.bulkWrite(operations);
        res.status(201).json({ status: 'success', message: 'Five demo employees added', result });
    } catch (error) {
        next(error);
    }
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
app.post('/api/contact', async (req, res, next) => {
    try {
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

    const submission = await ContactSubmission.create({
        name,
        email,
        subject,
        message,
        contactMethod
    });

    res.status(201).json({
        status: 'success',
        message: 'Contact form submitted successfully',
        submission
    });
    } catch (error) {
        next(error);
    }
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

async function startServer() {
    await connectDatabase();
    await Product.updateOne(
        { id: 'boat-anc-pro' },
        { $setOnInsert: sampleProducts[0] },
        { upsert: true }
    );
    await Employee.bulkWrite(demoEmployees.map(employee => ({
        updateOne: {
            filter: { employeeId: employee.employeeId },
            update: { $set: employee },
            upsert: true
        }
    })));

    app.listen(PORT, () => {
        console.log(`🚀 TRONICS Backend Server running on port ${PORT}`);
        console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
        console.log(`🛍️  Products API: http://localhost:${PORT}/api/products`);
        console.log(`🛒 Cart API: http://localhost:${PORT}/api/cart/:userId`);
        console.log(`💝 Wishlist API: http://localhost:${PORT}/api/wishlist/:userId`);
    });
}

startServer().catch(error => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
});