
const express = require('express');
const router = express.Router();
const conexion = require('../config/db');

// CONSULTAR TODOS LOS FABRICANTES
router.get('/', async (req, res) => {
  try {
    const [resultados] = await conexion.query(
      'SELECT * FROM fabricantes'
    );

    res.json(resultados);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al consultar fabricantes',
      error: error.message
    });
  }
});

// CONSULTAR UN FABRICANTE
router.get('/:id', async (req, res) => {
  try {
    const [resultados] = await conexion.execute(
      'SELECT * FROM fabricantes WHERE idfabricante = ?',
      [req.params.id]
    );

    if (resultados.length === 0) {
      return res.status(404).json({
        mensaje: 'Fabricante no encontrado'
      });
    }

    res.json(resultados[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// REGISTRAR UN FABRICANTE
router.post('/', async (req, res) => {
  try {
    const { nombre, pais, fecha_fundacion } = req.body;

    if (!nombre || !pais) {
      return res.status(400).json({
        mensaje: 'El nombre y el país son obligatorios'
      });
    }

    const [resultado] = await conexion.execute(
      'INSERT INTO fabricantes (nombre, pais, fecha_fundacion) VALUES (?, ?, ?)',
      [nombre, pais, fecha_fundacion || null]
    );

    res.status(201).json({
      mensaje: 'Fabricante registrado correctamente',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ACTUALIZAR UN FABRICANTE
router.put('/:id', async (req, res) => {
  try {
    const { nombre, pais, fecha_fundacion } = req.body;

    if (!nombre || !pais) {
      return res.status(400).json({
        mensaje: 'El nombre y el país son obligatorios'
      });
    }

    const [resultado] = await conexion.execute(
      'UPDATE fabricantes SET nombre = ?, pais = ?, fecha_fundacion = ? WHERE idfabricante = ?',
      [nombre, pais, fecha_fundacion || null, req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Fabricante no encontrado'
      });
    }

    res.json({
      mensaje: 'Fabricante actualizado correctamente'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ELIMINAR UN FABRICANTE
router.delete('/:id', async (req, res) => {
  try {
    const [resultado] = await conexion.execute(
      'DELETE FROM fabricantes WHERE idfabricante = ?',
      [req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Fabricante no encontrado'
      });
    }

    res.json({
      mensaje: 'Fabricante eliminado correctamente'
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'No se pudo eliminar. Comprueba si tiene artículos relacionados.',
      error: error.message
    });
  }
});

module.exports = router;
