import prisma from '../config/database.js';
import { validationResult } from 'express-validator';

export async function getAllReviews(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const bookId = req.query.bookId;
    const userId = req.query.userId;
    const minRating = req.query.minRating ? parseInt(req.query.minRating) : null;

    const where = {};
    
    if (bookId) {
      where.bookId = bookId;
    }

    if (userId) {
      where.userId = userId;
    }

    if (minRating) {
      where.rating = { gte: minRating };
    }

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
            },
          },
          book: {
            select: {
              id: true,
              title: true,
              author: {
                select: {
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },
        },
      }),
      prisma.review.count({ where }),
    ]);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
}

export async function getReviewById(req, res, next) {
  try {
    const { id } = req.params;

    const review = await prisma.review.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
          },
        },
        book: {
          include: {
            author: true,
          },
        },
      },
    });

    if (!review) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Review not found.',
      });
    }

    res.json(review);
  } catch (error) {
    next(error);
  }
}

export async function createReview(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        error: 'Validation error',
        message: 'Invalid input data',
        details: errors.array(),
      });
    }

    const { bookId } = req.body;
    const userId = req.user.id;

    // Check if book exists
    const book = await prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Book not found.',
      });
    }

    // Check if user already reviewed this book
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_bookId: {
          userId,
          bookId,
        },
      },
    });

    if (existingReview) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'You have already reviewed this book.',
      });
    }

    const review = await prisma.review.create({
      data: {
        ...req.body,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
          },
        },
        book: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    res.status(201).json({
      message: 'Review created successfully',
      review,
    });
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({
        error: 'Conflict',
        message: 'You have already reviewed this book.',
      });
    }
    next(error);
  }
}

export async function updateReview(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        error: 'Validation error',
        message: 'Invalid input data',
        details: errors.array(),
      });
    }

    const { id } = req.params;
    const userId = req.user.id;

    // Check if review exists and belongs to user (or user is admin)
    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Review not found.',
      });
    }

    if (review.userId !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You can only update your own reviews.',
      });
    }

    const updatedReview = await prisma.review.update({
      where: { id },
      data: req.body,
      include: {
        user: {
          select: {
            id: true,
            email: true,
          },
        },
        book: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    res.json({
      message: 'Review updated successfully',
      review: updatedReview,
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'Not found',
        message: 'Review not found.',
      });
    }
    next(error);
  }
}

export async function deleteReview(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if review exists and belongs to user (or user is admin)
    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Review not found.',
      });
    }

    if (review.userId !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You can only delete your own reviews.',
      });
    }

    await prisma.review.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'Not found',
        message: 'Review not found.',
      });
    }
    next(error);
  }
}


