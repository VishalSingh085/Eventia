// tests/bookingFlow.test.js
import mongoose from "mongoose";
import request from "supertest";
import dotenv from "dotenv";
import app from "../index.js"; // make sure this points to your Express app

dotenv.config({ path: ".env.test" }); // use test env

let token; // to store user JWT

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }
});

afterAll(async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.db.dropDatabase();
    }
  } catch (err) {
    console.error("⚠️ Error dropping DB:", err.message);
  } finally {
    await mongoose.disconnect();
  }
});


describe("Booking Flow - Integration Test", () => {
  it("User should register successfully", async () => {
    const res = await request(app).post("/auth/register").send({
      name: "Test User",
      email: "testuser@example.com",
      password: "password123",
      role: "user",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.user).toBeDefined();
  });

  it("User should login successfully", async () => {
    const res = await request(app).post("/auth/login").send({
      email: "testuser@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();

    token = res.body.token; // save token for booking
  });

  it("User should book an event", async () => {
    // Create an event first
    const eventRes = await request(app)
      .post("/event/create")
      .send({
        title: "Test Event",
        description: "Testing booking",
        date: "2025-12-25",
        location: "City",
        seats: 100,
        price: 10,
      });

    expect(eventRes.statusCode).toBe(201);
    const eventId = eventRes.body.event._id;

    // Book the event
    const bookingRes = await request(app)
      .post("/booking/create")
      .set("Authorization", `Bearer ${token}`)
      .send({ eventId });

    expect(bookingRes.statusCode).toBe(201);
    expect(bookingRes.body.booking).toBeDefined();
    expect(bookingRes.body.booking.event).toBe(eventId);
  });
});
