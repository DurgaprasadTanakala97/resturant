const mongosse = require('mongoose');

const vendorSchema = new mongosse.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    firm:[
        {
            type: mongosse.Schema.Types.ObjectId,
            ref: 'firm'
        }
    ]
});
const Vendor = mongosse.model('vendor', vendorSchema);

module.exports = Vendor;
     
