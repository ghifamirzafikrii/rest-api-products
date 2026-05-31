// =====================================================
// FILE: config/db.js
// Deskripsi: File ini berfungsi untuk membuat koneksi
//            ke database MySQL menggunakan mysql2/promise
// =====================================================

// Memuat dotenv untuk membaca file .env
require('dotenv').config();

// Mengimpor mysql2 dengan promise support
const mysql = require('mysql2/promise');

// =====================================================
// KONFIGURASI DATABASE
// Variabel diambil dari file .env
// =====================================================
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',      // Host database (default: localhost)
    user: process.env.DB_USER || 'root',           // Username MySQL
    password: process.env.DB_PASSWORD || '',       // Password MySQL
    database: process.env.DB_NAME || 'product_db', // Nama database
};

// =====================================================
// POOL KONEKSI DATABASE
// Membuat pool koneksi agar bisa digunakan ulang
// =====================================================
const pool = mysql.createPool({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password,
    database: dbConfig.database,

    // Konfigurasi tambahan untuk performance
    waitForConnections: true,      // Tunggu koneksi jika pool penuh
    connectionLimit: 10,           // Maksimal 10 koneksi dalam pool
    queueLimit: 0                  // Tidak ada limit antrian
});

// =====================================================
// FUNGSI UNTUK TEST KONEKSI DATABASE
// Digunakan untuk memverifikasi koneksi saat server starts
// =====================================================
async function testConnection() {
    try {
        // Coba mengambil satu koneksi dari pool
        const connection = await pool.getConnection();

        // Jika berhasil, tampilkan pesan sukses
        console.log('✓ Koneksi database berhasil terhubung!');

        // Jangan lupa release koneksi kembali ke pool
        connection.release();

        return true;
    } catch (error) {
        // Jika gagal, tampilkan pesan error
        console.error('✗ Gagal terhubung ke database:', error.message);
        return false;
    }
}

// =====================================================
// EXPORT MODULE
// export pool dan fungsi testConnection
// =====================================================
module.exports = {
    pool,           // Pool koneksi untuk digunakan di model
    testConnection  // Fungsi untuk test koneksi
};