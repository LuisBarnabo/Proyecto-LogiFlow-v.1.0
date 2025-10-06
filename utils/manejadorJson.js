import { error } from 'console';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');

// Funcion genérica para leer cualquier archivo JSON
async function leerJson(filename) {
    const filePath = path.join(DATA_DIR, filename);
    try {
        const data = await readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // Si el archivo no existe o esta vacío, devuelve un array vacío
        if (error.code === 'ENOENT' || error instanceof SyntaxError) {
            return [];
        }
    } throw error;
}

// Función genérica para escribir cualquier archivo JSON
async function escribirJson(filename, data) {
    const filePath = path.join(DATA_DIR, filename);
    await writeFile(filePath, JSON.stringify(data, null, 2));
}

// Función para obtener el siguiente ID
async function obtenerSiguienteId(filename, idKey) {
    const items = await leerJson(filename);

    if (items.length === 0) {
        return 1;
    }

    const maxId = items.reduce((max, item) => Math.max(max, item[idKey]), 0);
    return maxId + 1;
} 

export {
    leerJson,
    escribirJson,
    obtenerSiguienteId
};