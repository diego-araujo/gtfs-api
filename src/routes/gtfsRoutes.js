import express from 'express';
import { fetchGTFSData, mapGTFSEntities } from '../services/gtfsService.js';
import { config } from '../config/index.js';

const router = express.Router();

/**
 * GET /api/v1/alerts
 * Retorna alertas GTFS-realtime
 */
router.get('/alerts', async (req, res) => {
  try {
    const entities = await fetchGTFSData(config.urls.alerts);
    const mappedData = mapGTFSEntities(entities);
    
    res.json({
      success: true,
      count: mappedData.length,
      data: mappedData
    });
  } catch (error) {
    console.error('Erro ao buscar alertas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar alertas',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/trip-updates
 * Retorna atualizações de viagens GTFS-realtime
 */
router.get('/trip-updates', async (req, res) => {
  try {
    const entities = await fetchGTFSData(config.urls.tripUpdates);
    const mappedData = mapGTFSEntities(entities);
    
    res.json({
      success: true,
      count: mappedData.length,
      data: mappedData
    });
  } catch (error) {
    console.error('Erro ao buscar trip updates:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar atualizações de viagens',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/vehicle-positions
 * Retorna posições de veículos GTFS-realtime
 */
router.get('/vehicle-positions', async (req, res) => {
  try {
    const entities = await fetchGTFSData(config.urls.vehiclePositions);
    const mappedData = mapGTFSEntities(entities);
    
    res.json({
      success: true,
      count: mappedData.length,
      data: mappedData
    });
  } catch (error) {
    console.error('Erro ao buscar posições de veículos:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar posições de veículos',
      message: error.message
    });
  }
});

export default router;

