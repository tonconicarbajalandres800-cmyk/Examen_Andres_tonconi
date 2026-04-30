const express = require('express');
const router = express.Router();

/**
 * Genera las rutas CRUD para una entidad
 * @param {Object} controller - Controlador de la entidad
 * @param {Function} verifyToken - Middleware de autenticación
 * @param {string} entityName - Nombre de la entidad (frutas/verduras)
 */
const createRoutes = (controller, verifyToken, entityName) => {
  // Rutas protegidas (requieren token)
  router.get('/', verifyToken, controller.getAll);
  router.get('/:id', verifyToken, controller.getById);
  router.post('/', verifyToken, controller.create);
  router.put('/:id', verifyToken, controller.update);
  router.delete('/:id', verifyToken, controller.delete);
  
  return router;
};

module.exports = createRoutes;