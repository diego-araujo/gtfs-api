import dotenv from 'dotenv';

// Carrega variáveis de ambiente do arquivo .env
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  urls: {
    alerts: process.env.MBTA_ALERTS_URL || 'https://cdn.mbta.com/realtime/Alerts.pb',
    tripUpdates: process.env.MBTA_TRIP_UPDATES_URL || 'https://cdn.mbta.com/realtime/TripUpdates.pb',
    vehiclePositions: process.env.MBTA_VEHICLE_POSITIONS_URL || 'https://cdn.mbta.com/realtime/VehiclePositions.pb',
    gtfs: process.env.MBTA_GTFS_URL || 'https://cdn.mbta.com/MBTA_GTFS.zip'
  }
};

