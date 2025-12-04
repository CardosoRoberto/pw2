import { Router } from "express";
import * as purchaseItemController from "./purchaseItem.controller";


const router = Router();

router.post("/inc", purchaseItemController.inc);
router.post("/dec", purchaseItemController.dec);

export default router;