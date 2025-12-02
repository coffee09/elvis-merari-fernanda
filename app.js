import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { readFile } from 'fs/promises';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const rootDir = process.cwd();

// --- CONFIGURACIÓN ---
app.set('json spaces', 2); // Para que el JSON se vea ordenado en el navegador

// --- MIDDLEWARES ---
app.use(express.static(path.join(rootDir, 'public')));
app.use(express.json());

// --- FUNCIÓN HELPER ---
async function getAlumnos() {
    const filePath = path.join(rootDir, 'public', 'MOCK_DATA.json');
    const data = await readFile(filePath, 'utf-8');
    return JSON.parse(data);
}

// --- RUTAS API (ENDPOINTS) ---

// 1. Mostrar todos los alumnos de IDM
app.get('/api/idm', async (req, res) => {
    const alumnos = await getAlumnos();
    const filtro = alumnos.filter(a => a.carrera === 'IDM');
    res.json(filtro);
});

// 2. Mostrar alumnos de ISC de Yucatan
app.get('/api/isc-yucatan', async (req, res) => {
    const alumnos = await getAlumnos();
    const filtro = alumnos.filter(a => a.carrera === 'ISC' && a.estado === 'Yucatan');
    res.json(filtro);
});

// Ruta principal (Frontend)
app.get('/', (req, res) => {
    res.sendFile(path.join(rootDir, 'public', 'index.html'));
});

// Error 404
app.use((req, res) => {
    res.status(404).send("<h1>404</h1><p>Ruta no encontrada.</p>");
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log(`   - API IDM:         http://localhost:${PORT}/api/idm`);
    console.log(`   - API ISC Yucatan: http://localhost:${PORT}/api/isc-yucatan`);
});