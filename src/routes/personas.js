import express from 'express';
import { body, param, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Persona from '../models/Persona.js';


const router = express.Router();
const CITIES = ['Guayaquil','Quito','Cuenca','Milagro','Manta','Loja'];
const GENEROS = ['M','F','O'];


const personaValidators = [
body('dni')
.matches(/^\d{10}$/).withMessage('DNI debe tener 10 dígitos'),
body('nombres')
.trim().isLength({ min: 2 }).withMessage('Nombres mínimos 2 caracteres'),
body('apellidos')
.trim().isLength({ min: 2 }).withMessage('Apellidos mínimos 2 caracteres'),
body('fechaNacimiento')
.isISO8601().toDate().withMessage('Fecha inválida')
.custom((value) => {
const min = new Date('1900-01-01');
const max = new Date();
if (value < min || value > max) throw new Error('Fecha fuera de rango');
return true;
}),
body('genero')
.isIn(GENEROS).withMessage('Género inválido'),
body('ciudad')
.isIn(CITIES).withMessage('Ciudad inválida')
];


function handleErrors(req, res) {
const errors = validationResult(req);
if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
}


// CREATE
router.post('/', personaValidators, async (req, res) => {
const err = handleErrors(req, res); if (err) return;
try {
const persona = await Persona.create(req.body);
res.status(201).json(persona);
} catch (e) {
if (e?.code === 11000) {
return res.status(409).json({ message: 'DNI ya existe' });
}
res.status(500).json({ message: 'Error al crear', detail: e.message });
}
});


// READ ALL
router.get('/', async (req, res) => {
const personas = await Persona.find().sort({ createdAt: -1 });
res.json(personas);
});


// READ ONE
router.get('/:id', async (req, res) => {
if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'ID inválido' });
const persona = await Persona.findById(req.params.id);
if (!persona) return res.status(404).json({ message: 'No encontrado' });
res.json(persona);
});


// UPDATE
router.put('/:id', personaValidators, async (req, res) => {
const err = handleErrors(req, res); if (err) return;
if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'ID inválido' });
try {
const persona = await Persona.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
if (!persona) return res.status(404).json({ message: 'No encontrado' });
res.json(persona);
} catch (e) {
res.status(500).json({ message: 'Error al actualizar', detail: e.message });
}
});


// DELETE
router.delete('/:id', async (req, res) => {
if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'ID inválido' });
const deleted = await Persona.findByIdAndDelete(req.params.id);
if (!deleted) return res.status(404).json({ message: 'No encontrado' });
res.json({ message: 'Eliminado' });
});


export default router;