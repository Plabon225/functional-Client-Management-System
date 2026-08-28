import dotenv from "dotenv";
dotenv.config();

// Basic Library Import
import express from "express";
import router from "./server/routes/api.js";

// Security Middleware Import
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import hpp from "hpp";
import cors from "cors";

// Middleware Import
import notFoundMiddleware from "./server/middleware/notFoundMiddleware.js";

// Database Import
import mongoose from "mongoose";
import * as dns from "node:dns";
import {REQUEST_NUMBER,REQUEST_TIME} from "./server/config/config.js";

const app=express();
const DATABASE_URL=process.env.DATABASE_URL;

dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
]);

// Security Middleware
app.use(cors());
app.use(hpp());
app.use(helmet());

app.use(express.json({limit:"10mb"}));
app.use(express.urlencoded({limit:"10mb",extended:true}));

// Request Rate Limit
const limiter=rateLimit({
    windowMs:REQUEST_TIME,
    max:REQUEST_NUMBER
});
app.use(limiter);

// MongoDB Connection
mongoose.connect(DATABASE_URL).then(()=>{
    console.log("Database Connected");
}).catch((err)=>{
    console.error("Not connected to MongoDB "+err);
});

// Routing
app.use("/api",router);

// 404 Middleware
app.use(notFoundMiddleware);

// Undefined Route
app.use((req,res)=>{
    res.status(404).json({status:"fail",data:"Not Found"});
});

export default app;