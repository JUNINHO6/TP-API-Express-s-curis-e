import express from 'express';
import {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} from '../controllers/authorController.js';
import { createAuthorValidator, updateAuthorValidator } from '../validators/authorValidator.js';
import { auth } from '../middlewares/auth.js';
import { requireRole } from '../middlewares/roles.js';

const router = express.Router();

// Public routes
router.get('/', getAllAuthors);
router.get('/:id', getAuthorById);

// Protected routes
router.post('/', auth, requireRole('ADMIN'), createAuthorValidator, createAuthor);
router.put('/:id', auth, requireRole('ADMIN'), updateAuthorValidator, updateAuthor);
router.delete('/:id', auth, requireRole('ADMIN'), deleteAuthor);

export default router;


