import express from "express";
const app = express();
import bcrypt from "bcryptjs";
import { User } from "../models/User_modelo.js";
import { error } from "console";

const registrarUsuario =  async (req, res) => {

    const nombreUsuario = req.body.nombre;
    const correoUsuario = req.body.email;
    const contraseñaUsuario = req.body.contraseña;
  try {

    const usuarioExiste = await User.findOne( {nombre: nombreUsuario},{email: correoUsuario})

    let contraseñaHasd = await bcrypt.hash(contraseñaUsuario, 10)
    const nuevoUsuario = await User.create({
        name: nombreUsuario,
        email: correoUsuario,
        contraseña: contraseñaHasd
      });

    res.send(`¡Datos recibidos con éxito! Hola Usuario ${nombreUsuario}`)
  } catch (error) {
    console.log(`Error detallado: ${error}`)
    res.send("Hubo un error interno en el servidor o El correo electrónico ya está registrado.")
  }

};

const ListarUsuario = async (req, res) => {
  try {
  const listadoUsuario = await User.find({});
  res.json(listadoUsuario);
  } catch (error) {
    console.log(error)
    res.send("Esta mal")
  }
};

const encontrarUser = async (req, res) => {
  const usuarioid = req.params.email;

  try {
    const Usuario = await User.findOne({email: usuarioid});
    res.status(200).send({Usuario})

  } catch (error) {
    console.log(error)
  }
};

const eliminarUsuario = async (req,res) => {
  const usuarioid = req.params.email;
  try {
    const eliminar = await User.findOne({email: usuarioid});
    const eliminar2 = await User.deleteOne(eliminar)
    res.status(200).send({eliminar2})

  } catch (error) {
    console.log(error)
  }
};

const actualizar = async (req,res) => {
    const idUsuarios = req.params.id;
    const nombreUsuario = req.body.nombre;
    const correoUsuario = req.body.email;

  try {
    const actualizarUsuario = await User.findByIdAndUpdate(
    idUsuarios, {$set:{name: nombreUsuario,email: correoUsuario} })
    res.json({ mensaje: "Usuario actualizado"});

  } catch (error) {
    console.log(error)
  }
};

export {registrarUsuario,ListarUsuario,encontrarUser,eliminarUsuario,actualizar}