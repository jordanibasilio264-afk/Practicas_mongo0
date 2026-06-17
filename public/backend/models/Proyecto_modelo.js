import mongoose from 'mongoose';
const { Schema,SchemaTypes,model } = mongoose;

const proyectoSchema = new Schema({
  nombre: String,
  descripcion: String,
  tarea: [ {type: SchemaTypes.ObjectId,
    ref: "Tarea",
    required: true}]
});

const Proyecto = model("Proyecto",proyectoSchema);

export {Proyecto}