
# RESTful API Sederhana dengan Express.js

## Deskripsi
Project ini merupakan hasil Praktikum 4A pada mata kuliah Pemrograman Berbasis Platform.

Project ini dibuat untuk mempelajari pembuatan Back-End sederhana menggunakan Node.js dan Express.js. API yang dibuat digunakan untuk mengelola data barang, mulai dari menampilkan, menambahkan, mengubah, hingga menghapus data.

## Teknologi yang Digunakan
- Node.js
- Express.js
- Nodemon
- Thunder Client

## Instalasi dan Menjalankan Project

1. Pastikan Node.js sudah terinstal.
2. Buka folder project melalui VS Code.
3. Buka terminal.
4. Jalankan perintah berikut:

```bash
npm install
```

5. Jalankan server dengan perintah:

```bash
npm run dev
```

6. Server akan berjalan pada alamat:

```text
http://localhost:3000
```

## Daftar Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/items | Menampilkan semua data barang |
| GET | /api/items/:id | Menampilkan barang berdasarkan ID |
| POST | /api/items | Menambahkan data barang |
| PUT | /api/items/:id | Mengubah data barang |
| DELETE | /api/items/:id | Menghapus data barang |

## Contoh Data

```json
{
  "id": 1,
  "nama": "Laptop",
  "harga": 8000000
}
```

## Pengujian API

Pengujian endpoint dilakukan menggunakan Thunder Client pada Visual Studio Code.

Pengujian meliputi:
1. GET untuk menampilkan seluruh data.
2. GET berdasarkan ID untuk menampilkan data tertentu.
3. POST untuk menambahkan data baru.
4. PUT untuk memperbarui data.
5. DELETE untuk menghapus data.

## Penyimpanan Data

Data pada project ini disimpan sementara menggunakan array (in-memory), sehingga data akan kembali ke kondisi awal ketika server dijalankan ulang.

## Penutup

Melalui praktikum ini, dibuat RESTful API sederhana menggunakan Express.js dengan lima endpoint untuk mengelola data barang menggunakan konsep CRUD.
