const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { users } = require('../data/store');
const { requireAuth, redirectIfAuth } = require('../middleware/auth');

// GET /auth/login
router.get('/login', redirectIfAuth, (req, res) => {
  res.render('login', {
    error: req.query.error || null,
    success: req.query.success || null
  });
});

// POST /auth/login
router.post('/login', redirectIfAuth, async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render('login', { error: 'Email and password are required', success: null });
  }

  const user = users.find(u => u.email === email.toLowerCase().trim());
  if (!user) {
    return res.render('login', { error: 'Invalid email or password', success: null });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.render('login', { error: 'Invalid email or password', success: null });
  }

  req.session.user = { id: user.id, username: user.username, email: user.email };
  res.redirect('/auth/profile');
});

// GET /auth/signup
router.get('/signup', redirectIfAuth, (req, res) => {
  res.render('signup', { error: null, success: null });
});

// POST /auth/signup
router.post('/signup', redirectIfAuth, async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  if (!username || !email || !password || !confirmPassword) {
    return res.render('signup', { error: 'All fields are required', success: null });
  }

  if (password !== confirmPassword) {
    return res.render('signup', { error: 'Passwords do not match', success: null });
  }

  if (password.length < 6) {
    return res.render('signup', { error: 'Password must be at least 6 characters', success: null });
  }

  const existingEmail = users.find(u => u.email === email.toLowerCase().trim());
  if (existingEmail) {
    return res.render('signup', { error: 'Email already registered', success: null });
  }

  const existingUsername = users.find(u => u.username === username.trim());
  if (existingUsername) {
    return res.render('signup', { error: 'Username already taken', success: null });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: Date.now().toString(),
    username: username.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  res.redirect('/auth/login?success=Account created! Please login.');
});

// GET /auth/profile
router.get('/profile', requireAuth, (req, res) => {
  res.render('profile', { user: req.session.user });
});

// GET /auth/logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/auth/login?success=Logged out successfully');
});

module.exports = router;
