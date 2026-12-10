
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// CONSULTAR TODOS LOS ARTÍCULOS
router.get('/', async (req, res) => {
  try {
    const [resultados] = await db.query(`
      SELECT articulos.*, fabricantes.nombre AS fabricante
      FROM articulos
      INNER JOIN fabricantes
      ON articulos.idfabricante = fabricantes.idfabricante
    `);

    res.json(resultados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CONSULTAR UN ARTÍCULO
router.get('/:id', async (req, res) => {
  try {
    const [resultados] = await db.query(
      'SELECT * FROM articulos WHERE idarticulo = ?',
      [req.params.id]
    );

    if (resultados.length === 0) {
      return res.status(404).json({ mensaje: 'Artículo no encontrado' });
    }

    res.json(resultados[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// REGISTRAR UN ARTÍCULO
router.post('/', async (req, res) => {
  try {
    const { nombre, precio, idfabricante } = req.body;

    if (!nombre || precio === undefined || precio === null || idfabricante === undefined || idfabricante === null) {
      return res.status(400).json({ mensaje: 'Completa todos los campos' });
    }

    const [resultado] = await db.query(
      'INSERT INTO articulos (nombre, precio, idfabricante) VALUES (?, ?, ?)',
      [nombre, precio, idfabricante]
    );

    res.status(201).json({
      mensaje: 'Artículo registrado correctamente',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ACTUALIZAR UN ARTÍCULO
router.put('/:id', async (req, res) => {
  try {
    const { nombre, precio, idfabricante } = req.body;

    const [resultado] = await db.query(
      'UPDATE articulos SET nombre = ?, precio = ?, idfabricante = ? WHERE idarticulo = ?',
      [nombre, precio, idfabricante, req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Artículo no encontrado' });
    }

    res.json({ mensaje: 'Artículo actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ELIMINAR UN ARTÍCULO
router.delete('/:id', async (req, res) => {
  try {
    const [resultado] = await db.query(
      'DELETE FROM articulos WHERE idarticulo = ?',
      [req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Artículo no encontrado' });
    }

    res.json({ mensaje: 'Artículo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
