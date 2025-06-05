// models/FoodTruck.js
import mongoose from "mongoose";

const foodTruckSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  restaurantName: { type: String, required: true },
  email: { type: String, required: true },
  contactNumber: { type: String, required: true },
  restaurantAddress: { type: String, required: true },
  outletType: { type: String, default: "Food Truck" },
  createdAt: { type: Date, default: Date.now }
});

const FoodTruck = mongoose.model("FoodTruck", foodTruckSchema);
export default FoodTruck;