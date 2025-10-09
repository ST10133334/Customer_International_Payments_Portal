import { body, validationResult } from 'express-validator';

export const validateSignup = [
    body('username')
        .notEmpty().withMessage('Username is required')
        .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),

    body('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email address'),

    body('IDNumber')
        .notEmpty().withMessage('ID Number is required')
        .isLength({ min: 13, max: 13 }).withMessage('ID Number must be 13 characters'),

    body('AccountNumber')
        .notEmpty().withMessage('Account Number is required')
        .isLength({ min: 10, max: 10 }).withMessage('Account Number must be 10 characters'),

    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

export const validateLogin = [
  body('username')
    .notEmpty().withMessage('Username is required'),
  body('password')
    .notEmpty().withMessage('Password is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export const validateUserUpdate = [
  body('username')
    .optional()
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email')
    .optional()
    .isEmail().withMessage('Invalid email address'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];