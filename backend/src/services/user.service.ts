import bcrypt from "bcrypt"
import { prisma } from "../config/prisma";
import { Role } from "../../generated/prisma/enums";
import { hashPassword } from "../utils/password";

export async function createUser(name: string, email: string, address: string, password: string, role: Role) {
    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
        data: {
            name,
            email,
            address,
            password: hashedPassword,
            role
        },
        omit: { password: true }
    });
    return user;
}
