import { Request, Response } from "express";
import { IncDto } from "./purchaseItem.types";
import { incPurchaseItem, decPurchaseItem } from "./purchaseItem.service";

type SessionWithUser = { userId?: string } & { [key: string]: unknown };

const inc = async (req: Request, res: Response) => {
    const { productId } = req.body as IncDto;
    const userId = (req.session as SessionWithUser)?.userId;
    if (!userId) return res.status(401).json({ message: "User not authenticated" });
    try {
        await incPurchaseItem(userId, productId);
        res.json({ message: "Product added to cart" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
const dec = async (req: Request, res: Response) => {
    const { productId } = req.body as IncDto;
    const userId = (req.session as SessionWithUser)?.userId;
    if (!userId) return res.status(401).json({ message: "User not authenticated" });
    try {
        await decPurchaseItem(userId, productId);
        res.json({ message: "Product added to cart" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}



export { inc, dec };