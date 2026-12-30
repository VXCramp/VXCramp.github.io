// Batas nilai tiap sensor: [minimal, maksimal]
const RULES = {
  kelembaban: [0, 100],
  tds: [0, 5000],
  kekeruhan: [0, 1000],
  suhuAir: [0, 100],
  aliranAir: [0, 1000],
  oksigenTerlarut: [0, 20],
  intensitasCahaya: [0, 200000],
  suhuUdara: [-20, 60],
  ec: [0, 10],
  ph: [0, 14],
};

// Dipakai oleh POST dan PUT (body keduanya sama)
function validateSensor(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Body harus berupa objek JSON'] };
  }
  const errors = [];
  const data = {};
  for (const [field, [min, max]] of Object.entries(RULES)) {
    const value = body[field];
    if (value === undefined || value === null) errors.push(`${field} wajib diisi`);
    else if (typeof value !== 'number' || !Number.isFinite(value)) errors.push(`${field} harus berupa angka`);
    else if (value < min || value > max) errors.push(`${field} harus di antara ${min} dan ${max}`);
    else data[field] = value;
  }
  for (const key of Object.keys(body)) {
    if (!Object.hasOwn(RULES, key)) errors.push(`${key} bukan field yang dikenal`);
  }
  return { errors, data };
}

module.exports = { validateSensor };
