import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: [0, "Payment amount must be positive"],
    },
    currency: {
      type: String,
      required: true,
      default: "ZAR",
      uppercase: true,
    },
    paymentMethod: {
      type: String,
      enum: ["card", "paypal", "bank_transfer", "crypto"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    transactionId: {
      type: String,
      unique: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    metadata: {
      type: Object,
    },
  },
  { timestamps: true }
);

// Create the model in db
const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
