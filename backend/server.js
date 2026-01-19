const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/notesdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const Note = mongoose.model("Note", new mongoose.Schema({
  title: String,
  content: String
}, { timestamps: true }));

app.post("/api/notes", async (req, res) => {
  const note = await Note.create(req.body);
  res.json(note);
});

app.get("/api/notes", async (req, res) => {
  res.json(await Note.find());
});

app.put("/api/notes/:id", async (req, res) => {
  res.json(await Note.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

app.delete("/api/notes/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
