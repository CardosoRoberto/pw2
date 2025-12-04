import { PurchaseItem } from "@prisma/client";


export type IncDto = Pick<PurchaseItem, "productId">
export type DecDto = Pick<PurchaseItem, "productId">

export interface PurchaseItemDto {
    id: string;
    purchaseId: string;
    productId: string;
    quantity: number;
    createdAt?: Date;
    updatedAt?: Date;
}
