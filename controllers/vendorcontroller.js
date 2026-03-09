const Vendor = require('../models/vendor');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();    
const registerVendor = async (req, res) => {  
    const { username, email, password } = req.body;
    try {
        const existingVendor = await Vendor.findOne({ email });
        if (existingVendor) {
            return res.status(400).json({ message: 'Vendor with this email already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newVendor = new Vendor({
            username,
            email,
            password: hashedPassword
        });
        await newVendor.save();
        return res.status(200).json({ message: 'Vendor registered successfully' });
       
        
    } catch (error) {
        console.error('Error checking existing vendor:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

const loginVendor = async (req, res) => {
    const { email, password } = req.body;
    try {
        const vendor = await Vendor.findOne({ email });
        if (!vendor) {
            return res.status(400).json({ message: 'Invalid email ' });
        }       
        const isPasswordValid = await bcrypt.compare(password, vendor.password);        
        if (!isPasswordValid) { 
            return res.status(400).json({ message: 'Invalid password' });  
        }
    const token = jwt.sign({vendorId: vendor._id}, process.env.JWT_SECRET, { expiresIn: '1h' });
        console.log('Login successful, token generated:', token);
        return res.status(200).json({ message: 'Login successful' ,token});
    } catch (error) {
        console.error('Error during login:', error);
        return res.status(500).json({ message: 'Internal server error' });
    } 
};
const getallvendors = async (req, res) => {
        try{
            const vendors = await Vendor.find().populate('firm');
            res.status(200).json({message:"All vendors fetched successfully",vendors});   
        }
        catch(error){
            return res.status(500).json({ message: 'Internal server error' });
        }
}

const getVendorById  = async (req, res) => {
    const vendorByid = req.params.id;
    try{
        const vendorid = await Vendor.findById(vendorByid);
        if(!vendorid){
            return res.status(404).json({message:"Vendor not found"});
        }
        res.status(200).json({message:"Vendor fetched successfully",vendorid});  
    }
    catch(error){
        return res.status(500).json({ message: 'Internal server error' });
    }
}
module.exports = {registerVendor, loginVendor, getallvendors, getVendorById};     