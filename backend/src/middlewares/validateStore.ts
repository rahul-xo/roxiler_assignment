import { Request,Response,NextFunction } from "express";
import { body, validationResult } from 'express-validator';

export const validateStore =[
    body('name').trim().isLength({min:20,max:60}).withMessage('Name must be between 20 and 60 characters'),

    body('email').isEmail().withMessage('Invalid email address'),

    body('address').trim()
    .isLength({max:400})
    .withMessage('Address must be max 400 characters'),

    body('ownerId').isInt().withMessage('ownerId must be a number').toInt(),

    (req:Request,res:Response,next:NextFunction)=>{
        const error=validationResult(req);
        if(!error.isEmpty()){
            return res.status(400).json({errors:error.array()});
        }
        next();
    }
];
