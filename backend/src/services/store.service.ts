import { prisma } from "../config/prisma";

export async function createStore(name: string, email: string, address: string, ownerId: number) {
    const owner = await prisma.user.findUnique({
        where: { id: ownerId }
    });
    if (!owner || owner.role !== "STORE_OWNER") {
        throw new Error("OWNER_NOT_STORE_OWNER");
    }
    const existingStore = await prisma.store.findUnique({
        where: { ownerId }
    });
    if (existingStore) {
        throw new Error("OWNER_ALREADY_HAS_STORE");
    }
    const store = await prisma.store.create({
        data: {
            name,
            email,
            address,
            ownerId
        }
    });
    return store;
}

export async function listStores(userId: number, query: any) {
    const where: any = {};
    if (query.search) {
        where.OR = [
            { name: { contains: query.search, mode: "insensitive" } },
            { address: { contains: query.search, mode: "insensitive" } }
        ];
    }

    const sortable = ["name", "address", "rating"];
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
        include: { ratings: { select: { value: true, userId: true } } }
    });

    const list = stores.map((store: any) => {
        let overallRating: number | null = null;
        if (store.ratings.length > 0) {
            const sum = store.ratings.reduce((total: number, item: any) => total + item.value, 0);
            overallRating = Math.round((sum / store.ratings.length) * 10) / 10;
        }
        const myRatingObj = store.ratings.find((item: any) => item.userId === userId);
        const myRating = myRatingObj ? myRatingObj.value : null;
        return {
            id: store.id,
            name: store.name,
            address: store.address,
            overallRating,
            myRating
        };
    });

    if (sortBy === "rating") {
        list.sort((a: any, b: any) => {
            const av = a.overallRating === null ? -1 : a.overallRating;
            const bv = b.overallRating === null ? -1 : b.overallRating;
            if (order === "desc") return bv - av;
            return av - bv;
        });
    }
    return list;
}

export async function submitRating(userId: number, storeId: number, value: number) {
    const store = await prisma.store.findUnique({
        where: { id: storeId }
    });
    if (!store) {
        throw new Error("STORE_NOT_FOUND");
    }
    const rating = await prisma.rating.upsert({
        where: { userId_storeId: { userId, storeId } },
        update: { value },
        create: { userId, storeId, value }
    });
    return rating;
}
