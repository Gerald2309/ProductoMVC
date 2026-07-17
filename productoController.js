const productoModel = require('./productoModel');

function listar(req, res, next) {
  try {
    const { estado } = req.query;
    res.json(productoModel.listar({ estado }));
  } catch (error) {
    next(error);
  }
}

function obtener(req, res, next) {
  try {
    const producto = productoModel.obtenerPorId(Number(req.params.id));
    res.json(producto);
  } catch (error) {
    next(error);
  }
}

function crear(req, res, next) {
  try {
    const producto = productoModel.crear(req.body);
    res.status(201).json(producto);
  } catch (error) {
    next(error);
  }
}

function actualizar(req, res, next) {
  try {
    const producto = productoModel.actualizar(Number(req.params.id), req.body);
    res.json(producto);
  } catch (error) {
    next(error);
  }
}

function eliminar(req, res, next) {
  try {
    productoModel.eliminar(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
