class BaseController {
  constructor(service, entityName) {
    this.service = service;
    this.entityName = entityName;
  }

  getAll = async (req, res, next) => {
    try {
      const items = await this.service.getAll();
      res.status(200).json({
        success: true,
        data: items,
        count: items.length
      });
    } catch (error) {
      next(error);
    }
  }

  getById = async (req, res, next) => {
    try {
      const item = await this.service.getById(req.params.id);
      res.status(200).json({
        success: true,
        data: item
      });
    } catch (error) {
      if (error.message === `${this.entityName} no encontrado`) {
        return res.status(404).json({ 
          success: false, 
          message: error.message 
        });
      }
      next(error);
    }
  }

  create = async (req, res, next) => {
    try {
      const { nombre, color, precio, temporada, stock } = req.body;
      
      if (!nombre) {
        return res.status(400).json({ 
          success: false, 
          message: 'El nombre es obligatorio' 
        });
      }

      const item = await this.service.create({ 
        nombre, color, precio, temporada, stock 
      });
      
      res.status(201).json({
        success: true,
        message: `${this.entityName} creado correctamente`,
        data: item
      });
    } catch (error) {
      if (error.message.includes('Ya existe')) {
        return res.status(409).json({ 
          success: false, 
          message: error.message 
        });
      }
      next(error);
    }
  }

  update = async (req, res, next) => {
    try {
      const item = await this.service.update(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: `${this.entityName} actualizado correctamente`,
        data: item
      });
    } catch (error) {
      if (error.message === `${this.entityName} no encontrado`) {
        return res.status(404).json({ 
          success: false, 
          message: error.message 
        });
      }
      next(error);
    }
  }

  delete = async (req, res, next) => {
    try {
      await this.service.delete(req.params.id);
      res.status(200).json({
        success: true,
        message: `${this.entityName} eliminado correctamente`
      });
    } catch (error) {
      if (error.message === `${this.entityName} no encontrado`) {
        return res.status(404).json({ 
          success: false, 
          message: error.message 
        });
      }
      next(error);
    }
  }
}

module.exports = BaseController;