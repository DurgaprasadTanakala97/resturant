const express = require('express');
const registerUser = require('../controllers/vendorcontroller');
const router = express.Router();
router.post('/register', registerUser.registerVendor);
router.post('/login', registerUser.loginVendor);
router.get('/all-vendors', registerUser.getallvendors);
router.get('/single-vendor/:id', registerUser.getVendorById);
module.exports = router;