import express from 'express';
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from '../controllers/bookController.js';
import { createBookValidator, updateBookValidator } from '../validators/bookValidator.js';
import { auth } from '../middlewares/auth.js';
import { requireRole } from '../middlewares/roles.js';

const router = express.Router();

// Public routes
router.get('/', getAllBooks);
router.get('/:id', getBookById);

// Protected routes
router.post('/', auth, requireRole('ADMIN'), createBookValidator, createBook);
router.put('/:id', auth, requireRole('ADMIN'), updateBookValidator, updateBook);
router.delete('/:id', auth, requireRole('ADMIN'), deleteBook);

export default router;


