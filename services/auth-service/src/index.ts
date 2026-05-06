import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";
import orderRoutes from "./routes/orderRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 pakai routes
app.use(authRoutes);
app.use(productRoutes);
app.use(orderRoutes);

app.get("/", (req, res) => {
  res.send("Auth service running");
});

// 🔥 INI YANG PALING PENTING
app.listen(3000, () => {
  console.log("Auth service running on port 3000");
});