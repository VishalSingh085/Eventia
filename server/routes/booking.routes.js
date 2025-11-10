import express from "express";
import {
  createBooking,
  getAllBookings,
  getBookingById,
  cancelBooking,updateEventStatus,
  getMyBookings
} from "../controller/booking.controller.js";
import { verifyToken, authorizeRoles } from "../middleware/verifyToken.js";

const router = express.Router();

// ✅ Routes
router.get("/mine", verifyToken, authorizeRoles("user", "organizer", "admin"), getMyBookings);
router.post("/create", verifyToken, authorizeRoles("user", "organizer", "admin"), createBooking);
router.get("/all", verifyToken, authorizeRoles("admin", "organizer"), getAllBookings);
router.get("/:id", verifyToken, authorizeRoles("user", "admin", "organizer"), getBookingById);
router.put("/cancel/:id", verifyToken, authorizeRoles("user","organizer", "admin"), cancelBooking);
router.put("/status/:id", verifyToken,authorizeRoles("admin") , updateEventStatus);

export default router;
