import { asyncHandler } from "../middlewares/asyncHandler.js";
import items from "../models/item.js";

// POST /items → Add a new item
export const addItem = asyncHandler(async (req, res) => {
  try {
    const { name, quantity, price } = req.body;
    if (!name || quantity === undefined || price === undefined) {
      return res
        .status(400)
        .json({ error: "name, quantity and price are required" });
    }

    const item = new items({ name, quantity, price });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /items → Retrieve all items

export const getItems = async (req, res) => {
  try {
    const allItems = await items.find().sort({ createdAt: -1 });
    res.json(allItems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
