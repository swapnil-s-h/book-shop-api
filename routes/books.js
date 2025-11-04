const express = require('express');
const { dbAll, dbGet } = require('../database/database');

const router = express.Router();

// Task 1: Get the book list available in the shop
router.get('/', async (req, res) => {
  try {
    const books = await dbAll('SELECT * FROM books ORDER BY title');
    res.json({
      message: 'Books retrieved successfully',
      count: books.length,
      books
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 2: Get the books based on ISBN
router.get('/isbn/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;
    const book = await dbGet('SELECT * FROM books WHERE isbn = ?', [isbn]);
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found with the given ISBN' });
    }
    
    res.json({
      message: 'Book retrieved successfully',
      book
    });
  } catch (error) {
    console.error('Error fetching book by ISBN:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 3: Get all books by Author
router.get('/author/:author', async (req, res) => {
  try {
    const { author } = req.params;
    const books = await dbAll(
      'SELECT * FROM books WHERE author LIKE ? ORDER BY title',
      [`%${author}%`]
    );
    
    if (books.length === 0) {
      return res.status(404).json({ error: 'No books found for the given author' });
    }
    
    res.json({
      message: 'Books retrieved successfully',
      count: books.length,
      author,
      books
    });
  } catch (error) {
    console.error('Error fetching books by author:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 4: Get all books based on Title
router.get('/title/:title', async (req, res) => {
  try {
    const { title } = req.params;
    const books = await dbAll(
      'SELECT * FROM books WHERE title LIKE ? ORDER BY title',
      [`%${title}%`]
    );
    
    if (books.length === 0) {
      return res.status(404).json({ error: 'No books found with the given title' });
    }
    
    res.json({
      message: 'Books retrieved successfully',
      count: books.length,
      searchTitle: title,
      books
    });
  } catch (error) {
    console.error('Error fetching books by title:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

