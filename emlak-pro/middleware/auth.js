import jwt from "jsonwebtoken";
export default function(req,res,next){
const token=req.headers.authorization;
if(!token)return res.status(401).json({msg:"no token"});
try{
req.user=jwt.verify(token,process.env.JWT_SECRET);
next();
}catch(e){res.status(401).json({msg:"invalid"});}
}