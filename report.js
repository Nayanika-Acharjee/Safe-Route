import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  location: {
    type: { type: String, default: "Point" },
    coordinates: [Number], // [longitude, latitude]
  },
  description: String,
  severity: { type: Number, min: 1, max: 5 },
  createdAt: { type: Date, default: Date.now }
});

reportSchema.index({ location: "2dsphere" });

export default mongoose.model("Report", reportSchema);
