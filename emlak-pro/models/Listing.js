import mongoose from "mongoose";
const ListingSchema = new mongoose.Schema({
title:String,
price:Number,
location:String,
image:String,
userId:String
});
export default mongoose.model("Listing",ListingSchema);