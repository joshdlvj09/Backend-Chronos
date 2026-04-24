const express = require('express');
const cors = require('cors');
const colors = require('colors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { errorHandler } = require('./middlewares/errorMiddleware');

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Rutas
app.use('/api/usuarios', require('./routes/userRoutes'));
app.use('/api/media', require('./routes/mediaRoutes'));

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Chronos funcionando ✅' });
});

// Middleware de errores (siempre al final)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Servidor corriendo en modo ${process.env.NODE_ENV} en puerto ${PORT}`.yellow.bold
  );
});
