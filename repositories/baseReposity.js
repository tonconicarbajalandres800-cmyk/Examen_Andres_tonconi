class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findAll() {
    return await this.model.findAll();
  }

  async findById(id) {
    return await this.model.findByPk(id);
  }

  async create(data) {
    return await this.model.create(data);
  }

  async update(id, data) {
    const item = await this.model.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  async delete(id) {
    const item = await this.model.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return true;
  }

  // Métodos adicionales útiles para frutas/verduras
  async findByNombre(nombre) {
    return await this.model.findOne({ where: { nombre } });
  }

  async findByPrecioLessThan(precio) {
    return await this.model.findAll({ where: { precio: { [Op.lte]: precio } } });
  }
}

module.exports = BaseRepository;