// import express from "express";
// import cors from "cors";
// import documentRoute from "./routes/documentRoute";
// import authRoutes from "./routes/authRoute";
// import cookieParser from "cookie-parser";

// const app = express();

// app.use(
//     cors({
//         origin: "http://localhost:5173",
//         credentials: true
//     })
// );
// app.use(express.json());
// app.use(cookieParser());

// app.get("/", (_req, res) => {
//     res.json({
//         message: "SyncDoc API is running"
//     });
// });

// app.use("/api/documents", documentRoute);
// app.use("/api/auth", authRoutes);

// export default app;

import express from "express";
import cors from "cors";
import documentRoute from "./routes/documentRoute";
import authRoutes from "./routes/authRoute";
import cookieParser from "cookie-parser";

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter((origin): origin is string => Boolean(origin));

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true
    })
);

app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => {
    res.json({
        message: "SyncDoc API is running"
    });
});

app.use("/api/documents", documentRoute);
app.use("/api/auth", authRoutes);

export default app;
