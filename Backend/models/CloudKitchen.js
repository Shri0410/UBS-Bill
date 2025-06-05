import mongoose from "mongoose";

const cloudKitchenSchema = new mongoose.Schema({
  ownerName: {
    type: String,
    required: true
  },
  restaurantName: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  restaurantAddress: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("CloudKitchen", cloudKitchenSchema);