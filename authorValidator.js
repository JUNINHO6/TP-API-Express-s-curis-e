import { body } from 'express-validator';

export const createAuthorValidator = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 1, max: 100 })
    .withMessage('First name must be between 1 and 100 characters'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 1, max: 100 })
    .withMessage('Last name must be between 1 and 100 characters'),
  body('biography')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Biography must not exceed 2000 characters'),
  body('birthDate')
    .optional()
    .isISO8601()
    .withMessage('Birth date must be a valid ISO 8601 date'),
  body('nationality')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Nationality must not exceed 100 characters'),
];

export const updateAuthorValidator = [
  body('firstName')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('First name cannot be empty')
    .isLength({ min: 1, max: 100 })
    .withMessage('First name must be between 1 and 100 characters'),
  body('lastName')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Last name cannot be empty')
    .isLength({ min: 1, max: 100 })
    .withMessage('Last name must be between 1 and 100 characters'),
  body('biography')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Biography must not exceed 2000 characters'),
  body('birthDate')
    .optional()
    .isISO8601()
    .withMessage('Birth date must be a valid ISO 8601 date'),
  body('nationality')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Nationality must not exceed 100 characters'),
];


