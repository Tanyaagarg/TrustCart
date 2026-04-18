// routes/reviews.js - Review CRUD + ML spam detection
const express = require('express');
const router = express.Router();
const axios = require('axios');
const Review = require('../models/Review');
const Product = require('../models/Product');
const authMiddleware = require('../middleware/auth');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

// Helper: call ML service to classify review text
async function classifyReview(text) {
  try {
    const response = await axios.post(
      `${ML_SERVICE_URL}/predict`,
      { text },
      { timeout: 5000 }
    );
    return {
      isSpam: response.data.prediction === 'spam',
      spamScore: response.data.spam_probability || 0,
    };
  } catch (err) {
    // If ML service is down, default to not spam (fail open)
    console.warn('⚠️  ML service unavailable, defaulting isSpam=false:', err.message);
    return { isSpam: false, spamScore: 0 };
  }
}

// ─── GET /api/reviews/product/:productId ─────────────────────────────────────
// Get all reviews for a product (split into genuine + spam)
router.get('/product/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    const genuine = reviews.filter((r) => !r.isSpam);
    const spam = reviews.filter((r) => r.isSpam);

    // Compute average rating from genuine reviews only
    const avgRating =
      genuine.length > 0
        ? (genuine.reduce((sum, r) => sum + r.rating, 0) / genuine.length).toFixed(1)
        : null;

    res.json({ genuine, spam, avgRating, totalReviews: reviews.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ─── POST /api/reviews ────────────────────────────────────────────────────────
// Submit a new review (protected route)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { text, rating, productId } = req.body;

    // Validation
    if (!text || !rating || !productId) {
      return res.status(400).json({ message: 'text, rating, and productId are required.' });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    // 🤖 Call ML service for spam detection
    const { isSpam, spamScore } = await classifyReview(text);

    // Save review to DB
    const review = await Review.create({
      text,
      rating,
      productId,
      userId: req.user.id,
      isSpam,
      spamScore,
    });

    // Populate user info before returning
    await review.populate('userId', 'name email');

    res.status(201).json({
      review,
      spamDetected: isSpam,
      message: isSpam
        ? 'Review submitted but flagged as spam.'
        : 'Review submitted successfully!',
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ─── DELETE /api/reviews/:id ──────────────────────────────────────────────────
// Delete own review (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found.' });

    // Only the author can delete
    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this review.' });
    }

    await review.deleteOne();
    res.json({ message: 'Review deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
