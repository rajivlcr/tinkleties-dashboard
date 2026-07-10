import mongoose, { Schema, model, models } from "mongoose";

const OrderSchema = new Schema(
  {
    date: {
      type: Date,
      default: Date.now,
    },

    customerName: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    productCategory: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      default: 1,
    },

    sellingPrice: {
      type: Number,
      default: 0,
    },

    shippingCharges: {
      type: Number,
      default: 0,
    },

    advancePaid: {
      type: Number,
      default: 0,
    },

    balanceAmount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

export default models.Order || model("Order", OrderSchema);
