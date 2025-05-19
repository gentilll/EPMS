const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Signup route
router.post('/signup', async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    try {
        // Log the received data
        console.log('Signup attempt:', { firstName, lastName, email });

        // Validate required fields
        const missingFields = [];
        if (!firstName) missingFields.push('firstName');
        if (!lastName) missingFields.push('lastName');
        if (!email) missingFields.push('email');
        if (!password) missingFields.push('password');

        if (missingFields.length > 0) {
            console.log('Missing fields:', missingFields);
            return res.status(400).json({ 
                message: 'All fields are required',
                details: {
                    firstName: !firstName ? 'First name is required' : null,
                    lastName: !lastName ? 'Last name is required' : null,
                    email: !email ? 'Email is required' : null,
                    password: !password ? 'Password is required' : null
                }
            });
        }

        // Trim all fields
        const trimmedFirstName = firstName.trim();
        const trimmedLastName = lastName.trim();
        const trimmedEmail = email.trim();

        // Validate field lengths
        if (trimmedFirstName.length < 2) {
            return res.status(400).json({ 
                message: 'First name must be at least 2 characters long',
                details: { firstName: 'First name must be at least 2 characters long' }
            });
        }

        if (trimmedLastName.length < 2) {
            return res.status(400).json({ 
                message: 'Last name must be at least 2 characters long',
                details: { lastName: 'Last name must be at least 2 characters long' }
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return res.status(400).json({ 
                message: 'Invalid email format',
                details: { email: 'Please enter a valid email address' }
            });
        }

        // Validate password
        if (password.length < 6) {
            return res.status(400).json({ 
                message: 'Password must be at least 6 characters long',
                details: { password: 'Password must be at least 6 characters long' }
            });
        }

        // Check if email already exists
        const [existingUsers] = await db.query('SELECT * FROM Users WHERE Email = ?', [trimmedEmail]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ 
                message: 'Email already registered',
                details: { email: 'This email is already registered' }
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert new user
        const [result] = await db.query(
            'INSERT INTO Users (FirstName, LastName, Email, Password, Role) VALUES (?, ?, ?, ?, ?)',
            [trimmedFirstName, trimmedLastName, trimmedEmail, hashedPassword, 'user']
        );

        // Generate JWT token
        const token = jwt.sign(
            { userId: result.insertId, email: trimmedEmail, role: 'user' },
            process.env.JWT_SECRET || 'epms-secret-key',
            { expiresIn: '24h' }
        );

        // Set user in session
        req.session.user = {
            id: result.insertId,
            email: trimmedEmail,
            role: 'user'
        };

        res.status(201).json({ 
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: result.insertId,
                firstName: trimmedFirstName,
                lastName: trimmedLastName,
                email: trimmedEmail,
                role: 'user'
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ 
            message: 'An error occurred during signup',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// Login route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({ 
                message: 'All fields are required',
                details: {
                    email: !email ? 'Email is required' : null,
                    password: !password ? 'Password is required' : null
                }
            });
        }

        // Trim email
        const trimmedEmail = email.trim();

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return res.status(400).json({ 
                message: 'Invalid email format',
                details: { email: 'Please enter a valid email address' }
            });
        }

        const [users] = await db.query('SELECT * FROM Users WHERE Email = ?', [trimmedEmail]);
        
        if (users.length === 0) {
            return res.status(401).json({ 
                message: 'Invalid email or password',
                details: { email: 'No account found with this email' }
            });
        }

        const user = users[0];
        const validPassword = await bcrypt.compare(password, user.Password);
        
        if (!validPassword) {
            return res.status(401).json({ 
                message: 'Invalid email or password',
                details: { password: 'Incorrect password' }
            });
        }

        const token = jwt.sign(
            { userId: user.UserID, email: user.Email, role: user.Role },
            process.env.JWT_SECRET || 'epms-secret-key',
            { expiresIn: '24h' }
        );

        req.session.user = {
            id: user.UserID,
            email: user.Email,
            role: user.Role
        };

        res.json({ 
            success: true,
            message: 'Login successful',
            token, 
            user: {
                id: user.UserID,
                firstName: user.FirstName,
                lastName: user.LastName,
                email: user.Email,
                role: user.Role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            message: 'Server error during login',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// Logout route
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: 'Error logging out' });
        }
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out successfully' });
    });
});

// Verify token route
router.get('/verify', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'epms-secret-key');
        const [users] = await db.query('SELECT * FROM Users WHERE UserID = ?', [decoded.userId]);
        
        if (users.length === 0) {
            return res.status(401).json({ message: 'User not found' });
        }

        const user = users[0];
        res.json({
            success: true,
            user: {
                id: user.UserID,
                firstName: user.FirstName,
                lastName: user.LastName,
                email: user.Email,
                role: user.Role
            }
        });
    } catch (error) {
        console.error('Token verification error:', error);
        res.status(401).json({ message: 'Invalid token' });
    }
});

module.exports = router; 