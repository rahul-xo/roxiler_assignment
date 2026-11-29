import bcrypt from 'bcrypt';

export function checkPassword(password:string,hashedPassword:string):Promise<boolean>{
    return bcrypt.compare(password,hashedPassword);
}