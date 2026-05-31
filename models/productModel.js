// =====================================================
// FILE: models/productModel.js
// Deskripsi: File ini berisi semua operasi database
//            untuk tabel products (CRUD operations)
// =====================================================

// Mengimpor pool koneksi dari config/db.js
const { pool } = require('../config/db');

// =====================================================
// FUNGSI: getAllProducts
// Deskripsi: Mengambil semua data produk dari database
// Return: Array of objects (data produk)
// =====================================================
async function getAllProducts() {
    try {
        // Query SQL untuk mengambil semua produk
        // Diurutkan berdasarkan ID secara descending (terbaru dulu)
        const query = 'SELECT * FROM products ORDER BY id DESC';

        // Eksekusi query menggunakan promise (async/await)
        const [rows] = await pool.execute(query);

        // Kembalikan hasil query
        return rows;
    } catch (error) {
        // Jika terjadi error, lempar error untuk ditangkap controller
        throw new Error(`Error saat mengambil data produk: ${error.message}`);
    }
}

// =====================================================
// FUNGSI: createProduct
// Deskripsi: Menambahkan produk baru ke database
// Parameter:
//   - name: Nama produk
//   - price: Harga produk
//   - stock: Stok produk
//   - category: Kategori produk
// Return: Object hasil insert
// =====================================================
async function createProduct(name, price, stock, category) {
    try {
        // Query SQL untuk insert produk baru
        // Menggunakan parameterized query untuk keamanan (mencegah SQL injection)
        const query = `
            INSERT INTO products (name, price, stock, category)
            VALUES (?, ?, ?, ?)
        `;

        // Eksekusi query dengan parameter
        // pool.execute mengembalikan array: [results, fields]
        const [results] = await pool.execute(query, [name, price, stock, category]);

        // Kembalikan hasil insert
        // insertId adalah ID produk yang baru dibuat
        return {
            insertId: results.insertId,
            affectedRows: results.affectedRows
        };
    } catch (error) {
        // Jika terjadi error, lempar error untuk ditangkap controller
        throw new Error(`Error saat membuat produk: ${error.message}`);
    }
}

// =====================================================
// FUNGSI: updateProduct
// Deskripsi: Mengupdate harga dan stok produk berdasarkan ID
// Parameter:
//   - id: ID produk yang akan diupdate
//   - price: Harga baru
//   - stock: Stok baru
// Return: Object hasil update
// =====================================================
async function updateProduct(id, price, stock) {
    try {
        // Query SQL untuk update produk berdasarkan ID
        const query = `
            UPDATE products
            SET price = ?, stock = ?
            WHERE id = ?
        `;

        // Eksekusi query dengan parameter
        const [results] = await pool.execute(query, [price, stock, id]);

        // Kembalikan hasil update
        return {
            affectedRows: results.affectedRows,
            changedRows: results.changedRows
        };
    } catch (error) {
        // Jika terjadi error, lempar error untuk ditangkap controller
        throw new Error(`Error saat mengupdate produk: ${error.message}`);
    }
}

// =====================================================
// FUNGSI: deleteProduct
// Deskripsi: Menghapus produk berdasarkan ID
// Parameter:
//   - id: ID produk yang akan dihapus
// Return: Object hasil delete
// =====================================================
async function deleteProduct(id) {
    try {
        // Query SQL untuk delete produk berdasarkan ID
        const query = 'DELETE FROM products WHERE id = ?';

        // Eksekusi query dengan parameter
        const [results] = await pool.execute(query, [id]);

        // Kembalikan hasil delete
        return {
            affectedRows: results.affectedRows
        };
    } catch (error) {
        // Jika terjadi error, lempar error untuk ditangkap controller
        throw new Error(`Error saat menghapus produk: ${error.message}`);
    }
}

// =====================================================
// FUNGSI: getProductById
// Deskripsi: Mengambil satu produk berdasarkan ID
// Parameter:
//   - id: ID produk yang akan diambil
// Return: Object data produk atau null jika tidak ditemukan
// =====================================================
async function getProductById(id) {
    try {
        // Query SQL untuk mengambil satu produk berdasarkan ID
        const query = 'SELECT * FROM products WHERE id = ?';

        // Eksekusi query dengan parameter
        const [rows] = await pool.execute(query, [id]);

        // Jika produk ditemukan, return objek pertama
        // Jika tidak ditemukan, return null
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        // Jika terjadi error, lempar error untuk ditangkap controller
        throw new Error(`Error saat mengambil produk: ${error.message}`);
    }
}

// =====================================================
// EXPORT MODULE
// Export semua fungsi agar bisa digunakan oleh controller
// =====================================================
module.exports = {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductById
};