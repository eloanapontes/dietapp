import "dotenv/config";
import "reflect-metadata";
import express from "express";
import cors from "cors";
import "./config/database";
import routes from "./routes/routes";

const app = express();
const corsOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173").split(
  ","
);

app.use(
  cors({
    origin: corsOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api", routes);

app.get("/teste", (req, res) => {
  res.json({ message: "Servidor funcionando!" });
});

export default app;
