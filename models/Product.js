const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true,   
    },
   price:{
    type:Number,
    required:true,
   },
   category:[
    {
        type:String,
        enum:['veg','non-veg']
    }
   ],
    image:{
        type:String
    },
    bestSeller:{
        type:String
    },
    description:{
        type:String
    },
firm: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Firm' 
  }
]
});
const products = mongoose.model('product', productSchema);
module.exports = products;