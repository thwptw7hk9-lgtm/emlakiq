import express from "express";
import Listing from "../models/Listing.js";
import auth from "../middleware/auth.js";
import multer from "multer";

const router=express.Router();

const storage=multer.diskStorage({
destination:"uploads/",
filename:(req,file,cb)=>cb(null,Date.now()+file.originalname)
});
const upload=multer({storage});

router.get("/",async(req,res)=>{
const data=await Listing.find();
res.json(data);
});

router.post("/",auth,upload.single("image"),async(req,res)=>{
const item=await Listing.create({
title:req.body.title,
price:req.body.price,
location:req.body.location,
image:req.file?.filename,
userId:req.user.id
});
res.json(item);
});

router.delete("/:id",auth,async(req,res)=>{
await Listing.deleteOne({_id:req.params.id});
res.json({ok:true});
});

export default router;