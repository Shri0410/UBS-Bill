import mongoose from 'mongoose';

const qsrFormSchema = new mongoose.Schema({
  ownerName: String,
  restaurantName: String,
  email: String,
  contactNumber: String,
  restaurantAddress: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const QsrForm = mongoose.model('QsrForm', qsrFormSchema);
export default QsrForm;
