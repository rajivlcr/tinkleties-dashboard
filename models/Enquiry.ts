import mongoose, { Schema } from "mongoose";

const EnquirySchema = new Schema(
  {
    date: {
      type: Date,
      default: Date.now,
    },

    customerName: String,

    phoneNumber: String,

    source: String,

    product: String,

    requirement: String,

    quotedAmount: {
      type: Number,
      default: 0,
    },

    followUpDate: Date,

    status: {
      type: String,
      default: "New",
    },

    notes: String,
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Enquiry ||
  mongoose.model("Enquiry", EnquirySchema);
