const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    try {
        // Check for token in headers
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            // If no token, check for session
            if (!req.session.user) {
                return res.status(401).json({ message: 'Authentication required' });
            }
            req.user = req.session.user;
            return next();
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'epms-secret-key');
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        res.status(401).json({ message: 'Invalid token' });
    }
};

module.exports = auth; 