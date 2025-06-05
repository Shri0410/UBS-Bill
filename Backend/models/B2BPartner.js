import mongoose from "mongoose";

const B2BPartnerSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  companyName: { type: String, required: true },
  companyAddress: { type: String, required: true },
  companyLocation: { type: String, required: true },
  companyEmail: { type: String, required: true },
  officialNumber: { type: String, required: true },
  attachmentLink: { type: String, required: true },
  partnershipGoals: { type: String },
}, { timestamps: true });

const B2BPartner = mongoose.model("B2BPartner", B2BPartnerSchema);
export default B2BPartner;
