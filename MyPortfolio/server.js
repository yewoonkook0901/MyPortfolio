
import mongoose from "mongoose";
import dotenv from "dotenv";
import config from "./config/config.js";
import app from "./server/express.js";
import authRoutes from "./server/routes/auth.routes.js";

dotenv.config();


mongoose.Promise = global.Promise;
mongoose
  .connect(config.mongoUri)
  .then(() => console.log("✅ Connected to the database!"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });


app.get("/", (req, res) => {
  res.json({ message: "Welcome to User application." });
});


app.use("/api/auth", authRoutes);


app.use((req, res) => {
  res.status(404).json({ message: `Cannot ${req.method} ${req.originalUrl}` });
});

app.listen(config.port, (err) => {
  if (err) {
    console.error("❌ Server start error:", err);
  } else {
    console.info(`Server started on http://localhost:${config.port}`);
  }
});
