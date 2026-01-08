import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import "./models/usermodels.js";

import CustomerRoute from "./routes/CustomerRoute.js";
import CarRoute from "./routes/CarRoute.js";
import RentalRoute from "./routes/RentalRoute.js";

const app = express();

// ✅ fix __dirname untuk ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// ✅ static frontend
app.use(express.static(path.join(__dirname, "public")));

// ✅ routes
app.use(CustomerRoute);
app.use(CarRoute);
app.use(RentalRoute);

app.listen(5000, () => console.log("server up and running…"));
