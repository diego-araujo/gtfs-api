import fetch from 'node-fetch';
import yauzl from 'yauzl';
import csv from 'csv-parser';
import { Readable } from 'stream';

/**
 * Cache para armazenar dados GTFS processados
 */
let gtfsCache = {
  data: null,
  lastUpdated: null,
  ttl: 24 * 60 * 60 * 1000 // 24 horas em millisegundos
};

/**
 * Baixa e extrai arquivo ZIP do GTFS
 * @param {string} url - URL do arquivo GTFS ZIP
 * @returns {Promise<Object>} - Objeto com os arquivos CSV extraídos
 */
export async function downloadAndExtractGTFS(url) {
  try {
    console.log('📥 Baixando arquivo GTFS...');
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    const buffer = await response.arrayBuffer();
    const zipBuffer = Buffer.from(buffer);
    
    return new Promise((resolve, reject) => {
      yauzl.fromBuffer(zipBuffer, { lazyEntries: true }, (err, zipfile) => {
        if (err) {
          reject(err);
          return;
        }
        
        const files = {};
        let processedFiles = 0;
        const totalFiles = zipfile.entryCount;
        
        zipfile.readEntry();
        
        zipfile.on('entry', (entry) => {
          if (/\/$/.test(entry.fileName)) {
            // É um diretório, pular
            zipfile.readEntry();
            return;
          }
          
          zipfile.openReadStream(entry, (err, readStream) => {
            if (err) {
              reject(err);
              return;
            }
            
            const fileName = entry.fileName.split('/').pop();
            const fileExtension = fileName.split('.').pop();
            
            if (fileExtension === 'txt') {
              // Processar arquivo CSV
              const chunks = [];
              
              readStream.on('data', (chunk) => {
                chunks.push(chunk);
              });
              
              readStream.on('end', () => {
                const csvContent = Buffer.concat(chunks).toString('utf8');
                const csvFileName = fileName.replace('.txt', '');
                
                // Converter CSV para JSON
                const csvStream = Readable.from([csvContent]);
                const results = [];
                
                csvStream
                  .pipe(csv())
                  .on('data', (data) => results.push(data))
                  .on('end', () => {
                    files[csvFileName] = results;
                    processedFiles++;
                    
                    if (processedFiles === totalFiles) {
                      resolve(files);
                    } else {
                      zipfile.readEntry();
                    }
                  })
                  .on('error', reject);
              });
            } else {
              // Arquivo não é CSV, pular
              processedFiles++;
              if (processedFiles === totalFiles) {
                resolve(files);
              } else {
                zipfile.readEntry();
              }
            }
          });
        });
        
        zipfile.on('error', reject);
      });
    });
  } catch (error) {
    console.error('Erro ao baixar e extrair GTFS:', error);
    throw error;
  }
}

/**
 * Obtém dados GTFS com cache
 * @param {string} url - URL do arquivo GTFS
 * @returns {Promise<Object>} - Dados GTFS processados
 */
export async function getGTFSData(url) {
  const now = Date.now();
  
  // Verificar se o cache ainda é válido
  if (gtfsCache.data && gtfsCache.lastUpdated && (now - gtfsCache.lastUpdated) < gtfsCache.ttl) {
    console.log('📋 Retornando dados GTFS do cache');
    return gtfsCache.data;
  }
  
  console.log('🔄 Atualizando dados GTFS...');
  const data = await downloadAndExtractGTFS(url);
  
  // Atualizar cache
  gtfsCache.data = data;
  gtfsCache.lastUpdated = now;
  
  return data;
}

/**
 * Filtra dados GTFS por critérios específicos
 * @param {Object} gtfsData - Dados GTFS completos
 * @param {string} table - Nome da tabela (ex: 'routes', 'stops')
 * @param {Object} filters - Filtros a aplicar
 * @returns {Array} - Dados filtrados
 */
export function filterGTFSData(gtfsData, table, filters = {}) {
  if (!gtfsData[table]) {
    return [];
  }
  
  let data = gtfsData[table];
  
  // Aplicar filtros
  Object.keys(filters).forEach(key => {
    if (filters[key] !== undefined && filters[key] !== null) {
      data = data.filter(item => {
        const value = item[key];
        const filterValue = filters[key];
        
        if (typeof filterValue === 'string') {
          return value && value.toLowerCase().includes(filterValue.toLowerCase());
        }
        
        return value === filterValue;
      });
    }
  });
  
  return data;
}

/**
 * Busca informações de uma rota específica
 * @param {Object} gtfsData - Dados GTFS completos
 * @param {string} routeId - ID da rota
 * @returns {Object} - Informações da rota
 */
export function getRouteInfo(gtfsData, routeId) {
  const route = gtfsData.routes?.find(r => r.route_id === routeId);
  if (!route) {
    return null;
  }
  
  // Buscar paradas da rota
  const trips = gtfsData.trips?.filter(t => t.route_id === routeId) || [];
  const stopTimes = gtfsData.stop_times?.filter(st => 
    trips.some(t => t.trip_id === st.trip_id)
  ) || [];
  const stops = gtfsData.stops?.filter(s => 
    stopTimes.some(st => st.stop_id === s.stop_id)
  ) || [];
  
  return {
    route,
    trips: trips.length,
    stops: stops.length,
    stopTimes: stopTimes.length
  };
}

/**
 * Busca informações de uma parada específica
 * @param {Object} gtfsData - Dados GTFS completos
 * @param {string} stopId - ID da parada
 * @returns {Object} - Informações da parada
 */
export function getStopInfo(gtfsData, stopId) {
  const stop = gtfsData.stops?.find(s => s.stop_id === stopId);
  if (!stop) {
    return null;
  }
  
  // Buscar rotas que passam por esta parada
  const stopTimes = gtfsData.stop_times?.filter(st => st.stop_id === stopId) || [];
  const trips = gtfsData.trips?.filter(t => 
    stopTimes.some(st => st.trip_id === t.trip_id)
  ) || [];
  const routes = gtfsData.routes?.filter(r => 
    trips.some(t => t.route_id === r.route_id)
  ) || [];
  
  return {
    stop,
    routes: routes.length,
    trips: trips.length,
    stopTimes: stopTimes.length
  };
}
