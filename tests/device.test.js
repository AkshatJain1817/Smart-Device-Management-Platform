import request from "supertest";
import app from "../server.js";
import mongoose from "mongoose";

let token;
let deviceId;

beforeAll(async () => {
  // use the existing server.js connection, don’t call mongoose.connect again
  await request(app).post("/api/auth/signup").send({
    name: "Device Tester",
    email: "device@test.com",
    password: "Password123",
    role: "user",
  });

  const loginRes = await request(app).post("/api/auth/login").send({
    email: "device@test.com",
    password: "Password123",
  });

  token = loginRes.body.token;
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("Device API (CRUD)", () => {
  test("Create device → 201", async () => {
    const res = await request(app)
      .post("/api/device/create")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Lamp", type: "light", status: "active" });

    expect(res.statusCode).toBe(201);
    expect(res.body.device).toHaveProperty("_id");
    deviceId = res.body.device._id;
  });

  test("Get all devices → 200", async () => {
    const res = await request(app)
      .get("/api/device")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.devices.length).toBeGreaterThan(0);
  });

  test("Update device → 200", async () => {
    const res = await request(app)
      .patch(`/api/device/${deviceId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated Lamp" });

    expect(res.statusCode).toBe(200);
    expect(res.body.device.name).toBe("Updated Lamp");
  });

  test("Delete device → 200", async () => {
    const res = await request(app)
      .delete(`/api/device/${deviceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Device deleted successfully");
  });
});

describe("Device API (Edge Cases)", () => {
  test("Unauthorized → 401", async () => {
    const res = await request(app).get("/api/device");
    expect(res.statusCode).toBe(401);
  });

  test("Invalid input → 400", async () => {
    const res = await request(app)
      .post("/api/device/create")
      .set("Authorization", `Bearer ${token}`)
      .send({ type: "light" }); // missing name
    expect(res.statusCode).toBe(400);
  });

  test("Not found → 404", async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app)
      .get(`/api/device/${fakeId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(404);
  });

  test("Forbidden (accessing someone else’s device) → 403/404", async () => {
    await request(app).post("/api/auth/signup").send({
      name: "Other User",
      email: "other@test.com",
      password: "Password123",
    });

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "other@test.com",
      password: "Password123",
    });
    const otherToken = loginRes.body.token;

    const newDeviceRes = await request(app)
      .post("/api/device/create")
      .set("Authorization", `Bearer ${otherToken}`)
      .send({ name: "Other Lamp", type: "light" });

    const otherDeviceId = newDeviceRes.body.device._id;

    const forbiddenRes = await request(app)
      .get(`/api/device/${otherDeviceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect([403, 404]).toContain(forbiddenRes.statusCode);
  });
});
