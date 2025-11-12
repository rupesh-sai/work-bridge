import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, lowercase: true },
    website: { type: String },
    location: {
      country: { type: String, enum: ["india", "outsideIndia"] },
      city: String,
      state: String,
    },
  },
  { timestamps: true }
);

const Company = mongoose.model("Company", companySchema);
export default Company;
