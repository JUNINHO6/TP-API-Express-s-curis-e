import express from 'express';
import {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/reviewController.js';
import { createReviewValidator, updateReviewValidator } from '../validators/reviewValidator.js';
import { auth } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllReviews);
router.get('/:id', getReviewById);

// Protected routes (authenticated users)
router.post('/', auth, createReviewValidator, createReview);
router.put('/:id', auth, updateReviewValidator, updateReview);
router.delete('/:id', auth, deleteReview);

export default router;


