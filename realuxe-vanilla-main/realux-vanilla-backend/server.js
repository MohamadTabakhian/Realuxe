/**
 * RELUX - Vanilla Express Backend
 * 
 * This server provides a lightweight RESTful API for the Relux Vanilla project.
 * It handles property data retrieval and inquiry submissions, mirroring the
 * functionality of the Next.js/React version but in a "super classic" way.
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'relux-secret-key-change-in-production';

// Initialize the Express application
const app = express();

// Configuration
const PORT = process.env.PORT || 5000;

/**
 * MIDDLEWARE CONFIGURATION
 */
app.use(cors()); // Enable Cross-Origin Resource Sharing for the frontend
app.use(bodyParser.json()); // Parse incoming JSON request bodies

/**
 * DATA PERSISTENCE LAYER (Classic File-based "Database")
 */
const PROPERTIES_PATH = path.join(__dirname, 'data', 'properties.json');
const INQUIRIES_PATH = path.join(__dirname, 'data', 'inquiries.json');
const USERS_PATH = path.join(__dirname, 'data', 'users.json');

/**
 * Initialization function to ensure data integrity
 * Checks for required directories and files on startup.
 */
const initializeDatabase = () => {
    const dataDir = path.join(__dirname, 'data');
    
    // Create data directory if it doesn't exist
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir);
        console.log('Created data directory');
    }

    // Initialize properties file if missing
    if (!fs.existsSync(PROPERTIES_PATH)) {
        fs.writeFileSync(PROPERTIES_PATH, JSON.stringify([], null, 2));
    }

    // Initialize inquiries file if missing
    if (!fs.existsSync(INQUIRIES_PATH)) {
        fs.writeFileSync(INQUIRIES_PATH, JSON.stringify([], null, 2));
    }

    // Initialize users file if missing (with a default admin user)
    if (!fs.existsSync(USERS_PATH)) {
        const defaultUsers = [
            {
                id: 'user-' + Date.now(),
                name: 'Relux Admin',
                email: 'admin@relux.hu',
                password: 'admin123', // In a real app, this MUST be hashed
                role: 'admin',
                createdAt: new Date().toISOString()
            }
        ];
        fs.writeFileSync(USERS_PATH, JSON.stringify(defaultUsers, null, 2));
    }
};

initializeDatabase();

/**
 * API ROUTES
 */

/**
 * GET /api/properties
 * Returns a list of all premium properties.
 * In a real-world scenario, this would support filtering and pagination.
 */
app.get('/api/properties', (req, res) => {
    try {
        console.log('GET /api/properties - Fetching all properties');
        const data = fs.readFileSync(PROPERTIES_PATH, 'utf8');
        const properties = JSON.parse(data);
        res.status(200).json(properties);
    } catch (error) {
        console.error('Error reading properties:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to retrieve properties from the database.' 
        });
    }
});

/**
 * GET /api/properties/:slug
 * Retrieves a single property by its unique identifier (slug).
 */
app.get('/api/properties/:slug', (req, res) => {
    try {
        const { slug } = req.params;
        const properties = JSON.parse(fs.readFileSync(PROPERTIES_PATH, 'utf8'));
        const property = properties.find(p => p.slug === slug);

        if (!property) {
            return res.status(404).json({ success: false, message: 'Property not found.' });
        }

        res.status(200).json(property);
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error retrieving property details.' });
    }
});

/**
 * POST /api/inquiries
 * Handles new property inquiries submitted from the frontend contact form.
 * Validates required fields before persisting to the "database".
 */
app.post('/api/inquiries', (req, res) => {
    try {
        const { name, email, phone, message, propertyId, propertyTitle } = req.body;

        // Validation: Required fields check
        if (!name || !email || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'Mandatory fields (name, email, message) are missing.' 
            });
        }

        // Read current inquiries
        const inquiriesData = JSON.parse(fs.readFileSync(INQUIRIES_PATH, 'utf8'));
        
        // Construct new inquiry object
        const newInquiry = {
            id: 'inq-' + Date.now(), // Generate a classic unique ID based on timestamp
            name,
            email,
            phone: phone || 'N/A',
            message,
            propertyId: propertyId || 'general',
            propertyTitle: propertyTitle || 'General Inquiry',
            status: 'new',
            isRead: false,
            createdAt: new Date().toISOString()
        };

        // Persist to file
        inquiriesData.push(newInquiry);
        fs.writeFileSync(INQUIRIES_PATH, JSON.stringify(inquiriesData, null, 2));

        console.log(`New inquiry received from ${name} (${email})`);

        res.status(201).json({ 
            success: true, 
            message: 'Your inquiry has been successfully submitted. Our team will contact you soon.',
            inquiry: newInquiry 
        });
    } catch (error) {
        console.error('Error saving inquiry:', error);
        res.status(500).json({ 
            success: false, 
            message: 'An internal error occurred while processing your request.' 
        });
    }
});

/**
 * AUTH ROUTES
 */

/**
 * POST /api/auth/register
 * Registers a new user.
 */
app.post('/api/auth/register', (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required.' });
        }

        const users = JSON.parse(fs.readFileSync(USERS_PATH, 'utf8'));
        
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ success: false, message: 'Email already registered.' });
        }

        const newUser = {
            id: 'user-' + Date.now(),
            name,
            email,
            password, // Warning: In production use bcrypt
            role: 'client',
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2));

        res.status(201).json({ 
            success: true, 
            message: 'Registration successful!',
            user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error during registration.' });
    }
});

/**
 * POST /api/auth/login
 * Authenticates a user and returns their profile.
 */
app.post('/api/auth/login', (req, res) => {
    try {
        const { email, password } = req.body;
        const users = JSON.parse(fs.readFileSync(USERS_PATH, 'utf8'));
        
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials.' });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Login successful!',
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error during login.' });
    }
});

/**
 * GET /api/admin/dashboard
 * Protected route simulation: returns stats for the admin dashboard.
 */
app.get('/api/admin/stats', (req, res) => {
    try {
        // In a real app, check for JWT or Session here
        const properties = JSON.parse(fs.readFileSync(PROPERTIES_PATH, 'utf8'));
        const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_PATH, 'utf8'));
        const users = JSON.parse(fs.readFileSync(USERS_PATH, 'utf8'));

        res.status(200).json({
            propertiesCount: properties.length,
            inquiriesCount: inquiries.length,
            usersCount: users.length,
            recentInquiries: inquiries.slice(-5).reverse()
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching stats.' });
    }
});

/**
 * START SERVER
 */
app.listen(PORT, () => {
    console.log('==============================================');
    console.log(`🚀 RELUX BACKEND IS RUNNING`);
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`📅 Started: ${new Date().toLocaleString()}`);
    console.log('==============================================');
});
