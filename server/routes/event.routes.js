import express from "express";
import {
  createEvent,
  getAllEvents,
  getEvent,
  updateEvent,
  deleteEvent,
  getMyEvents,
} from "../controller/event.controller.js";

import { verifyToken, authorizeRoles } from "../middleware/verifyToken.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// 👥 Everyone (guest, user, organizer, admin) can see all *approved* events
router.get("/getAllEvents", getAllEvents);

// Organizer/Admin can view their own created events
router.get(
  "/mine",
  verifyToken,
  authorizeRoles("organizer", "admin"),
  getMyEvents
);

// 👤 Logged-in users can see event details (guests blocked)
router.get(
  "/:id",
  verifyToken,
  authorizeRoles("user", "organizer", "admin"),
  getEvent
);

// 🧑‍🍳 Organizer/Admin can create/update/delete events
router.post(
  "/createEvent",
  verifyToken,
  authorizeRoles("organizer", "admin"),
  upload.array("images", 5),
  createEvent
);

router.put(
  "/:id",
  verifyToken,
  authorizeRoles("organizer", "admin"),
  updateEvent
);

router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("organizer", "admin"),
  deleteEvent
);



export default router;
