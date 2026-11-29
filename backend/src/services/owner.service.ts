import { prisma } from "../config/prisma";

export async function getDashboard(userId: number, query: any) {
    const store = await prisma.store.findUnique({
        where: { ownerId: userId },
        include: {
            ratings: {
                include: {
                    user: { select: { id: true, name: true, email: true } }
                }
            }
        }
    });
    if (!store) {
        throw new Error("OWNER_NO_STORE");
    }

    let averageRating: number | null = null;
    if (store.ratings.length > 0) {
        const sum = store.ratings.reduce((total: number, item: any) => total + item.value, 0);
        averageRating = Math.round((sum / store.ratings.length) * 10) / 10;
    }

    const raters = store.ratings.map((item: any) => ({
        userId: item.user.id,
        name: item.user.name,
        email: item.user.email,
        rating: item.value,
        date: item.updatedAt
    }));

    const sortable = ["name", "email", "rating", "date"];
    let sortBy = query.sortBy;
    if (!sortable.includes(sortBy)) sortBy = "date";
    let order = query.order;
    if (order !== "asc" && order !== "desc") order = "desc";

    raters.sort((a: any, b: any) => {
        const av = a[sortBy];
        const bv = b[sortBy];
        if (av < bv) {
            if (order === "desc") return 1;
            return -1;
        }
        if (av > bv) {
            if (order === "desc") return -1;
            return 1;
        }
        return 0;
    });

    return {
        storeName: store.name,
        averageRating,
        totalRatings: store.ratings.length,
        raters
    };
}
