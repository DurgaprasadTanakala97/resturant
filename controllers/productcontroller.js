const productModel = require('../models/Product');
const multer = require('multer');
const Path = require('path');
const Firm = require('../models/Firm');
const multerStorage = multer.diskStorage({
    destination: (req, file, cb) => {   
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {    
      cb(null, Date.now() + Path.extension(file.originalname));
    }
});
const upload = multer({ storage: multerStorage });   

const addProduct = async(req, res) => {

    try{
       const { productName, price,category,bestSeller, description } = req.body;
       const image = req.file? req.file.originalname : undefined;
       const firmid = req.params.id;
       const firm = await Firm.findById(firmid);
       if(!firm){   
        return res.status(404).json({message:"Firm not found"});
       }
         const newProduct = new productModel({
            productName,
            price,
            category,   
            image,
            bestSeller,
            description,
            firm: firm._id
        });
        const saveProduct = await newProduct.save();    
        firm.products.push(saveProduct._id);
        await firm.save();
        return res.status(200).json({message:"Product added successfully", product: saveProduct});
    }
    catch (error) {
        return res.status(500).json({message:"Internal server error"});
    }
}

const getProductFirms = async (req, res) => {
  try {
    const firmID = req.params.id;
    const firm = await Firm.findById(firmID).populate('products');
    if (!firm) {
      return res.status(404).json({ message: 'Firm not found' });
    }
    const resturantName = firm.firmname;
    const products = await productModel.find({ firm: firmID });
    return res.status(200).json({ resturantName ,products  });
  } catch (error) {
     return res.status(500).json({ message: 'Internal server error' });
  }
};

const deleteProductById = async(req,res)=>{
  try {
    const productId = req.params.id;
    const deletedProduct = await productModel.findByIdAndDelete(productId);
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    } 
    return res.status(200).json({ message: 'Product deleted successfully' });

  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
   
} 
const addproduct = { addProduct: [upload.single('image'), addProduct], getProductFirms, deleteProductById };  
module.exports = addproduct;