-- CreateTable
CREATE TABLE "SensorReading" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "kelembaban" REAL NOT NULL,
    "tds" REAL NOT NULL,
    "kekeruhan" REAL NOT NULL,
    "suhuAir" REAL NOT NULL,
    "aliranAir" REAL NOT NULL,
    "oksigenTerlarut" REAL NOT NULL,
    "intensitasCahaya" REAL NOT NULL,
    "suhuUdara" REAL NOT NULL,
    "ec" REAL NOT NULL,
    "ph" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
