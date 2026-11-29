import { Request,Response,NextFunction } from "express";
import { body, validationResult } from 'express-validator';

export const validateRating =[
    body('value').isInt({min:1,max:5}).withMessage('Rating must be a whole number from 1 to 5').toInt(),

    (req:Request,res:Response,next:NextFunction)=>{
        const error=validationResult(req);
        if(!error.isEmpty()){
            return res.status(400).json({errors:error.array()});
        }
        next();
    }
];
