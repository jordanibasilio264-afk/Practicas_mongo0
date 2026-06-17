import express from "express";
import { Tarea } from "../models/Tarea_modelo.js";
import { User } from "../models/User_modelo.js";
import { error } from "console";


const registrarTarea =  async (req, res) => {

    const {titulo,descripcion,estado,fechaLimite,idUsuario} = req.body

  try {
    const usuarioExiste = await User.findOne({_id: idUsuario})
    const nuevaTarea = await Tarea.create({
        titulo: titulo,
        descripcion: descripcion,
        estado: estado,
        fechaLimite: fechaLimite,
        fechaCreación: new Date(),
        asignadoA: usuarioExiste
      });

    res.send(`¡Datos recibidos con éxito!`)
  } catch (error) {
    console.log(`Error detallado: ${error}`)
    res.send("Hubo un error interno en el servidor o el id no es el correcto.")
  }
};

const ListarTarea = async (req, res) => {
  try {
  const ListadoTarea = await Tarea.find({});
  res.json(ListadoTarea);
  } catch (error) {
    console.log(error)
    res.send("Esta mal")
  }
};

const encontrarTarea = async (req, res) => {
  const Tareaid = req.params.id;

  try {
    const Tareas = await Tarea.findById(Tareaid);
    res.status(200).send({Tareas})

  } catch (error) {
    console.log(error)
  }
};

const eliminarTarea = async (req,res) => {
  const Tareaid = req.params.id;
  try {
    const eliminar = await Tarea.findOne({_id: Tareaid});
    const eliminar2 = await Tarea.deleteOne(eliminar)
    res.status(200).send({eliminar2})

  } catch (error) {
    console.log(error)
  }
};

const actualizarTarea = async (req,res) => {
    const idTareas = req.params.id
    const {titulo,descripcion,estado,fechaLimite,asignadoA} = req.body;

  try {
    const actualizarUsuario = await Tarea.findByIdAndUpdate(
    idTareas, {$set:{titulo: titulo,descripcion: descripcion,estado: estado,fechaLimite: fechaLimite,asignadoA: asignadoA,} })
    res.json({ mensaje: "Usuario actualizado"});

  } catch (error) {
    console.log(error)
  }
};

export {registrarTarea,ListarTarea,encontrarTarea,eliminarTarea,actualizarTarea}