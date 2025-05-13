import express from "express";
import dotenv from "dotenv";
import cors from "cors";
// import bodyParser from "body-parser";
import Connection from "./database/db.js";
import Routes from "./routes/route.js";
dotenv.config();
const app = express();
const PORT = 8000;
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(bodyParser.json({extended: true }));
// app.use(bodyParser.urlencoded({ extended: true }));
app.use("/", Routes);
app.listen(PORT, () => {
  Connection();
  console.log(`Server is running on port ${PORT}`);
});
