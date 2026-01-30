import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { connectDB } from "../config/db.js";
import User from "./user.model.js";

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongoServer.getUri();
  await connectDB();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await User.deleteMany({});
});

describe("User model", () => {
  it("creates and retrieves a user", async () => {
    const user = new User({ name: "Alice", email: "alice@example.com" });
    const saved = await user.save();

    expect(saved._id).toBeDefined();
    expect(saved.name).toBe("Alice");
    expect(saved.email).toBe("alice@example.com");

    const found = await User.findOne({ email: "alice@example.com" });
    expect(found).not.toBeNull();
    expect(found.name).toBe("Alice");
  });

  it("returns null for non-existing user", async () => {
    const found = await User.findOne({ email: "nope@example.com" });
    expect(found).toBeNull();
  });
});
