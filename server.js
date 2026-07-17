const express = require('express');
const productoRoutes = require('./productoRoutes');

const app = express();
app.use(express.json());

app.use('/productos', productoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.method} ${req.originalUrl} no existe` });
});

app.use((error, req, res, next) => {
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({ error: error.message || 'Error interno del servidor' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API de productos escuchando en http://localhost:${PORT}`);
});
