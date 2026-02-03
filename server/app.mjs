import express from "express";
import { validateAssignment } from "./utils/validateAssignment.mjs";

const app = express();
const port = 4001;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.post("/assignments", validateAssignment, (req, res) => {
  return res.status(201).json({
    message: "Create assignment successfully",
  });
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
