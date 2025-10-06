import express from 'express';
import vistasRoutes from './routes/vistasRoutes.js'
import empleadosRoutes from './routes/empleadosRoutes.js';
import tareasRoutes from './routes/tareasRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { formatoFecha } from './utils/dateUtils.js';

const app = express();

//Configuracion de __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.locals.formatoFecha = formatoFecha;


// Configuracion de vistas (Pug)
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

//Rutas
app.use('/', vistasRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/tareas', tareasRoutes);

export default app;