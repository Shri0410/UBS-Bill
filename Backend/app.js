// app.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import qsrRoutes from './routes/qsrRoutes.js';
import foodCourtRoutes from "./routes/foodCourtRoutes.js";
import foodChainRoutes from './routes/foodChainRoutes.js';
import foodTruckRoutes from "./routes/foodTruckRoutes.js";
import icecreamRoutes from "./routes/icecreamRoutes.js";
import juiceryRoutes from "./routes/juiceryRoutes.js";
import bakeryRoutes from "./routes/bakeryRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import cafeRoutes from "./routes/cafeRoutes.js";
import hotelRoutes from './routes/hotelRoutes.js';
import salesRoutes from "./routes/salesRoutes.js";
import b2bRoutes from "./routes/b2bRoutes.js";
import contactRoutes from './routes/contactRoutes.js';
import careerRoutes from "./routes/careerRoutes.js";
import subscriptionRoutes from './routes/subscription.js';
import dataFormRoutes from './routes/dataFormRoutes.js';
import cloudKitchenRoutes from "./routes/cloudKitchenRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());


app.use("/api", enquiryRoutes);
app.use('/api', qsrRoutes);
app.use("/api/book-demo", cloudKitchenRoutes);
app.use("/api/foodcourt", foodCourtRoutes);
app.use('/api/food-chain', foodChainRoutes);
app.use("/api", foodTruckRoutes);
app.use("/api/book-demo/icecream", icecreamRoutes);
app.use("/api/book-demo/juicery", juiceryRoutes);
app.use("/api/bakery", bakeryRoutes);
app.use("/api/restaurant", restaurantRoutes);
app.use("/api/cafe", cafeRoutes);
app.use('/api', hotelRoutes);
app.use("/api/FoodTruck", foodTruckRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api", b2bRoutes);
app.use('/api', contactRoutes);
app.use("/api/career", careerRoutes);
app.use('/api/subscription', subscriptionRoutes);
app.use('/api', dataFormRoutes);
app.use("/api/payment", paymentRoutes);


mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})
.catch((err) => {
  console.error("MongoDB connection failed:", err);
});

