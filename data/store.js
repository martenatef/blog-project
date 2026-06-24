// Simple in-memory data store (simulates a database)

const articles = [
  {
    id: '1',
    title: 'Welcome to My Blog',
    content: 'This is my first blog post. Excited to share my thoughts!',
    author: 'Marten',
    createdAt: new Date('2025-01-01').toISOString(),
    updatedAt: new Date('2025-01-01').toISOString()
  },
  {
    id: '2',
    title: 'Building REST APIs with Node.js',
    content: 'In this post we explore how to build clean and scalable REST APIs using Express.js.',
    author: 'Marten',
    createdAt: new Date('2025-01-15').toISOString(),
    updatedAt: new Date('2025-01-15').toISOString()
  }
];

const users = [];

module.exports = { articles, users };
