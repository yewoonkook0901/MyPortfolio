
import dotenv from "dotenv";
dotenv.config();

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || "changeme",
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/MyPortfolio",
};

export default config;
