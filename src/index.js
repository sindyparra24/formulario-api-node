import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import personasRouter from './routes/personas.js';


dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Conectado a MongoDB'))
.catch(err => console.error('Error MongoDB:', err.message));


app.get('/', (req, res) => res.send('API funcionando'));
app.use('/api/personas', personasRouter);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(` API en http://localhost:${PORT}`));