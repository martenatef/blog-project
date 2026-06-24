const express = require('express');
const session = require('express-session');
const path = require('path');

const articlesRouter = require('./routes/articles');
const authRouter = require('./routes/auth');
const proxyRouter = require('./routes/proxy');

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'blog-secret-key-2025',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 1 day
}));

// Make session user available to all views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.use('/api/articles', articlesRouter);  // Task 1: Blog API
app.use('/auth', authRouter);              // Task 2: Auth pages
app.use('/proxy', proxyRouter);            // Task 3: Proxy server

// Home redirect
app.get('/', (req, res) => res.redirect('/auth/login'));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log(`\n📌 Task 1 - Blog API:`);
  console.log(`   GET    /api/articles`);
  console.log(`   POST   /api/articles`);
  console.log(`   GET    /api/articles/:id`);
  console.log(`   PUT    /api/articles/:id`);
  console.log(`   DELETE /api/articles/:id`);
  console.log(`\n📌 Task 2 - Auth Pages:`);
  console.log(`   GET/POST /auth/signup`);
  console.log(`   GET/POST /auth/login`);
  console.log(`   GET      /auth/profile`);
  console.log(`   GET      /auth/logout`);
  console.log(`\n📌 Task 3 - Proxy Server:`);
  console.log(`   POST /proxy/request`);
});

module.exports = app;
