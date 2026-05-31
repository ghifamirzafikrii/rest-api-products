# Product API - REST API dengan ExpressJS dan MySQL

REST API sederhana untuk manajemen produk menggunakan Node.js, ExpressJS, dan MySQL.

## 📋 Daftar Isi

- [Fitur](#-fitur)
- [Struktur Folder](#-struktur-folder)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Prasyarat](#-prasyarat)
- [Instalasi](#-instalasi)
- [Menjalankan Project](#-menjalankan-project)
- [Setup Database](#-setup-database)
- [Testing dengan Postman](#-testing-dengan-postman)
- [Dokumentasi API](#-dokumentasi-api)

## ✨ Fitur

- ✅ CRUD lengkap untuk produk (Create, Read, Update, Delete)
- ✅ Validasi input yang komprehensif
- ✅ Error handling yang baik
- ✅ Koneksi database dengan MySQL menggunakan mysql2/promise
- ✅ Async/Await pada seluruh query database
- ✅ Format response JSON yang konsisten
- ✅ CORS support
- ✅ Hot reload dengan nodemon

## 📁 Struktur Folder

```
product-api/
│
├── config/
│   └── db.js                 # Konfigurasi koneksi database
│
├── controllers/
│   └── productController.js   # Logic untuk handle request/response
│
├── models/
│   └── productModel.js        # Query database (CRUD operations)
│
├── routes/
│   └── productRoutes.js       # Definisi endpoint API
│
├── .env                       # Konfigurasi environment
├── app.js                     # Entry point aplikasi
├── package.json               # Dependency dan script
├── database_setup.sql         # Script SQL untuk setup database
├── README.md                  # Dokumentasi project
└── product_api.postman_collection.json  # Collection Postman
```

## 🛠 Teknologi yang Digunakan

| Teknologi | Deskripsi |
|-----------|-----------|
| Node.js | Runtime JavaScript |
| ExpressJS | Framework web |
| mysql2 | Driver MySQL dengan Promise support |
| dotenv | Environment variable management |
| cors | Cross-Origin Resource Sharing |
| nodemon | Auto-reload saat development |

## 📦 Prasyarat

Sebelum menjalankan project, pastikan kamu sudah menginstall:

1. **Node.js** (v14 atau lebih baru)
   - Download dari: https://nodejs.org/

2. **MySQL** (v5.7 atau lebih baru)
   - Download dari: https://dev.mysql.com/downloads/mysql/

3. **Postman** (untuk testing API)
   - Download dari: https://www.postman.com/downloads/

## 🚀 Instalasi

### 1. Clone atau Download Project

```bash
# Jika menggunakan git
git clone <repository-url>
cd product-api

# Atau langsung masuk ke folder
cd product-api
```

### 2. Install Dependencies

Jalankan perintah berikut untuk menginstall semua dependency:

```bash
npm install
```

Perintah ini akan menginstall:
- express
- mysql2
- dotenv
- cors
- nodemon

## 🗄️ Setup Database

### 1. Jalankan MySQL

Pastikan MySQL server sudah berjalan. Cara menjalankan MySQL:

**Windows:**
```bash
# Menggunakan MySQL Command Line Client
mysql -u root -p

# Atau melalui XAMPP/WAMP
```

**macOS (Homebrew):**
```bash
brew services start mysql
mysql -u root
```

**Linux (Ubuntu/Debian):**
```bash
sudo systemctl start mysql
sudo mysql
```

### 2. Buat Database dan Tabel

Jalankan script SQL yang sudah disediakan:

```bash
# Login ke MySQL
mysql -u root -p

# Atau tanpa password
mysql -u root
```

Setelah masuk ke MySQL, jalankan:

```sql
-- Copy seluruh isi file database_setup.sql dan pastekan
-- Atau jalankan langsung:
SOURCE /path/to/product-api/database_setup.sql;
```

Atau melalui command line:

```bash
mysql -u root -p < database_setup.sql
```

### 3. Struktur Tabel

Tabel `products` akan dibuat dengan struktur:

| Kolom | Tipe Data | Deskripsi |
|-------|-----------|-----------|
| id | INT | Primary Key, Auto Increment |
| name | VARCHAR(255) | Nama produk |
| price | INT | Harga produk |
| stock | INT | Stok produk |
| category | VARCHAR(100) | Kategori produk |
| created_at | TIMESTAMP | Waktu pembuatan |
| updated_at | TIMESTAMP | Waktu update |

### 4. Konfigurasi .env

Edit file `.env` sesuai konfigurasi MySQL kamu:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=          # Isi dengan password MySQL jika ada
DB_NAME=product_db
PORT=3000
```

## ▶️ Menjalankan Project

### Mode Development (dengan auto-reload)

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000` dan akan auto-reload saat ada perubahan file.

### Mode Production

```bash
npm start
```

### Verifikasi Server Berjalan

Buka browser dan kunjungi:
- http://localhost:3000/api - Health check endpoint
- http://localhost:3000/api/products - Ambil semua produk

## 🧪 Testing dengan Postman

### Import Collection

1. Buka Postman
2. Klik tombol **Import**
3. Pilih file `product_api.postman_collection.json`
4. Collection akan muncul di sidebar

### Testing Manual

#### 1. GET - Ambil Semua Produk

```
Method: GET
URL: http://localhost:3000/api/products
```

**Response Sukses:**
```json
{
    "success": true,
    "message": "Berhasil mengambil data produk",
    "data": [
        {
            "id": 1,
            "name": "Laptop ASUS ROG",
            "price": 15000000,
            "stock": 25,
            "category": "Electronics",
            "created_at": "2024-01-01T00:00:00.000Z",
            "updated_at": "2024-01-01T00:00:00.000Z"
        }
    ],
    "total": 1
}
```

#### 2. POST - Tambah Produk Baru

```
Method: POST
URL: http://localhost:3000/api/products
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
    "name": "Mouse Gaming",
    "price": 500000,
    "stock": 100,
    "category": "Accessories"
}
```

**Response Sukses:**
```json
{
    "success": true,
    "message": "Produk berhasil ditambahkan",
    "data": {
        "id": 11,
        "name": "Mouse Gaming",
        "price": 500000,
        "stock": 100,
        "category": "Accessories",
        "created_at": "2024-01-01T00:00:00.000Z",
        "updated_at": "2024-01-01T00:00:00.000Z"
    }
}
```

#### 3. PUT - Update Produk

```
Method: PUT
URL: http://localhost:3000/api/products/1
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
    "price": 12000000,
    "stock": 20
}
```

**Response Sukses:**
```json
{
    "success": true,
    "message": "Produk berhasil diupdate",
    "data": {
        "id": 1,
        "name": "Laptop ASUS ROG",
        "price": 12000000,
        "stock": 20,
        "category": "Electronics",
        "created_at": "2024-01-01T00:00:00.000Z",
        "updated_at": "2024-01-01T00:00:00.000Z"
    }
}
```

#### 4. DELETE - Hapus Produk

```
Method: DELETE
URL: http://localhost:3000/api/products/1
```

**Response Sukses:**
```json
{
    "success": true,
    "message": "Produk berhasil dihapus",
    "data": {
        "id": 1,
        "name": "Laptop ASUS ROG",
        "price": 15000000,
        "stock": 25,
        "category": "Electronics"
    }
}
```

## 📖 Dokumentasi API

### Endpoint Summary

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | /api | Health check |
| GET | /api/products | Ambil semua produk |
| POST | /api/products | Tambah produk baru |
| PUT | /api/products/:id | Update produk berdasarkan ID |
| DELETE | /api/products/:id | Hapus produk berdasarkan ID |

### Format Response

**Sukses:**
```json
{
    "success": true,
    "message": "Deskripsi pesan",
    "data": {}
}
```

**Gagal:**
```json
{
    "success": false,
    "message": "Deskripsi error"
}
```

### Status Code

| Code | Deskripsi |
|------|-----------|
| 200 | Sukses |
| 201 | Created (produk baru berhasil dibuat) |
| 400 | Bad Request (validasi gagal) |
| 404 | Not Found (data tidak ditemukan) |
| 500 | Internal Server Error |

### Validasi

**POST /api/products:**
- `name`: wajib diisi, tidak boleh kosong
- `price`: wajib diisi, harus angka, tidak boleh negatif
- `stock`: wajib diisi, harus angka, tidak boleh negatif
- `category`: wajib diisi, tidak boleh kosong

**PUT /api/products/:id:**
- `price`: wajib diisi, harus angka, tidak boleh negatif
- `stock`: wajib diisi, harus angka, tidak boleh negatif

## 🔧 Troubleshooting

### Error: ER_ACCESS_DENIED_ERROR

Pastikan username dan password MySQL di file `.env` sudah benar.

### Error: ECONNREFUSED

Pastikan MySQL server sedang berjalan.

### Error: Unknown database 'product_db'

Jalankan script `database_setup.sql` untuk membuat database.

### Error: Cannot find module 'express'

Jalankan `npm install` untuk menginstall semua dependencies.

## 📝 Lisensi

Project ini dibuat untuk tujuan pembelajaran.

## 👨‍💻 Author

Mahasiswa - REST API Assignment

---

**Happy Coding! 🚀**