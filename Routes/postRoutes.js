import { Router } from "express";
import { addItem, getItems } from "../controllers/itemController.js";

const router = Router();

router.post("/", addItem);
router.get("/", getItems);

export default router;
