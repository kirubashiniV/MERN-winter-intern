import 'dotenv/config';

import express from "express";
import cors from "cors";
import helmet from "helmet";
import connectDB from "./config/db.js";
import authRoutes from "./Routes/UserRoots.js";
import studentRoutes from "./Routes/studentRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to the API. Try POST /auth/register to create an account." });
});

app.use("/auth", authRoutes);
app.use("/students", studentRoutes);

async function startServer() {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing. Add it to your .env file.");
    }

    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer().catch((error) => {
    console.error("Could not start the server:", error.message);
    process.exitCode = 1;
});

app.use("/auth", authRoutes);
app.use("/students", studentRoutes);
