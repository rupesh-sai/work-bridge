import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import helmet from "helmet";
import userRouter from "./routes/userRouter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const uri = process.env.URI;

connectDB(uri);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(helmet())

app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
