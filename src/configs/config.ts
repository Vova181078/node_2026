import dotenv from "dotenv";

dotenv.config();

const configs = {
    PORT: process.env.PORT || 3000,
    HOST: process.env.HOST || "localhost",
    MONGO_URL: process.env.MONGO_URL || "mongodb://localhost:27017",

    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET!,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,

    JWT_ACCESS_EXPIRATION: process.env.JWT_ACCESS_EXPIRATION || "30min",
    JWT_REFRESH_EXPIRATION: process.env.JWT_REFRESH_EXPIRATION || "30min",
};

export { configs };
