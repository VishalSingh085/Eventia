import request from "supertest";
import app from "../index.js";
import mongoose from "mongoose";

describe("Event Routes", () => {
  let createdEventId;

  it("should return all events", async () => {
    const res = await request(app).get("/event");
    expect(res.statusCode).toBe(200);
    expect(res.body.events).toBeDefined();
  });

  it("should create a new event", async () => {
    const res = await request(app)
      .post("/event/create")
      .send({
        title: "Test Event",
        description: "Testing",
        date: "2025-12-31",
        location: "City",
        seats: 50,
        price: 10
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.event.title).toBe("Test Event");
    createdEventId = res.body.event._id;
  });

  it("should return single event by ID", async () => {
    const res = await request(app).get(`/event/${createdEventId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.event._id).toBe(createdEventId);
  });
});

// ✅ Close DB connection after all tests
afterAll(async () => {
  await mongoose.connection.dropDatabase(); // optional: clear test DB
  await mongoose.connection.close();
});
