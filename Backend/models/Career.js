import mongoose from "mongoose";

const careerSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  mobile: String,
  email: String,
  currentAddress: String,
  permanentAddress: String,
  jobRole: String,
  coverLetter: String,
  resumePath: String,
});

const Career = mongoose.model("Career", careerSchema);
export default Career;
    