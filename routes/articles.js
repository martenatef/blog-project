const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { articles } = require('../data/store');

// GET /api/articles - Get all articles
router.get('/', (req, res) => {
  const { search } = req.query;
  let result = articles;

  if (search) {
    const q = search.toLowerCase();
    result = articles.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
  }

  res.json({
    success: true,
    count: result.length,
    articles: result
  });
});

// GET /api/articles/:id - Get single article
router.get('/:id', (req, res) => {
  const article = articles.find(a => a.id === req.params.id);
  if (!article) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }
  res.json({ success: true, article });
});

// POST /api/articles - Create article
router.post('/', (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: 'title and content are required'
    });
  }

  const article = {
    id: uuidv4(),
    title: title.trim(),
    content: content.trim(),
    author: author ? author.trim() : 'Anonymous',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  articles.push(article);

  res.status(201).json({
    success: true,
    message: 'Article created successfully',
    article
  });
});

// PUT /api/articles/:id - Update article
router.put('/:id', (req, res) => {
  const index = articles.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }

  const { title, content, author } = req.body;
  const existing = articles[index];

  articles[index] = {
    ...existing,
    title: title ? title.trim() : existing.title,
    content: content ? content.trim() : existing.content,
    author: author ? author.trim() : existing.author,
    updatedAt: new Date().toISOString()
  };

  res.json({
    success: true,
    message: 'Article updated successfully',
    article: articles[index]
  });
});

// DELETE /api/articles/:id - Delete article
router.delete('/:id', (req, res) => {
  const index = articles.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }

  const deleted = articles.splice(index, 1)[0];

  res.json({
    success: true,
    message: 'Article deleted successfully',
    article: deleted
  });
});

module.exports = router;
