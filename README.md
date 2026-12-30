# Smart Farming API (Express + Prisma)

Dashboard Smart Farming dengan REST API data sensor. Database: SQLite.

## Menjalankan (Node.js 20.19 ke atas)

    npm install
    cp .env.example .env      # Windows CMD: copy .env.example .env
    npm run setup             # buat tabel, generate Prisma Client, isi data awal
    npm start                 # http://localhost:3000

Melihat isi database: `npm run studio`

## Endpoint

| Method | URL | Fungsi |
|---|---|---|
| GET | /api/sensors | Menampilkan seluruh data |
| POST | /api/sensors | Membuat data baru |
| PUT | /api/sensors/:id | Mengupdate data berdasarkan id |
| DELETE | /api/sensors/:id | Menghapus data berdasarkan id |

## Body POST dan PUT (semua wajib, berupa angka)

    {
      "kelembaban": 60, "tds": 450, "kekeruhan": 20, "suhuAir": 26, "aliranAir": 30,
      "oksigenTerlarut": 8, "intensitasCahaya": 150, "suhuUdara": 30, "ec": 1.8, "ph": 6.8
    }

Batas nilai ada di `src/validation.js`.

Collection untuk Postman/Bruno/Hoppscotch: `docs/smart-farming.postman_collection.json`.
Jalankan berurutan pada database yang baru di-setup.

Catatan: GitHub Pages hanya menyajikan halaman statis, jadi di sana dashboard menampilkan angka bawaan.
