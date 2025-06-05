// models/Contact.js
import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  restaurantName: String,
  ownerName: String,
  email: String,
  countryCode: String,
  ownerMobile: String,
  city: String,
  address: String,
}, { timestamps: true });

const Contact = mongoose.model('Contact', contactSchema);


export default Contact;
