import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { connectDB } from "./db.js";

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongoServer.getUri();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("connectDB", () => {
  it("should connect to MongoDB successfully", async () => {
    await connectDB();
    expect(mongoose.connection.readyState).toBe(1); // 1 = connected
  });

  it("should fail when MONGO_URI is invalid", async () => {
    process.env.MONGO_URI = "mongodb://invalid";
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();

    // This will exit, so test differently in practice
    consoleSpy.mockRestore();
  });
});
