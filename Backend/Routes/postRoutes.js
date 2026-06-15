import express from 'express';
import * as dotenv from 'dotenv';
import {v2 as cloudinary} from 'cloudinary';

import Post from '../database/model/mongoose.js';
dotenv.config();

const router = express.Router();
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
router.route('/').get(async(req,res)=>{
   try {
     const posts = await Post.find({});
     res.status(200).json({success:true,data:posts});
   } catch (error) {
     res.status(500).json({success:false,message:error});
   }
})
router.route('/').post(async(req, res) => {
    try {
        const { name, prompt, photo } = req.body;
        
        // 1. Upload to Cloudinary
        const photoUrl = await cloudinary.uploader.upload(photo);
        
        // 2. Create entry in Database
        const newPost = await Post.create({
            name,
            prompt,
            photo: photoUrl.url,
        });
        
        res.status(201).json({ success: true, data: newPost });
    } catch (error) { // 3. Added the error parameter
        console.error("Upload Error: ", error);
        res.status(500).json({ success: false, message: error.message || "Something went wrong" });
    }
});

export default router;