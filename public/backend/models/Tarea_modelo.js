import mongoose from 'mongoose';
const { Schema,SchemaTypes,model } = mongoose;

const tareaSchema = new Schema({
  titulo: { type: String,
  required: true
  },
  descripcion: String,
  estado: {
    type: String,
    enum: ["pendiente", "en progreso", "completada"],
    default: "pendiente"
  },
  fechaCreación: Date,
  fechaLimite: Date,
  asignadoA:{
    type: SchemaTypes.ObjectId,
    ref: "User",
    required: true
  }
});

const Tarea = model("Tarea",tareaSchema);
export  {Tarea} 