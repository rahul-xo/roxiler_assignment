import { Request,Response,NextFunction } from "express";
import { body, validationResult } from 'express-validator';
import { prisma } from "../config/prisma";

export const validateRegister =[
    body('name').trim().isLength({min:20,max:60}).withMessage('Name must be between 20 and 60 characters'),

    body('email').isEmail().withMessage('Invalid email address').custom(async (email)=>{
        const userExist=await prisma.user.findUnique({where:{email}});
        if(userExist) throw new Error('Email already in use');
    }),

    body('address').trim()
    .isLength({min:20,max:400})
    .withMessage('Address must be between 20 and 400 characters'),

    body("password")
    .trim()
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters")
    .matches(/[A-Z]/)
    .withMessage("Password must include at least one uppercase letter")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must include at least one special character"),

    (req:Request,res:Response,next:NextFunction)=>{
        const error=validationResult(req);
        if(!error.isEmpty()){
            return res.status(400).json({errors:error.array()});
        }
        next();
    }
]; 