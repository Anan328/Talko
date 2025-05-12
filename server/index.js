import express from "express";
import dotenv from "dotenv";
import Connection from "./database/db.js";
import Routes from "./routes/route.js";

const app = express();
const PORT = 8000;
dotenv.config();
app.use("/", Routes);
app.listen(PORT, () => {
  Connection();
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});
