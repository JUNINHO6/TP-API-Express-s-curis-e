import express from 'express';
import authRoutes from './authRoutes.js';
import bookRoutes from './bookRoutes.js';
import authorRoutes from './authorRoutes.js';
import reviewRoutes from './reviewRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/books', bookRoutes);
router.use('/authors', authorRoutes);
router.use('/reviews', reviewRoutes);

export default router;


