class BaseService {
  constructor(repository, entityName) {
    this.repository = repository;
    this.entityName = entityName;
  }

  async getAll() {
    return await this.repository.findAll();
  }

  async getById(id) {
    const item = await this.repository.findById(id);
    if (!item) throw new Error(`${this.entityName} no encontrado`);
    return item;
  }

  async create(data) {
    // Validar que el nombre no exista
    const existing = await this.repository.findByNombre(data.nombre);
    if (existing) {
      throw new Error(`Ya existe un/una ${this.entityName.toLowerCase()} con ese nombre`);
    }
    return await this.repository.create(data);
  }

  async update(id, data) {
    const item = await this.repository.update(id, data);
    if (!item) throw new Error(`${this.entityName} no encontrado`);
    return item;
  }

  async delete(id) {
    const deleted = await this.repository.delete(id);
    if (!deleted) throw new Error(`${this.entityName} no encontrado`);
    return true;
  }

  // Métodos específicos
  async getByPrecioMenorA(precio) {
    return await this.repository.findByPrecioLessThan(precio);
  }
}

module.exports = BaseService;