import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";

export const validateChangePassword = [
  body("newPassword")
    .trim()
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters")
    .matches(/[A-Z]/)
    .withMessage("Password must include at least one uppercase letter")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must include at least one special character"),

  (req: Request, res: Response, next: NextFunction) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({ errors: error.array() });
    }
    next();
  },
];
