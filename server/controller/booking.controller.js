import {Booking} from "../model/booking.model.js";
import {Event} from "../model/event.model.js";
import mongoose from "mongoose";

// ✅ Create Booking
export const createBooking = async (req, res) => {
  try {
    const { event_id, seatsBooked } = req.body;
    const user_id = req.user._id; // get from token


    if (!event_id || !seatsBooked) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    const event = await Event.findById(event_id);
    if (!event || event.status !== "approved") {
      return res.status(404).json({
        message: "Event not found or not approved yet",
        success: false,
      });
    }

    if (seatsBooked > event.seats) {
      return res.status(400).json({
        message: "Not enough seats available",
        success: false,
      });
    }
console.log("req.user:", req.user);
console.log("event:", event);

    const totalPrice = event.price * seatsBooked;

    // Generate ticket ID
 const ticket_id = `TKT-${event._id?.toString().slice(-4)}-${user_id?.toString().slice(-4)}-${Date.now()
  .toString()
  .slice(-4)}`;


    const newBooking = await Booking.create({
      event_id,
      user_id,
      seatsBooked,
      totalPrice,
      ticket_id,
      status: "booked",
      
    });

    // Reduce available seats
    event.seats -= seatsBooked;
    await event.save();

    return res.status(201).json({
      message: "Booking successful!",
      ticket_id,
      booking: newBooking,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Something went wrong: ${error.message}`,
      success: false,
    });
  }
};

// ✅ Get All Bookings (Admin/Organizer)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user_id", "name email")
      .populate("event_id", "title date location");

    if (!bookings.length) {
      return res.status(404).json({
        message: "No bookings found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "All bookings retrieved successfully",
      success: true,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Something went wrong: ${error.message}`,
      success: false,
    });
  }
};

// ✅ Get Booking By ID (User/Admin/Organizer)
export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid booking ID",
        success: false,
      });
    }

    const booking = await Booking.findById(id)
      .populate("event_id", "title date location")
      .populate("user_id", "name email");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
        success: false,
      });
    }

    // ✅ Only admin, organizer, or the owner can see the booking
    if (
      req.user.role !== "admin" &&
      req.user.role !== "organizer" &&
      booking.user_id._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not authorized to view this booking",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Booking retrieved successfully",
      success: true,
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Something went wrong: ${error.message}`,
      success: false,
    });
  }
};

// Get bookings for current user
export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user._id || req.user.userId; // whichever your verifyToken sets
    const bookings = await Booking.find({ user_id: userId })
      .populate("event_id", "title date location price images")
      .populate("user_id", "name email");

    return res.status(200).json({
      message: "User bookings retrieved successfully",
      success: true,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      message: `something went wrong: ${error.message}`,
      success: false,
    });
  }
};


// ✅ Admin Approve or Reject Event
export const updateEventStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // expecting "approved" or "rejected"

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status value. Use 'approved' or 'rejected'.",
        success: false,
      });
    }

    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({
        message: "Event not found",
        success: false,
      });
    }

    event.status = status;
    await event.save();

    return res.status(200).json({
      message: `Event has been ${status} successfully!`,
      success: true,
      event,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Something went wrong: ${error.message}`,
      success: false,
    });
  }
};


// ✅ Cancel Booking (User/Admin)
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id).populate("event_id");
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
        success: false,
      });
    }

   
    if (
      req.user.role !== "admin" &&
      booking.user_id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not authorized to cancel this booking",
        success: false,
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        message: "Booking is already cancelled",
        success: false,
      });
    }

    booking.status = "cancelled";
    await booking.save();

    // ✅ Restore seats
    booking.event_id.seats += booking.seatsBooked;
    await booking.event_id.save();

    return res.status(200).json({
      message: "Booking cancelled successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Something went wrong: ${error.message}`,
      success: false,
    });
  }
};

