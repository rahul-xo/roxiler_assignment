import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";

export const validateLogin = [
  body("email").isEmail().withMessage("Invalid email address"),

  body("password").trim().notEmpty().withMessage("Password is required"),

  (req: Request, res: Response, next: NextFunction) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({ errors: error.array() });
    }
    next();
  },
];
