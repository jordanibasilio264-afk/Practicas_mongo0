import express from "express";
const routerTarea = express.Router();
import path from "path";
import { fileURLToPath } from "url";
import { registrarTarea,ListarTarea,encontrarTarea,eliminarTarea,actualizarTarea} from "../controllers/Tareas_controllers.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
routerTarea.use(express.urlencoded({ extended: true }));
routerTarea.use(express.static(path.join(__dirname, "..", "public", "frontend")));

routerTarea.get('/Tarea', (req, res) => {
  res.sendFile(path.join(__dirname, ".." , ".." ,"frontend", "Html", "Tarea.html"));
});

routerTarea.post("/Tarea",registrarTarea);
routerTarea.get("/Tareas", ListarTarea);
routerTarea.get("/Tarea/:id", encontrarTarea);
routerTarea.get("/eliminarTarea/:id", eliminarTarea);
routerTarea.put("/actualizarTarea/:id", actualizarTarea)

export {routerTarea}