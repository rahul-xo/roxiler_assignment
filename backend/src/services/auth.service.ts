import bcrypt from "bcrypt"
import { prisma } from "../config/prisma";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { Role } from "../../generated/prisma/enums";
import { checkPassword } from "../utils/password";
export async function registerUser(name: string, email: string, address: string, password: string): Promise<any> {

    const hashedPassword= await bcrypt.hash(password,10);
    const user = await prisma.user.create({
        data:{
            name,
            email,
            address,
            password:hashedPassword
        },
        omit: { password: true } 
    });
    return user;
}

export function generateToken(user: {id:number;role:Role} ): string{
    const token= jwt.sign({ userId: user.id,role:user.role}, process.env.JWT_SECRET as string, { expiresIn: '7d' });
    return token;
}


export async function loginUser(email:string,password:string){
        const isUser=await prisma.user.findUnique({
            where:{email}
        })
        if(!isUser || !(await checkPassword(password,isUser.password))){
            throw new Error("INVALID_CREDENTIALS");
        }
    const safeUser = {
  id: isUser.id,
  name: isUser.name,
  email: isUser.email,
  address: isUser.address,
  role: isUser.role,
};
return safeUser;
}