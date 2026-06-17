import express from "express";
const routerProyecto = express.Router();
import path from "path";
import { fileURLToPath } from "url";
import {registrarProyectos,ListadoProyecto,encontrarProyecto,eliminarProyecto,actualizarProyecto} from "../controllers/Proyecto_controllers.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
routerProyecto.use(express.urlencoded({ extended: true }));
routerProyecto.use(express.static(path.join(__dirname, "..", "public", "frontend")));

routerProyecto.get('/Proyecto', (req, res) => {
  res.sendFile(path.join(__dirname, ".." , ".." ,"frontend", "Html", "Proyecto.html"));
});

routerProyecto.post("/Proyecto",registrarProyectos);
routerProyecto.get("/Proyectos", ListadoProyecto);
routerProyecto.get("/Proyecto/:id", encontrarProyecto);
routerProyecto.get("/eliminarProyecto/:id", eliminarProyecto);
routerProyecto.put("/actualizarProyecto/:id", actualizarProyecto)

export {routerProyecto}