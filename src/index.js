import express from 'express';
import { config } from './config/index.js';
import gtfsRoutes from './routes/gtfsRoutes.js';
import gtfsStaticRoutes from './routes/gtfsStaticRoutes.js';

const app = express();

// Middleware
app.use(express.json());

// Rota de health check
app.get('/', (req, res) => {
  res.json({
    message: 'API GTFS-realtime do MBTA',
    version: '1.0.0',
    endpoints: {
      realtime: [
        'GET /api/v1/alerts',
        'GET /api/v1/trip-updates',
        'GET /api/v1/vehicle-positions'
      ],
      static: [
        'GET /api/v1/gtfs/info',
        'GET /api/v1/gtfs/routes',
        'GET /api/v1/gtfs/routes/:routeId',
        'GET /api/v1/gtfs/stops',
        'GET /api/v1/gtfs/stops/:stopId',
        'GET /api/v1/gtfs/trips',
        'GET /api/v1/gtfs/stop-times',
        'GET /api/v1/gtfs/calendar',
        'GET /api/v1/gtfs/shapes',
        'GET /api/v1/gtfs/agencies'
      ]
    }
  });
});

// Rotas da API GTFS-realtime
app.use('/api/v1', gtfsRoutes);

// Rotas da API GTFS estática
app.use('/api/v1/gtfs', gtfsStaticRoutes);

// Middleware de erro 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Rota não encontrada'
  });
});

// Middleware de erro global
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({
    success: false,
    error: 'Erro interno do servidor',
    message: err.message
  });
});

// Inicia o servidor
app.listen(config.port, () => {
  console.log(`🚀 Servidor rodando na porta ${config.port}`);
  console.log(`📍 Acesse http://localhost:${config.port}`);
  console.log('\n📡 Endpoints GTFS-realtime:');
  console.log(`   - GET http://localhost:${config.port}/api/v1/alerts`);
  console.log(`   - GET http://localhost:${config.port}/api/v1/trip-updates`);
  console.log(`   - GET http://localhost:${config.port}/api/v1/vehicle-positions`);
  console.log('\n📋 Endpoints GTFS estático:');
  console.log(`   - GET http://localhost:${config.port}/api/v1/gtfs/info`);
  console.log(`   - GET http://localhost:${config.port}/api/v1/gtfs/routes`);
  console.log(`   - GET http://localhost:${config.port}/api/v1/gtfs/stops`);
  console.log(`   - GET http://localhost:${config.port}/api/v1/gtfs/trips`);
});

