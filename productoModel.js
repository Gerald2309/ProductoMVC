class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

let productos = [];
let nextId = 1;

function validarProducto(datos) {
  if (!datos.sku || !datos.nombre) {
    throw new AppError('sku y nombre son obligatorios', 400);
  }
}

function listar({ estado } = {}) {
  if (estado) return productos.filter((p) => p.estado === estado);
  return productos;
}

function obtenerPorId(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) throw new AppError(`Producto con id ${id} no encontrado`, 404);
  return producto;
}

function crear(datos) {
  validarProducto(datos);
  const producto = {
    id: nextId++,
    sku: datos.sku,
    nombre: datos.nombre,
    descripcion: datos.descripcion || '',
    categoria: datos.categoria || '',
    precioVenta: datos.precioVenta ?? 0,
    costoCompra: datos.costoCompra ?? 0,
    stockActual: datos.stockActual ?? 0,
    stockMinimo: datos.stockMinimo ?? 0,
    estado: 'activo',
  };
  productos.push(producto);
  return producto;
}

function actualizar(id, datos) {
  const producto = obtenerPorId(id);
  Object.assign(producto, datos);
  return producto;
}

function eliminar(id) {
  const producto = obtenerPorId(id);
  productos = productos.filter((p) => p.id !== id);
  return producto;
}

module.exports = { AppError, listar, obtenerPorId, crear, actualizar, eliminar };
