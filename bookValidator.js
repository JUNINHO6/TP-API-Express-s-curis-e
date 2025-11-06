import { body } from 'express-validator';

export const createBookValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  body('isbn')
    .optional()
    .trim()
    .matches(/^(?:\d{10}|\d{13})?$/)
    .withMessage('ISBN must be 10 or 13 digits'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('publishedAt')
    .optional()
    .isISO8601()
    .withMessage('Published date must be a valid ISO 8601 date'),
  body('pages')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Pages must be a positive integer'),
  body('language')
    .optional()
    .trim()
    .isLength({ min: 2, max: 10 })
    .withMessage('Language must be between 2 and 10 characters'),
  body('authorId')
    .notEmpty()
    .withMessage('Author ID is required')
    .isUUID()
    .withMessage('Author ID must be a valid UUID'),
];

export const updateBookValidator = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  body('isbn')
    .optional()
    .trim()
    .matches(/^(?:\d{10}|\d{13})?$/)
    .withMessage('ISBN must be 10 or 13 digits'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('publishedAt')
    .optional()
    .isISO8601()
    .withMessage('Published date must be a valid ISO 8601 date'),
  body('pages')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Pages must be a positive integer'),
  body('language')
    .optional()
    .trim()
    .isLength({ min: 2, max: 10 })
    .withMessage('Language must be between 2 and 10 characters'),
  body('authorId')
    .optional()
    .isUUID()
    .withMessage('Author ID must be a valid UUID'),
];


