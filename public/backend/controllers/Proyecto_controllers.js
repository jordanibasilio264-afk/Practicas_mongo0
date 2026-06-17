import express from "express";
const app = express();
import { Tarea } from "../models/Tarea_modelo.js";
import { Proyecto } from "../models/Proyecto_modelo.js";
import { error } from "console";


const registrarProyectos =  async (req, res) => {

    const {nombre,descripcion,tarea,idTarea,idTarea1} = req.body

  try {
    const TareaExiste = await Tarea.findOne({_id: idTarea})
    const TareaExiste1 = await Tarea.findOne({_id: idTarea1})
    const nuevaTarea = await Proyecto.create({
        nombre: nombre,
        descripcion: descripcion,
        tarea: [TareaExiste,TareaExiste1]
      });

    res.send(`¡Datos recibidos con éxito!`)
  } catch (error) {
    console.log(`Error detallado: ${error}`)
    res.send("Hubo un error interno en el servidor o el id no es el correcto.")
  }
};

const ListadoProyecto = async (req, res) => {
  try {
  const ListadoProyectos = await Proyecto.find({});
  res.json(ListadoProyectos);
  } catch (error) {
    console.log(error)
    res.send("Esta mal")
  }
};

const encontrarProyecto = async (req, res) => {
  const Proyectoid = req.params.id;

  try {
    const Proyectos = await Proyecto.findById(Proyectoid);
    res.status(200).send({Proyectos})

  } catch (error) {
    console.log(error)
  }
};

const eliminarProyecto = async (req,res) => {
  const Proyectoid = req.params.id;
  try {
    const eliminar = await Proyecto.findOne({_id: Proyectoid});
    const eliminar2 = await Proyecto.deleteOne(eliminar)
    res.status(200).send({eliminar2})

  } catch (error) {
    console.log(error)
    res.send("Ese Proyecto no existe.")
  }
};

const actualizarProyecto = async (req,res) => {
    const idProyecto = req.params.id
    const {nombre,descripcion,tarea} = req.body;

  try {
    const actualizarUsuario = await Proyecto.findByIdAndUpdate(
    idProyecto, {$set:{nombre: nombre,descripcion: descripcion,tarea: tarea} })
    res.json({ mensaje: "Usuario actualizado"});

  } catch (error) {
    console.log(error)
  }
};

export {registrarProyectos,ListadoProyecto,encontrarProyecto,eliminarProyecto,actualizarProyecto}