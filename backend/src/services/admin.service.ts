import { prisma } from "../config/prisma";

export async function getDashboardStats() {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();
    return { totalUsers, totalStores, totalRatings };
}

export async function listUsers(query: any) {
    const where: any = {};
    if (query.name) where.name = { contains: query.name, mode: "insensitive" };
    if (query.email) where.email = { contains: query.email, mode: "insensitive" };
    if (query.address) where.address = { contains: query.address, mode: "insensitive" };
    if (query.role) where.role = query.role;

    const sortable = ["name", "email", "address", "role"];
    let sortBy = query.sortBy;
    if (!sortable.includes(sortBy)) sortBy = "name";
    let order = query.order;
    if (order !== "asc" && order !== "desc") order = "asc";

    const users = await prisma.user.findMany({
        where,
        orderBy: { [sortBy]: order },
        omit: { password: true }
    });
    return users;
}

export async function listStores(query: any) {
    const where: any = {};
    if (query.name) where.name = { contains: query.name, mode: "insensitive" };
    if (query.email) where.email = { contains: query.email, mode: "insensitive" };
    if (query.address) where.address = { contains: query.address, mode: "insensitive" };

    const sortable = ["name", "email", "address", "rating"];
    let sortBy = query.sortBy;
    if (!sortable.includes(sortBy)) sortBy = "name";
    let order = query.order;
    if (order !== "asc" && order !== "desc") order = "asc";

    let orderBy: any = undefined;
    if (sortBy !== "rating") {
        orderBy = { [sortBy]: order };
    }

    const stores = await prisma.store.findMany({
        where,
        orderBy,
        include: { ratings: { select: { value: true } } }
    });

    const list = stores.map((store: any) => {
        let rating: number | null = null;
        if (store.ratings.length > 0) {
            const sum = store.ratings.reduce((total: number, item: any) => total + item.value, 0);
            rating = Math.round((sum / store.ratings.length) * 10) / 10;
        }
        return {
            id: store.id,
            name: store.name,
            email: store.email,
            address: store.address,
            rating
        };
    });

    if (sortBy === "rating") {
        list.sort((a: any, b: any) => {
            const av = a.rating === null ? -1 : a.rating;
            const bv = b.rating === null ? -1 : b.rating;
            if (order === "desc") return bv - av;
            return av - bv;
        });
    }
    return list;
}

export async function getUserDetails(id: number) {
    const user = await prisma.user.findUnique({
        where: { id },
        omit: { password: true }
    });
    if (!user) return null;

    const result: any = {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role
    };

    if (user.role === "STORE_OWNER") {
        const store = await prisma.store.findUnique({
            where: { ownerId: user.id },
            include: { ratings: { select: { value: true } } }
        });
        let rating: number | null = null;
        if (store && store.ratings.length > 0) {
            const sum = store.ratings.reduce((total: number, item: any) => total + item.value, 0);
            rating = Math.round((sum / store.ratings.length) * 10) / 10;
        }
        result.rating = rating;
    }
    return result;
}
