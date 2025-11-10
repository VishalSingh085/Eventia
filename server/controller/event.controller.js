import { Event } from "../model/event.model.js";

//  Create event
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, location, seats, price } = req.body;
    const userId = req.user._id;

    if (!title || !description || !date || !location || !seats || !price) {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }
    let imagePaths = req.files ? req.files.map((file) => file.path) : [];
    const event = new Event({
      title,
      description,
      date,
      location,
      seats,
      price,

      images: imagePaths,
      organizer_id: userId,
      created_by: userId,
    });

    await event.save();

    return res.status(201).json({
      message: "Event created successfully! Pending admin approval.",
      success: true,
      event,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Something went wrong: ${error.message}`,
        success: false,
      });
  }
};

// Get all events
export const getAllEvents = async (req, res) => {
  try {
    const showEvents = await Event.find();
    if (!showEvents.length) {
      return res
        .status(404)
        .json({ message: "No events found", success: false });
    }

    return res.status(200).json({
      message: "Events retrieved successfully!",
      success: true,
      events: showEvents,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Something went wrong: ${error.message}`,
        success: false,
      });
  }
};

// Get single event
export const getEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);
    if (!event) {
      return res
        .status(404)
        .json({ message: "Event not found", success: false });
    }

    return res.status(200).json({
      message: "Event retrieved successfully!",
      success: true,
      event,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Something went wrong: ${error.message}`,
        success: false,
      });
  }
};

// Update event
export const updateEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const updatedEvent = await Event.findByIdAndUpdate(eventId, req.body, {
      new: true,
    });

    if (!updatedEvent) {
      return res
        .status(404)
        .json({ message: "Event not found", success: false });
    }

    return res.status(200).json({
      message: "Event updated successfully!",
      success: true,
      event: updatedEvent,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Something went wrong: ${error.message}`,
        success: false,
      });
  }
};

// Delete event
export const deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const deletedEvent = await Event.findByIdAndDelete(eventId);

    if (!deletedEvent) {
      return res
        .status(404)
        .json({
          message: "Event not found or already deleted",
          success: false,
        });
    }

    return res.status(200).json({
      message: "Event deleted successfully!",
      success: true,
      event: deletedEvent,
    });
  } catch (error) {
    return res
      .status(500)
      .json({
        message: `Something went wrong: ${error.message}`,
        success: false,
      });
  }
};

export const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user.id });
    res.status(200).json({
      success: true,
      message: "My created events fetched successfully!",
      events,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
