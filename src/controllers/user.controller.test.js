import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { connectDB } from "../config/db.js";
import User from "../models/user.model.js";
import { getUsers, createUser } from "./user.controller.js";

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

describe("User controller", () => {
  it("getUsers returns list of users", async () => {
    await User.create({ name: "Bob", email: "bob@example.com" });
    const req = {};
    const json = jest.fn();
    const res = { json };

    await getUsers(req, res);

    expect(json).toHaveBeenCalled();
    const calledWith = json.mock.calls[0][0];
    expect(Array.isArray(calledWith)).toBe(true);
    expect(calledWith).toHaveLength(1);
    expect(calledWith[0].email).toBe("bob@example.com");
  });

  it("createUser creates and returns user", async () => {
    const req = { body: { name: "Carol", email: "carol@example.com" } };
    const json = jest.fn();
    const res = { json };

    await createUser(req, res);

    expect(json).toHaveBeenCalled();
    const created = json.mock.calls[0][0];
    expect(created.name).toBe("Carol");
    expect(created.email).toBe("carol@example.com");
    expect(created._id).toBeDefined();

    const found = await User.findOne({ email: "carol@example.com" });
    expect(found).not.toBeNull();
  });
});
