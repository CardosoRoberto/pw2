import { Request, Response } from 'express';
import { getCartItems } from './purchase.service';

const cart = async (req: Request, res: Response) => {
    type SessionWithUser = { userId?: string | string };
    const userId = (req.session as SessionWithUser).userId;
    if (!userId) return res.status(401).json({ message: "User not authenticated" });
    try {
        const userCart = await getCartItems(userId);
        res.status(200).json(userCart);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export default { cart };