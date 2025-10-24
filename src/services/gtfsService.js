import Pbf from 'pbf';
import GtfsRealtimeBindings from 'gtfs-realtime-bindings';
import fetch from 'node-fetch';

/**
 * Busca e decodifica dados GTFS-realtime de uma URL
 * @param {string} url - URL do feed GTFS-realtime
 * @returns {Promise<Array>} - Array de entidades do feed
 */
export async function fetchGTFSData(url) {
  try {
    // Adiciona cache bust para evitar cache
    const urlWithCacheBust = `${url}?cacheBust=${new Date().getTime()}`;
    
    const response = await fetch(urlWithCacheBust);
    
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    // Converte resposta para ArrayBuffer
    const bufferRes = await response.arrayBuffer();
    
    // Decodifica o Protobuf
    const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(new Uint8Array(bufferRes));
    
    // Retorna as entidades do feed
    return feed.entity || [];
  } catch (error) {
    console.error('Erro ao buscar dados GTFS:', error);
    throw error;
  }
}

/**
 * Mapeia entidades do feed para objetos mais legíveis
 * @param {Array} entities - Array de entidades do feed GTFS
 * @returns {Array} - Array de objetos mapeados
 */
export function mapGTFSEntities(entities) {
  return entities.map(entity => {
    const mapped = {
      id: entity.id
    };
    
    // Adiciona dados específicos dependendo do tipo de entidade
    if (entity.alert) {
      mapped.alert = {
        activePeriod: entity.alert.activePeriod,
        informedEntity: entity.alert.informedEntity,
        cause: entity.alert.cause,
        effect: entity.alert.effect,
        url: entity.alert.url,
        headerText: entity.alert.headerText,
        descriptionText: entity.alert.descriptionText
      };
    }
    
    if (entity.tripUpdate) {
      mapped.tripUpdate = {
        trip: entity.tripUpdate.trip,
        vehicle: entity.tripUpdate.vehicle,
        stopTimeUpdate: entity.tripUpdate.stopTimeUpdate,
        timestamp: entity.tripUpdate.timestamp,
        delay: entity.tripUpdate.delay
      };
    }
    
    if (entity.vehicle) {
      mapped.vehicle = {
        trip: entity.vehicle.trip,
        vehicle: entity.vehicle.vehicle,
        position: entity.vehicle.position,
        currentStopSequence: entity.vehicle.currentStopSequence,
        stopId: entity.vehicle.stopId,
        currentStatus: entity.vehicle.currentStatus,
        timestamp: entity.vehicle.timestamp,
        congestionLevel: entity.vehicle.congestionLevel,
        occupancyStatus: entity.vehicle.occupancyStatus
      };
    }
    
    return mapped;
  });
}

