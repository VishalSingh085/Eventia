import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid"; // for unique IDs

const bookingSchema = new mongoose.Schema(
  {
    ticket_id: {
      type: String,
      unique: true,
      default: function () {
        // Custom readable format
        return `EVT-${Date.now()}-${uuidv4().slice(0, 6).toUpperCase()}`;
      },
    },
    event_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    seatsBooked: {
      type: Number,
      required: true,
      min: 1,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending","booked", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);

