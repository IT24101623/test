const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
  })
);
app.use(express.json());

const entrySchema = new mongoose.Schema(
  {
    firstInput: {
      type: String,
      required: true,
      trim: true,
    },
    secondInput: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const Entry = mongoose.model("Entry", entrySchema);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "Backend running" });
});

app.get("/api/entries", async (_req, res) => {
  try {
    const entries = await Entry.find().sort({ createdAt: -1 }).limit(20);
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch entries", error: error.message });
  }
});

app.post("/api/entries", async (req, res) => {
  try {
    const { firstInput, secondInput } = req.body;

    if (!firstInput || !secondInput) {
      return res.status(400).json({ message: "Both inputs are required" });
    }

    const entry = await Entry.create({ firstInput, secondInput });
    return res.status(201).json(entry);
  } catch (error) {
    return res.status(500).json({ message: "Failed to save entry", error: error.message });
  }
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB", error.message);
    process.exit(1);
  }
}

startServer();
