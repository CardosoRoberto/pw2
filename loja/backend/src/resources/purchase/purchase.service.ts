import { PrismaClient } from "@prisma/client/extension";
import { PurchaseStatus } from "./purchase.constants";
import { Purchase, PurchaseItem } from "@prisma/client";


const prisma = new PrismaClient();

export const getCart = async (userId: string): Promise<Purchase> => {
    let cart = await prisma.purchase.findFirst({
        where: {
            userId,
            status: PurchaseStatus.cart,
        },
    })
    if (!cart) {
        cart = await prisma.purchase.create({
            data: {
                userId,
                status: PurchaseStatus.cart
            },
        })

    }
    return cart;
}

export const getCartItems = async (userId: string): Promise<PurchaseItem[]> => {
    const cart = await getCart(userId)
    return prisma.purschaseItem.findMany({
        where: {
            purchaseId: cart.id,
        },
    })
}
export default { getCart, getCartItems };