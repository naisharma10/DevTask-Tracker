import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Task from "./models/Task.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/devtasks");

app.get("/tasks", async (req, res) => res.json(await Task.find()));
app.post("/tasks", async (req, res) => res.json(await Task.create(req.body)));
app.put("/tasks/:id", async (req, res) => res.json(await Task.findByIdAndUpdate(req.params.id, req.body)));
app.delete("/tasks/:id", async (req, res) => res.json(await Task.findByIdAndDelete(req.params.id)));

app.listen(4000, () => console.log("✅ Server running on port 4000"));

