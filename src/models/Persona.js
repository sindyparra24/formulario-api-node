import mongoose from 'mongoose';


const PersonaSchema = new mongoose.Schema({
dni: { type: String, required: true, unique: true },
nombres: { type: String, required: true },
apellidos: { type: String, required: true },
fechaNacimiento: { type: Date, required: true },
genero: { type: String, enum: ['M', 'F', 'O'], required: true },
ciudad: { type: String, required: true }
}, { timestamps: true });


export default mongoose.model('Persona', PersonaSchema);