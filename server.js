import express from "express";
import { configDotenv } from "dotenv";
import connectDatabase from "./config/database.js";
import itemRoutes from "./Routes/postRoutes.js";
import item from "./models/item.js";

configDotenv();
connectDatabase();

const app = express();

app.use(express.json());

// Routes
app.use("/items", itemRoutes);

// log request method & URL
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("Inventory API is Running");
});

app.get("/health", (req, res) => {
  res.json({ status: "Server is running" });
});

// error middleware
app.use((error, req, res, next) => {
  console.log(error.stack);
  res.status(500).json({ error: error.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
