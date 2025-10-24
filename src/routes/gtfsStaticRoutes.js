import express from 'express';
import { getGTFSData, filterGTFSData, getRouteInfo, getStopInfo } from '../services/gtfsStaticService.js';
import { config } from '../config/index.js';

const router = express.Router();

/**
 * GET /api/v1/gtfs/info
 * Retorna informações gerais sobre o feed GTFS
 */
router.get('/info', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    
    const info = {
      feedInfo: gtfsData.feed_info?.[0] || null,
      agency: gtfsData.agency?.[0] || null,
      tables: Object.keys(gtfsData).map(table => ({
        name: table,
        count: gtfsData[table]?.length || 0
      })),
      lastUpdated: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: info
    });
  } catch (error) {
    console.error('Erro ao buscar informações GTFS:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar informações GTFS',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/routes
 * Retorna todas as rotas ou filtradas
 */
router.get('/routes', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    const { route_type, route_short_name, route_long_name } = req.query;
    
    const filters = {};
    if (route_type) filters.route_type = route_type;
    if (route_short_name) filters.route_short_name = route_short_name;
    if (route_long_name) filters.route_long_name = route_long_name;
    
    const routes = filterGTFSData(gtfsData, 'routes', filters);
    
    res.json({
      success: true,
      count: routes.length,
      filters: filters,
      data: routes
    });
  } catch (error) {
    console.error('Erro ao buscar rotas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar rotas',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/routes/:routeId
 * Retorna informações detalhadas de uma rota específica
 */
router.get('/routes/:routeId', async (req, res) => {
  try {
    const { routeId } = req.params;
    const gtfsData = await getGTFSData(config.urls.gtfs);
    
    const routeInfo = getRouteInfo(gtfsData, routeId);
    
    if (!routeInfo) {
      return res.status(404).json({
        success: false,
        error: 'Rota não encontrada',
        routeId: routeId
      });
    }
    
    res.json({
      success: true,
      data: routeInfo
    });
  } catch (error) {
    console.error('Erro ao buscar rota:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar rota',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/stops
 * Retorna todas as paradas ou filtradas
 */
router.get('/stops', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    const { stop_name, zone_id, location_type } = req.query;
    
    const filters = {};
    if (stop_name) filters.stop_name = stop_name;
    if (zone_id) filters.zone_id = zone_id;
    if (location_type) filters.location_type = location_type;
    
    const stops = filterGTFSData(gtfsData, 'stops', filters);
    
    res.json({
      success: true,
      count: stops.length,
      filters: filters,
      data: stops
    });
  } catch (error) {
    console.error('Erro ao buscar paradas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar paradas',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/stops/:stopId
 * Retorna informações detalhadas de uma parada específica
 */
router.get('/stops/:stopId', async (req, res) => {
  try {
    const { stopId } = req.params;
    const gtfsData = await getGTFSData(config.urls.gtfs);
    
    const stopInfo = getStopInfo(gtfsData, stopId);
    
    if (!stopInfo) {
      return res.status(404).json({
        success: false,
        error: 'Parada não encontrada',
        stopId: stopId
      });
    }
    
    res.json({
      success: true,
      data: stopInfo
    });
  } catch (error) {
    console.error('Erro ao buscar parada:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar parada',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/trips
 * Retorna todas as viagens ou filtradas
 */
router.get('/trips', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    const { route_id, service_id, direction_id } = req.query;
    
    const filters = {};
    if (route_id) filters.route_id = route_id;
    if (service_id) filters.service_id = service_id;
    if (direction_id) filters.direction_id = direction_id;
    
    const trips = filterGTFSData(gtfsData, 'trips', filters);
    
    res.json({
      success: true,
      count: trips.length,
      filters: filters,
      data: trips
    });
  } catch (error) {
    console.error('Erro ao buscar viagens:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar viagens',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/stop-times
 * Retorna horários de paradas ou filtrados
 */
router.get('/stop-times', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    const { trip_id, stop_id } = req.query;
    
    const filters = {};
    if (trip_id) filters.trip_id = trip_id;
    if (stop_id) filters.stop_id = stop_id;
    
    const stopTimes = filterGTFSData(gtfsData, 'stop_times', filters);
    
    res.json({
      success: true,
      count: stopTimes.length,
      filters: filters,
      data: stopTimes
    });
  } catch (error) {
    console.error('Erro ao buscar horários de paradas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar horários de paradas',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/calendar
 * Retorna informações do calendário de serviços
 */
router.get('/calendar', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    const { service_id, monday, tuesday, wednesday, thursday, friday, saturday, sunday } = req.query;
    
    const filters = {};
    if (service_id) filters.service_id = service_id;
    if (monday) filters.monday = monday;
    if (tuesday) filters.tuesday = tuesday;
    if (wednesday) filters.wednesday = wednesday;
    if (thursday) filters.thursday = thursday;
    if (friday) filters.friday = friday;
    if (saturday) filters.saturday = saturday;
    if (sunday) filters.sunday = sunday;
    
    const calendar = filterGTFSData(gtfsData, 'calendar', filters);
    
    res.json({
      success: true,
      count: calendar.length,
      filters: filters,
      data: calendar
    });
  } catch (error) {
    console.error('Erro ao buscar calendário:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar calendário',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/shapes
 * Retorna formas das rotas
 */
router.get('/shapes', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    const { shape_id } = req.query;
    
    const filters = {};
    if (shape_id) filters.shape_id = shape_id;
    
    const shapes = filterGTFSData(gtfsData, 'shapes', filters);
    
    res.json({
      success: true,
      count: shapes.length,
      filters: filters,
      data: shapes
    });
  } catch (error) {
    console.error('Erro ao buscar formas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar formas',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/gtfs/agencies
 * Retorna informações das agências de transporte
 */
router.get('/agencies', async (req, res) => {
  try {
    const gtfsData = await getGTFSData(config.urls.gtfs);
    
    res.json({
      success: true,
      count: gtfsData.agency?.length || 0,
      data: gtfsData.agency || []
    });
  } catch (error) {
    console.error('Erro ao buscar agências:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar agências',
      message: error.message
    });
  }
});

export default router;
