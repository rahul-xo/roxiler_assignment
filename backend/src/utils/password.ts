import bcrypt from 'bcrypt';

export function checkPassword(password:string,hashedPassword:string):Promise<boolean>{
    return bcrypt.compare(password,hashedPassword);
}

export function hashPassword(password:string):Promise<string>{
    return bcrypt.hash(password,10);
}