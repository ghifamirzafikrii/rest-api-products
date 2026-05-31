// =====================================================
// FILE: routes/productRoutes.js
// Deskripsi: File ini mendefinisikan semua route/endpoint
//            untuk produk dan menghubungkan dengan controller
// =====================================================

// Mengimpor express untuk membuat router
const express = require('express');

// Membuat router baru dari express
const router = express.Router();

// Mengimpor controller untuk menangani request
const productController = require('../controllers/productController');

// =====================================================
// DEFINISI ROUTE
// Setiap route menghubungkan HTTP method dengan fungsi
// controller yang sesuai
// =====================================================

// Route untuk GET /api/products
// Mengambil semua data produk
router.get('/products', productController.getProducts);

// Route untuk POST /api/products
// Menambahkan produk baru
router.post('/products', productController.addProduct);

// Route untuk PUT /api/products/:id
// Mengupdate produk berdasarkan ID
// :id adalah parameter dinamis yang bisa diakses di controller
router.put('/products/:id', productController.updateProduct);

// Route untuk DELETE /api/products/:id
// Menghapus produk berdasarkan ID
// :id adalah parameter dinamis yang bisa diakses di controller
router.delete('/products/:id', productController.deleteProduct);

// =====================================================
// EXPORT MODULE
// Export router agar bisa digunakan di app.js
// =====================================================
module.exports = router;