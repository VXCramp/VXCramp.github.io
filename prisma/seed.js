const prisma = require('../src/db');

async function main() {
  // Data awal = angka yang sebelumnya ditulis langsung di dashboard
  if ((await prisma.sensorReading.count()) > 0) return;
  await prisma.sensorReading.create({
    data: {
      kelembaban: 54, tds: 400, kekeruhan: 18, suhuAir: 25, aliranAir: 34,
      oksigenTerlarut: 10, intensitasCahaya: 100, suhuUdara: 34, ec: 2, ph: 7.1,
    },
  });
}

main().finally(() => prisma.$disconnect());
