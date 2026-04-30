module.exports = (sequelize, DataTypes) => {
  const Verduras = sequelize.define('Verduras', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: DataTypes.STRING,
    precio: DataTypes.DECIMAL(10, 2),
    temporada: DataTypes.STRING,
    stock: DataTypes.INTEGER,
  }, {
    tableName: 'Verduras',
    timestamps: true,
  });
  return Verduras;
};