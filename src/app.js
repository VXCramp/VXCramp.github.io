const path = require('path');
const express = require('express');
const prisma = require('./db');
const { validateSensor } = require('./validation');

const app = express();
app.use(express.json());

// Dashboard
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '..', 'index.html')));

// id harus bilangan bulat positif (maksimal batas Int Prisma)
function parseId(req, res, next) {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || id < 1 || id > 2147483647) {
    return res.status(400).json({ success: false, message: 'id harus berupa bilangan bulat positif' });
  }
  req.id = id;
  next();
}

function validateBody(req, res, next) {
  const { errors, data } = validateSensor(req.body);
  if (errors.length) {
    return res.status(400).json({ success: false, message: 'Validasi gagal', errors });
  }
  req.data = data;
  next();
}

// GET: seluruh data
app.get('/api/sensors', async (req, res) => {
  const data = await prisma.sensorReading.findMany({ orderBy: { id: 'asc' } });
  res.json({ success: true, message: 'Berhasil mengambil data', data });
});

// POST: data baru
app.post('/api/sensors', validateBody, async (req, res) => {
  const data = await prisma.sensorReading.create({ data: req.data });
  res.status(201).json({ success: true, message: 'Data berhasil dibuat', data });
});

// PUT: update data berdasarkan id
app.put('/api/sensors/:id', parseId, validateBody, async (req, res) => {
  const data = await prisma.sensorReading.update({ where: { id: req.id }, data: req.data });
  res.json({ success: true, message: 'Data berhasil diupdate', data });
});

// DELETE: hapus data berdasarkan id
app.delete('/api/sensors/:id', parseId, async (req, res) => {
  const data = await prisma.sensorReading.delete({ where: { id: req.id } });
  res.json({ success: true, message: 'Data berhasil dihapus', data });
});

app.use((req, res) => res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' }));

// Error handler (Express 5 meneruskan error dari async function ke sini)
app.use((err, req, res, next) => {
  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, message: 'Data tidak ditemukan' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Format JSON tidak valid' });
  }
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: 'Terjadi kesalahan pada server' });
});

module.exports = app;
