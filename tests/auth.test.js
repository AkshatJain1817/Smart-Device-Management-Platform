import request from "supertest";
import app from "../server.js";
import mongoose from "mongoose";

beforeAll(async () => {
  // use existing DB connection from server.js
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("Auth API", () => {
  const user = {
    name: "test user",
    email: "test@example.com",
    password: "testpassword",
    role: "user",
  };

  test("Signup should return 201", async () => {
    const res = await request(app).post("/api/auth/signup").send(user);
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  test("Signup with existing email should return 400", async () => {
    const res = await request(app).post("/api/auth/signup").send(user);
    expect(res.statusCode).toBe(400);
  });

  test("Login should return token", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: user.email,
      password: user.password,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  test("Login with wrong password should return 401", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: user.email,
      password: "wrongpassword",
    });
    expect(res.statusCode).toBe(401);
  });
});
