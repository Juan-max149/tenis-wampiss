
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const fabricantesRoutes = require('./routes/fabricantes');
const articulosRoutes = require('./routes/articulos');


const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/fabricantes', fabricantesRoutes);
app.use('/api/articulos', articulosRoutes);



app.get('/api/salud', (req, res) => {
  res.json({
    mensaje: 'Backend funcionando correctamente'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log(`Servidor activo en puerto ${PORT}`);

  try {
    const conexion = await db.getConnection();

    console.log('Conexión a MySQL establecida correctamente');

    conexion.release();
  } catch (error) {
    console.error('Error al conectar con MySQL:', error.message);
  }
});

