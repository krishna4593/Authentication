import dotenv from "dotenv"
dotenv.config()

const required = ["MONGO_URI", "PORT","ACCESS_TOKEN_SECRET", "REFRESH_TOKEN_SECRET"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length) {
  throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
}

 const config = {
    MONGO_URI: process.env.MONGO_URI ,
    PORT: process.env.PORT || 3000,
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET
}

export default config