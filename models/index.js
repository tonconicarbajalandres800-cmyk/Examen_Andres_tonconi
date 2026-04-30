const { Sequelize, DataTypes } = require('sequelize');
const env = process.env.NODE_ENV || 'development';
const config = require('../config/config.json')[env];

const sequelize = config.use_env_variable
  ? new Sequelize(process.env[config.use_env_variable], config)
  : new Sequelize(config.database, config.username, config.password, config);

const Frutas = require('./Frutas')(sequelize, DataTypes);
const Verduras = require('./Verduras')(sequelize, DataTypes);

const db = { 
  Frutas, 
  Verduras, 
  sequelize, 
  Sequelize 
};

module.exports = db;