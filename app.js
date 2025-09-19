const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs'); // For password hashing
const session = require('express-session'); // For user sessions
const app = express();

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware for session management
app.use(session({
    secret: 'yourSecretKey', // Change this to a secure key in production
    resave: false,
    saveUninitialized: true,
}));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory user store (replace with a database in production)
const users = [];

// Middleware to check if the user is logged in
function isAuthenticated(req, res, next) {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');  // Redirect to login if not authenticated
}

// Routes to serve HTML pages
app.get('/', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/wages', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'wages.html'));
});

app.get('/claims', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'claims.html'));
});

app.get('/support', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'support.html'));
});

app.get('/contact', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Serve login and signup pages
app.get('/login', (req, res) => {
    if (req.session.user) {
        return res.redirect('/'); // Redirect to home if already logged in
    }
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/signup', (req, res) => {
    if (req.session.user) {
        return res.redirect('/'); // Redirect to home if already logged in
    }
    res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

// POST route to handle signup form submission
app.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    // Basic input validation
    if (!username || !password) {
        return res.status(400).send('Username and password are required.');
    }

    // Check if user already exists
    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
        return res.status(400).send('User already exists');
    }

    try {
        // Hash the password before storing it
        const hash = await bcrypt.hash(password, 10);

        // Store the user in the array (use a database in production)
        users.push({ username, password: hash });
        console.log('User signed up:', username);

        // Redirect to login page after successful signup
        res.redirect('/login');
    } catch (error) {
        res.status(500).send('Server error');
    }
});

// POST route to handle login form submission
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    // Basic input validation
    if (!username || !password) {
        return res.status(400).send('Username and password are required.');
    }

    const user = users.find(user => user.username === username);

    if (!user) {
        return res.status(400).send('User not found');
    }

    try {
        // Compare the provided password with the hashed password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).send('Invalid credentials');
        }

        // Set up the user session
        req.session.user = user;
        console.log('User logged in:', username);

        // Redirect to home page or protected area after login
        res.redirect('/');
    } catch (error) {
        res.status(500).send('Server error');
    }
});

// Route to log out and destroy the session
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send('Error logging out');
        }
        res.redirect('/');  // Redirect to the home page after logout
    });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
