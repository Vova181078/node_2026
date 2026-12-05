import { configs } from "../../configs/config.js";
import { ApiError } from "../../errors/api.errors.js";
import { apiRouter } from "../../routers/api.router.js";

import mongoose from "mongoose";
import express, { Request, Response, NextFunction } from "express";
import { authRouter } from "../../routers/auth.router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", authRouter);
app.use(apiRouter);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    const status = err instanceof ApiError ? err.status : 500;
    const message = err.message || "Something went wrong";

    res.status(status).json({
        status,
        message,
    });
});

process.on("uncaughtException", (err) => {
    console.error("uncaughtException:", err);
    process.exit(1);
});

const startServer = async () => {
    try {
        await mongoose.connect(configs.MONGO_URL);

        app.listen(configs.PORT, () => {
            console.log(
                `Server is running at http://${configs.HOST}:${configs.PORT}`,
            );
        });
    } catch (err) {
        console.error("Database connection error:", err);
        process.exit(1);
    }
};

startServer();
