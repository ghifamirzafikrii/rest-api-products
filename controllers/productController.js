// =====================================================
// FILE: controllers/productController.js
// Deskripsi: File ini berisi semua logika bisnis
//            (business logic) untuk handling request
//            dan response dari setiap endpoint
// =====================================================

// Mengimpor model untuk akses database
const productModel = require('../models/productModel');

// =====================================================
// FUNGSI: getProducts
// Endpoint: GET /api/products
// Deskripsi: Mengambil semua data produk
// =====================================================
async function getProducts(req, res) {
    try {
        // Memanggil fungsi getAllProducts dari model
        const products = await productModel.getAllProducts();

        // Cek apakah data kosong
        if (products.length === 0) {
            // Jika data kosong, kirim response sukses dengan data kosong
            return res.status(200).json({
                success: true,
                message: 'Data produk kosong',
                data: []
            });
        }

        // Jika berhasil, kirim response sukses dengan data
        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data produk',
            data: products,
            total: products.length
        });

    } catch (error) {
        // Tangani error database atau server
        console.error('Error di getProducts:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat mengambil data produk',
            error: error.message
        });
    }
}

// =====================================================
// FUNGSI: addProduct
// Endpoint: POST /api/products
// Deskripsi: Menambahkan produk baru
// Validasi:
//   - name: wajib diisi
//   - price: wajib diisi
//   - stock: wajib diisi
//   - category: wajib diisi
// =====================================================
async function addProduct(req, res) {
    try {
        // Ambil data dari body request
        const { name, price, stock, category } = req.body;

        // =========================================
        // VALIDASI INPUT
        // Memastikan semua field wajib terisi
        // =========================================

        // Cek apakah name ada dan tidak kosong
        if (!name || name.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Nama produk wajib diisi'
            });
        }

        // Cek apakah price ada dan tidak kosong
        if (price === undefined || price === null || price === '') {
            return res.status(400).json({
                success: false,
                message: 'Harga produk wajib diisi'
            });
        }

        // Cek apakah stock ada dan tidak kosong
        if (stock === undefined || stock === null || stock === '') {
            return res.status(400).json({
                success: false,
                message: 'Stok produk wajib diisi'
            });
        }

        // Cek apakah category ada dan tidak kosong
        if (!category || category.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Kategori produk wajib diisi'
            });
        }

        // =========================================
        // VALIDASI TIPE DATA
        // Memastikan price dan stock adalah angka
        // =========================================
        if (typeof price !== 'number' || isNaN(price)) {
            return res.status(400).json({
                success: false,
                message: 'Harga harus berupa angka'
            });
        }

        if (typeof stock !== 'number' || isNaN(stock)) {
            return res.status(400).json({
                success: false,
                message: 'Stok harus berupa angka'
            });
        }

        // =========================================
        // VALIDASI NILAI
        // Memastikan price dan stock bernilai positif
        // =========================================
        if (price < 0) {
            return res.status(400).json({
                success: false,
                message: 'Harga tidak boleh kurang dari 0'
            });
        }

        if (stock < 0) {
            return res.status(400).json({
                success: false,
                message: 'Stok tidak boleh kurang dari 0'
            });
        }

        // =========================================
        // BUAT PRODUK BARU
        // Memanggil fungsi createProduct dari model
        // =========================================
        const result = await productModel.createProduct(
            name.trim(),
            price,
            stock,
            category.trim()
        );

        // =========================================
        // AMBIL DATA PRODUK YANG BARU DIBUAT
        // Untuk ditampilkan dalam response
        // =========================================
        const newProduct = await productModel.getProductById(result.insertId);

        // Kirim response sukses
        res.status(201).json({
            success: true,
            message: 'Produk berhasil ditambahkan',
            data: newProduct
        });

    } catch (error) {
        // Tangani error database atau server
        console.error('Error di addProduct:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat menambahkan produk',
            error: error.message
        });
    }
}

// =====================================================
// FUNGSI: updateProduct
// Endpoint: PUT /api/products/:id
// Deskripsi: Mengupdate harga dan stok produk berdasarkan ID
// Validasi:
//   - price: wajib diisi
//   - stock: wajib diisi
// =====================================================
async function updateProduct(req, res) {
    try {
        // Ambil ID dari parameter URL
        const { id } = req.params;

        // Ambil data dari body request
        const { price, stock } = req.body;

        // =========================================
        // VALIDASI PARAMETER ID
        // Memastikan ID valid
        // =========================================
        if (!id || isNaN(parseInt(id))) {
            return res.status(400).json({
                success: false,
                message: 'ID produk tidak valid'
            });
        }

        // =========================================
        // VALIDASI INPUT
        // Memastikan price dan stock terisi
        // =========================================

        // Cek apakah price ada dan tidak kosong
        if (price === undefined || price === null || price === '') {
            return res.status(400).json({
                success: false,
                message: 'Harga produk wajib diisi'
            });
        }

        // Cek apakah stock ada dan tidak kosong
        if (stock === undefined || stock === null || stock === '') {
            return res.status(400).json({
                success: false,
                message: 'Stok produk wajib diisi'
            });
        }

        // =========================================
        // VALIDASI TIPE DATA
        // Memastikan price dan stock adalah angka
        // =========================================
        if (typeof price !== 'number' || isNaN(price)) {
            return res.status(400).json({
                success: false,
                message: 'Harga harus berupa angka'
            });
        }

        if (typeof stock !== 'number' || isNaN(stock)) {
            return res.status(400).json({
                success: false,
                message: 'Stok harus berupa angka'
            });
        }

        // =========================================
        // VALIDASI NILAI
        // Memastikan price dan stock bernilai positif
        // =========================================
        if (price < 0) {
            return res.status(400).json({
                success: false,
                message: 'Harga tidak boleh kurang dari 0'
            });
        }

        if (stock < 0) {
            return res.status(400).json({
                success: false,
                message: 'Stok tidak boleh kurang dari 0'
            });
        }

        // =========================================
        // CEK APAKAH PRODUK DENGAN ID TERSEBUT ADA
        // Jika tidak ada, return error 404
        // =========================================
        const existingProduct = await productModel.getProductById(parseInt(id));

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        // =========================================
        // UPDATE PRODUK
        // Memanggil fungsi updateProduct dari model
        // =========================================
        const result = await productModel.updateProduct(parseInt(id), price, stock);

        // =========================================
        // CEK APAKAH ADA DATA YANG BERUBAH
        // Jika affectedRows = 0, berarti tidak ada perubahan
        // =========================================
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        // =========================================
        // AMBIL DATA PRODUK YANG SUDAH DIUPDATE
        // Untuk ditampilkan dalam response
        // =========================================
        const updatedProduct = await productModel.getProductById(parseInt(id));

        // Kirim response sukses
        res.status(200).json({
            success: true,
            message: 'Produk berhasil diupdate',
            data: updatedProduct
        });

    } catch (error) {
        // Tangani error database atau server
        console.error('Error di updateProduct:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat mengupdate produk',
            error: error.message
        });
    }
}

// =====================================================
// FUNGSI: deleteProduct
// Endpoint: DELETE /api/products/:id
// Deskripsi: Menghapus produk berdasarkan ID
// =====================================================
async function deleteProduct(req, res) {
    try {
        // Ambil ID dari parameter URL
        const { id } = req.params;

        // =========================================
        // VALIDASI PARAMETER ID
        // Memastikan ID valid
        // =========================================
        if (!id || isNaN(parseInt(id))) {
            return res.status(400).json({
                success: false,
                message: 'ID produk tidak valid'
            });
        }

        // =========================================
        // CEK APAKAH PRODUK DENGAN ID TERSEBUT ADA
        // Jika tidak ada, return error 404
        // =========================================
        const existingProduct = await productModel.getProductById(parseInt(id));

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        // =========================================
        // HAPUS PRODUK
        // Memanggil fungsi deleteProduct dari model
        // =========================================
        const result = await productModel.deleteProduct(parseInt(id));

        // =========================================
        // CEK APAKAH PRODUK BERHASIL DIHAPUS
        // Jika affectedRows = 0, berarti produk tidak ada
        // =========================================
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        // Kirim response sukses
        res.status(200).json({
            success: true,
            message: 'Produk berhasil dihapus',
            data: existingProduct
        });

    } catch (error) {
        // Tangani error database atau server
        console.error('Error di deleteProduct:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat menghapus produk',
            error: error.message
        });
    }
}

// =====================================================
// EXPORT MODULE
// Export semua fungsi controller
// =====================================================
module.exports = {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
};