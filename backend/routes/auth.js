import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();
if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET must be configured in .env");
const signToken = (user) => jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email });

router.post("/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password || password.length < 8) return res.status(400).json({ error: "Name, email, and a password of at least 8 characters are required." });
  try {
    const user = await User.create({ name: name.trim(), email: email.trim(), passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 500).json({ error: error.code === 11000 ? "An account with this email already exists." : "Could not create account." });
  }
});

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.trim().toLowerCase() });
  if (!user || !await bcrypt.compare(password || "", user.passwordHash)) return res.status(401).json({ error: "Incorrect email or password." });
  res.json({ token: signToken(user), user: publicUser(user) });
});

export default router;
