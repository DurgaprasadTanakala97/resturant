const express = require('express');
const router = express.Router();
const productcontroller = require('../controllers/productcontroller');
router.post('/add-products/:id',productcontroller.addProduct);
router.get('/:id/products',productcontroller.getProductFirms);
router.get('uploads/:image', (req, res) => {
    const imageName = req.params.image;
    res.headersSent('content-type', 'image/jpeg');
    res.sendFile(path.join(__dirname, '../uploads', imageName));
});
router.delete('/delete-product/:id',productcontroller.deleteProductById);
module.exports = router;

