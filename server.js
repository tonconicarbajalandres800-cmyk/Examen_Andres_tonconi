require('dotenv').config();
const express = require('express');
const cors = require('cors');

const db = require('./models');
const { verifyToken } = require('./middlewares/auth');

// Repositories
const BaseRepository = require('./repositories/baseRepository');

// Services
const BaseService = require('./services/baseService');

// Controllers
const BaseController = require('./controllers/baseController');

// Routes
const createRoutes = require('./routes/frutaVerduraRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Inicializar repositorios, servicios y controladores para Frutas
const frutaRepository = new BaseRepository(db.Frutas);
const frutaService = new BaseService(frutaRepository, 'Fruta');
const frutaController = new BaseController(frutaService, 'Fruta');

// Inicializar para Verduras
const verduraRepository = new BaseRepository(db.Verduras);
const verduraService = new BaseService(verduraRepository, 'Verdura');
const verduraController = new BaseController(verduraService, 'Verdura');

// Registrar rutas
app.use('/api/frutas', createRoutes(frutaController, verifyToken, 'frutas'));
app.use('/api/verduras', createRoutes(verduraController, verifyToken, 'verduras'));

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'API de Frutas y Verduras funcionando',
    timestamp: new Date().toISOString()
  });
});

// Ruta de bienvenida
app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Bienvenido a la API de Frutas y Verduras',
    endpoints: {
      frutas: '/api/frutas',
      verduras: '/api/verduras',
      health: '/health'
    }
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Ruta no encontrada' 
  });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({ 
    success: false,
    message: err.message || 'Error interno del servidor',
  });
});

// Iniciar servidor
const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Conexión a la base de datos establecida');
    
    // Sincronizar modelos (opcional, solo si no quieres usar migraciones)
    // await db.sequelize.sync({ alter: true });
    // console.log('✅ Modelos sincronizados');
    
    app.listen(PORT, () => {
      console.log(`🚀 Servidor de Frutas y Verduras corriendo en puerto ${PORT}`);
      console.log(`📝 Endpoints disponibles:`);
      console.log(`   - GET/POST/PUT/DELETE /api/frutas`);
      console.log(`   - GET/POST/PUT/DELETE /api/verduras`);
    });
  } catch (error) {
    console.error('❌ No fue posible conectar a la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;