import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import connectDB from "./config/db.js";
import authRoutes from "./router/authrouter.js";
import taskRoutes from "./router/taskrouter.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.set('view engine','ejs');
app.set("views", path.join(path.resolve(), "views"));
app.use(express.urlencoded({extended:true}));


//Frontend router
app.get("/",(req,res)=> res.render("index"));
app.get("/register",(req,res)=> res.render("register"));
// Success page route
app.get("/success", (req, res) => {
  res.render("dashboard");
});
// Dashboard example
app.get("/dashboard", (req, res) => {
  res.render("dashboard");
});



// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server Error"
  });
});

app.listen(3001, () => console.log("Server running on port 3001"));
