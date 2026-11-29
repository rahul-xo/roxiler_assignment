import "dotenv/config"
import { prisma } from "../src/config/prisma"
import { hashPassword } from "../src/utils/password"

async function main() {
    const existingUser = await prisma.user.findUnique({
        where: { email: "admin@test.com" }
    })
    if (existingUser) {
        console.log("Admin already exists")
        return
    }

    const hashedPassword = await hashPassword("Admin@1234")
    await prisma.user.create({
        data: {
            name: "System Administrator Account",
            email: "admin@test.com",
            address: "Head Office, Pune, Maharashtra",
            password: hashedPassword,
            role: "ADMIN"
        }
    })
    console.log("Admin user created successfully")
}

main()
    .catch((error) => {
        console.log(`seed failed : ${error}`)
    })
    .finally(() => {
        prisma.$disconnect()
    })
