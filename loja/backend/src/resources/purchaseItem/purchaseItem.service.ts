import { PrismaClient } from "@prisma/client/extension";
import { getCart } from "../purchase/purchase.service";


const prisma = new PrismaClient();
export const incPurchaseItem = async (userId: string, productId: string) => {
    const cart = await getCart(userId);
    const purchaseItem = await prisma.purchaseItem.findFirst({
        where: {
            purchaseId: cart.id,
            productId,
        },
    })
    if (!purchaseItem) {
        return prisma.purchaseItem.create({
            data: {
                purchaseId: cart.id,
                productId,
                quantity: 1
            },
        })
    } else {
        return prisma.purchaseItem.update({
            where: {
                id: purchaseItem.id,
            },
            data: {
                quantity: { increment: 1 },
            },
        })
    }
}

export const decPurchaseItem = async (userId: string, productId: string) => {
    const cart = await getCart(userId);
    const purchaseItem = await prisma.purchaseItem.findFirst({
        where: { purchaseId: cart.id, productId },
    })
    if (!purchaseItem) throw new Error("Purchase item not found");
    if (purchaseItem.quantity === 1) {
        return prisma.purchaseItem.delete({
            where: { id: purchaseItem.id },
        })
    } else {
        return prisma.purchaseItem.update({
            where: { id: purchaseItem.id },
            data: { quantity: { decrement: 1 } },
        })
    }
}