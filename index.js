const express = require('express');
const app = express();
const mongoose = require('mongoose');
const routesVendor = require('./routes/routes');
const routesFirm = require('./routes/firmroute');
const routesProducts = require('./routes/productsroute');
const cors = require('cors');
const bodyParser = require('body-parser'); 
const path = require('path');

app.use(cors());
app.use(bodyParser.json());
require('dotenv').config(); 
mongoose.connect(process.env.MONGO_DATABASE_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

const port = process.env.PORT || 4000;
app.use(express.json());

app.use('/vendor', routesVendor); 
app.use('/firm', routesFirm);
app.use('/product', routesProducts);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.listen(port, () => { 
    console.log(`Server is running on port ${port}`);
});
app.use('/', (req, res) => {
    console.log(req.method, req.url);
    res.send('Welcome to the Vendor Backend API');
});