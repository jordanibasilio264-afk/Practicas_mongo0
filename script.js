import mongoose from "mongoose";
import express from "express";
import path from "path"
const app = express()
import bcrypt from "bcryptjs";
mongoose.connect('mongodb://127.0.0.1:27017/test');
import { fileURLToPath } from "url";
import { router } from "./public/backend/router/User_router.js";
import { routerTarea } from "./public/backend/router/Tarea_router.js";
import { routerProyecto } from "./public/backend/router/Proyecto_router.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public", "frontend")));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, "public", "frontend" , "Html", "index.html"));
});

app.use(express.json());

app.use(router)
app.use(routerTarea)
app.use(routerProyecto)

app.listen(3000, () => {
  console.log(`Esta conectado el sercidor en el puerto: ${3000}`)
})