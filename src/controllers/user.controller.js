import User from "../models/user.model.js";

export const getUsers = async (req, res) => {
  const users = await User.find();
  if (users.length === 0) {
    res.json([]);
  } else {
    res.json(users);
  }
};

export const createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
};

export const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
};
