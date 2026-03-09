const express = require('express');
const router = express.Router();
const verifyToken = require('../midlewar/auth');
const firmController = require('../controllers/firmcontroller');
const path = require('path');
router.post('/add-firm',verifyToken,firmController.addFirm);
router.get('uploads/:image', (req, res) => {
    const imageName = req.params.image;
    res.headersSent('content-type', 'image/jpeg');
    res.sendFile(path.join(__dirname, '../uploads', imageName));
});
router.delete('/delete-firm/:id',firmController.deleteFirmById);
module.exports = router;