import mongoose from "mongoose";

const HotelManagementSchema = new mongoose.Schema({
  restaurantName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String, required: true },
  ownerName: { type: String, required: true },
  restaurantAddress: { type: String, required: true },
  outletType: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const HotelManagement = mongoose.model("HotelManagement", HotelManagementSchema);

export default HotelManagement;