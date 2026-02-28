import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import cors from "cors";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Correct MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// ✅ Signup Route
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    const user = new User({ name, email, password: hashed });
    await user.save();
    res.send({ message: "User registered" });
  } catch (err) {
    res.status(400).send({ message: "User already exists" });
  }
});

// ✅ Login Route
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && await bcrypt.compare(password, user.password)) {
    res.send({ message: `Welcome ${user.name}` });
  } else {
    res.status(400).send({ message: "Invalid credentials" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));