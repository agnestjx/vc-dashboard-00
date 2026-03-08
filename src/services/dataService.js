import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Papa from 'papaparse';
import { supabase } from '../utils/supabaseClient.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class DataService {
  /**
   * Fetches sales data from Supabase if configured, otherwise falls back to local CSV.
   * @returns {Promise<Array>}
   */
  static async getSalesData() {
    const dataSource = process.env.DATA_SOURCE || 'csv';

    // 1. Try Supabase if explicitly requested
    if (dataSource === 'supabase') {
      if (supabase) {
        console.log('Fetching data from Supabase...');
        const { data, error } = await supabase
          .from('sales_data')
          .select('*');
        
        if (!error && data && data.length > 0) {
          return data;
        }
        
        if (error) {
          console.error('Supabase error, falling back to CSV:', error.message);
        } else {
          console.log('Supabase table is empty, falling back to CSV.');
        }
      } else {
        console.warn('DATA_SOURCE is set to supabase, but Supabase is not configured. Falling back to CSV.');
      }
    } else {
      console.log('DATA_SOURCE is set to CSV (default).');
    }

    // 2. Fallback to CSV
    return this.getCSVData();
  }

  static async getCSVData() {
    // Path resolution needs to account for this file being in src/services/
    const filePath = path.join(__dirname, '..', '..', 'data', 'sales_data.csv');
    
    try {
      const csvData = fs.readFileSync(filePath, 'utf8');
      return new Promise((resolve) => {
        Papa.parse(csvData, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => resolve(results.data),
          error: (err) => {
            console.error('CSV Parsing error:', err);
            resolve([]);
          }
        });
      });
    } catch (err) {
      console.error('CSV Read error:', err);
      return [];
    }
  }
}
