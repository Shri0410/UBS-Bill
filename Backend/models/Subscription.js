import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  phone: { type: String, unique: true, required: true },
  planType: { type: String, required: true },
  subscriptionId: { type: String, unique: true },
  status: { type: String, enum: ['active', 'deactivated'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;
