const express = require('express');
const { dbAll, dbGet, dbRun } = require('../database/database');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Task 5: Get book Review
router.get('/book/:bookId', async (req, res) => {
  try {
    const { bookId } = req.params;
    
    // Verify book exists
    const book = await dbGet('SELECT * FROM books WHERE id = ?', [bookId]);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    // Get all reviews for the book with user information
    const reviews = await dbAll(
      `SELECT r.*, u.username 
       FROM reviews r 
       JOIN users u ON r.user_id = u.id 
       WHERE r.book_id = ? 
       ORDER BY r.created_at DESC`,
      [bookId]
    );
    
    res.json({
      message: 'Reviews retrieved successfully',
      book: {
        id: book.id,
        title: book.title,
        author: book.author
      },
      count: reviews.length,
      reviews
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 8: Add/Modify a book review (Protected route)
router.post('/book/:bookId', authenticate, async (req, res) => {
  try {
    const { bookId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.userId;
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    // Verify book exists
    const book = await dbGet('SELECT * FROM books WHERE id = ?', [bookId]);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    // Check if review already exists
    const existingReview = await dbGet(
      'SELECT * FROM reviews WHERE book_id = ? AND user_id = ?',
      [bookId, userId]
    );
    
    if (existingReview) {
      // Update existing review
      await dbRun(
        `UPDATE reviews 
         SET rating = ?, comment = ?, updated_at = CURRENT_TIMESTAMP 
         WHERE id = ?`,
        [rating, comment || null, existingReview.id]
      );
      
      const updatedReview = await dbGet('SELECT * FROM reviews WHERE id = ?', [existingReview.id]);
      
      res.json({
        message: 'Review updated successfully',
        review: updatedReview
      });
    } else {
      // Create new review
      const result = await dbRun(
        `INSERT INTO reviews (book_id, user_id, rating, comment) 
         VALUES (?, ?, ?, ?)`,
        [bookId, userId, rating, comment || null]
      );
      
      const newReview = await dbGet('SELECT * FROM reviews WHERE id = ?', [result.id]);
      
      res.status(201).json({
        message: 'Review added successfully',
        review: newReview
      });
    }
  } catch (error) {
    console.error('Error adding/updating review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 9: Delete book review added by that particular user (Protected route)
router.delete('/:reviewId', authenticate, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.userId;
    
    // Check if review exists and belongs to the user
    const review = await dbGet('SELECT * FROM reviews WHERE id = ? AND user_id = ?', [reviewId, userId]);
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found or you do not have permission to delete it' });
    }
    
    // Delete the review
    await dbRun('DELETE FROM reviews WHERE id = ?', [reviewId]);
    
    res.json({
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

