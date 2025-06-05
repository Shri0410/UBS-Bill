import mongoose from 'mongoose';

const dataFormSchema = new mongoose.Schema({
  owner: String,
  restaurant: String,
  email: String,
  mobile: String,
  address: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const DataForm = mongoose.model('DataForm', dataFormSchema);

export default DataForm;