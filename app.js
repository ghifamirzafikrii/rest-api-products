// =====================================================
// FILE: app.js
// Deskripsi: File utama (entry point) dari aplikasi
//            Berfungsi untuk mengkonfigurasi dan
//            menjalankan server Express
// =====================================================

// =====================================================
// IMPORT MODULE
// Memuat semua module yang diperlukan
// =====================================================

// express - Framework web untuk Node.js
const express = require('express');

// cors - Middleware untuk mengizinkan request dari domain lain
const cors = require('cors');

// dotenv - Module untuk membaca file .env
require('dotenv').config();

// Mengimpor router untuk products
const productRoutes = require('./routes/productRoutes');

// Mengimpor fungsi testConnection untuk verifikasi database
const { testConnection } = require('./config/db');

// =====================================================
// INISIALISASI APLIKASI EXPRESS
// Membuat instance aplikasi Express
// =====================================================
const app = express();

// =====================================================
// MIDDLEWARE
// Fungsi yang diproses sebelum request mencapai route
// =====================================================

// Middleware CORS - Mengizinkan request dari domain lain
// Ini diperlukan agar API bisa diakses dari frontend/postman
app.use(cors());

// Middleware express.json - Parsing body request menjadi JSON
// Ini memungkinkan kita menerima data JSON dari client
app.use(express.json());

// Middleware express.urlencoded - Parsing data form (optional)
// Berguna jika client mengirim data dalam format URL-encoded
app.use(express.urlencoded({ extended: true }));

// =====================================================
// ROUTES
// Mendefinisikan route utama untuk API
// =====================================================

// Route dasar untuk health check
// GET /api
app.get('/api', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API Product Service Running Successfully!',
        version: '1.0.0',
        endpoints: {
            get_all_products: 'GET /api/products',
            add_product: 'POST /api/products',
            update_product: 'PUT /api/products/:id',
            delete_product: 'DELETE /api/products/:id'
        }
    });
});

// Mount router untuk /api
// Semua route dari productRoutes akan diawali dengan /api
app.use('/api', productRoutes);

// =====================================================
// ERROR HANDLING MIDDLEWARE
// Fungsi untuk menangani error yang tidak terduga
// =====================================================

// 404 - Route Not Found
// Dijalankan jika request tidak cocok dengan route manapun
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} tidak ditemukan`
    });
});

// 500 - Internal Server Error
// Dijalankan jika terjadi error yang tidak terduga
app.use((err, req, res, next) => {
    console.error('Error tidak terduga:', err);
    res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan server',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// =====================================================
// MULAI SERVER
// Menjalankan server pada port yang ditentukan
// =====================================================

// Ambil port dari environment variable atau gunakan default 3000
const PORT = process.env.PORT || 3000;

// Fungsi untuk menjalankan server
async function startServer() {
    try {
        // Test koneksi database terlebih dahulu
        console.log('\n========================================');
        console.log('   PRODUCT API - Starting Server...');
        console.log('========================================\n');

        const dbConnected = await testConnection();

        if (!dbConnected) {
            console.error('✗ Gagal terhubung ke database. Pastikan MySQL berjalan dan konfigurasi .env benar.');
            console.log('\n Untuk bantuan, lihat README.md\n');
            process.exit(1);
        }

        // Jika koneksi berhasil, jalankan server
        app.listen(PORT, () => {
            console.log('\n========================================');
            console.log('   🚀 Server berhasil dijalankan!');
            console.log('========================================');
            console.log(`   📍 URL: http://localhost:${PORT}`);
            console.log(`   📦 API Base URL: http://localhost:${PORT}/api`);
            console.log('========================================');
            console.log('\n Endpoint yang tersedia:');
            console.log(`   GET    /api/products     - Ambil semua produk`);
            console.log(`   POST   /api/products     - Tambah produk baru`);
            console.log(`   PUT    /api/products/:id - Update produk`);
            console.log(`   DELETE /api/products/:id - Hapus produk`);
            console.log(`   GET    /api              - Health check\n`);
        });

    } catch (error) {
        console.error('✗ Gagal menjalankan server:', error.message);
        process.exit(1);
    }
}

// Jalankan server
startServer();

// =====================================================
// CATATAN:
// - Untuk development, gunakan 'npm run dev'
//   yang akan menjalankan nodemon (auto-reload)
// - Untuk production, gunakan 'npm start'
// =====================================================