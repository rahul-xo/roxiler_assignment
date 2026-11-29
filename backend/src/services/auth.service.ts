import { prisma } from "../config/prisma";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { Role } from "../../generated/prisma/enums";
import { checkPassword, hashPassword } from "../utils/password";
import { createUser } from "./user.service";
export async function registerUser(name: string, email: string, address: string, password: string): Promise<any> {

    const user = await createUser(name, email, address, password, "USER");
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

export async function changePassword(userId:number,oldPassword:string,newPassword:string){
    const user=await prisma.user.findUnique({
        where:{id:userId}
    })
    if(!user || !(await checkPassword(oldPassword,user.password))){
        throw new Error("INVALID_CREDENTIALS");
    }
    const hashedPassword=await hashPassword(newPassword);
    await prisma.user.update({
        where:{id:userId},
        data:{password:hashedPassword}
    });
}