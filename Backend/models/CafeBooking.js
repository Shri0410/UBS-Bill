import mongoose from "mongoose";

const cafeBookingSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  restaurantName: { type: String, required: true },
  email: { type: String, required: true },
  contactNumber: { type: String, required: true },
  restaurantAddress: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const CafeBooking = mongoose.model("CafeBooking", cafeBookingSchema);
export default CafeBooking;
