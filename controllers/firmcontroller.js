const Vendor = require('../models/vendor');
const Firm = require('../models/Firm');
const multer = require('multer');
const Path = require('path');

const multerStorage = multer.diskStorage({
    destination: (req, file, cb) => {   
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {    
      cb(null, Date.now() + Path.extname(file.originalname));
    }
});
const upload = multer({ storage: multerStorage });          
const addFirm = async(req, res) => {
    try{
    const { firmname, area, categorey, region, offers } = req.body;  
    const image = req.file? req.file.originalname : undefined;   

    const vendor = await Vendor.findById(req.vendorId);
    if (!vendor) {
        return res.status(404).json({ message: 'Vendor not found' });
    }  

    const newFirm = new Firm({
        firmname,
        area,   
        categorey,
        region,
        offers, 
        image,
        vendor: vendor._id
    });
    const saveFirm = await newFirm.save();
    vendor.firm.push(saveFirm._id);
    await vendor.save();

    return res.status(200).json({ message: 'Firm added successfully', firm: newFirm }); 
    }
    catch (error) {         
        console.error('Error adding firm:', error); 
        return res.status(500).json({ message: 'Internal server error' });
    }       
}

const deleteFirmById = async(req,res)=>{
  try {
    const firmId = req.params.id;
    const deletedFirm = await Firm.findByIdAndDelete(firmId);
    if (!deletedFirm) {
      return res.status(404).json({ message: 'Firm not found' });
    } 
    return res.status(200).json({ message: 'Firm deleted successfully' });

  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
   
} 
module.exports = { addFirm: [upload.single('image'), addFirm],deleteFirmById };