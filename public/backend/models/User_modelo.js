import mongoose from 'mongoose';
const { Schema,SchemaTypes,model } = mongoose;

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    minLength: 10,
    required: true,
    unique: true,
    lowercase: true
  },
  contraseña: {
    type: String,
    required: true
  }
});



const User = model("User",userSchema);

export  {User} 