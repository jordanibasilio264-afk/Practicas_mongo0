import express from "express";
const router = express.Router();
import path from "path";
import { fileURLToPath } from "url";
import { registrarUsuario,ListarUsuario,encontrarUser,eliminarUsuario,actualizar} from "../controllers/User_controllers.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
router.use(express.urlencoded({ extended: true }));
router.use(express.static(path.join(__dirname, "..", "public", "frontend")));

router.get('/Usuario', (req, res) => {
  res.sendFile(path.join(__dirname, ".." , ".." ,"frontend", "Html", "Usuario.html"));
});

router.post("/Usuario",registrarUsuario);
router.get("/Usuarios", ListarUsuario);
router.get("/Usuario/:email", encontrarUser);
router.get("/eliminar/:email", eliminarUsuario);
router.put("/actualizar/:id", actualizar)

export {router}