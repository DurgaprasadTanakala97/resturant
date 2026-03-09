const mongoose = require('mongoose');
const vendor = require('./vendor');
const firmSchema = new mongoose.Schema({
    firmname:{
        type:String,
        required:true,
    },
    area:{
        type:String,
        required:true,
    },
    categorey:{
        type:[
            {
                type:String,
                enum:['veg','non-veg']
            }
        ]   
    },
    region:{
        type:[
            {
                type:String,
                enum:['north-indian','south-indian','bakery','fast-food','chinese','italian']
            }
        ]
    },
    offers:{
        type:String,
    },
    image:{
        type:String
    },
    vendor:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'vendor'
        }
    ],
     products:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product'
        }
    ]
});

const Firm = mongoose.model('firm', firmSchema);

module.exports = Firm;
  