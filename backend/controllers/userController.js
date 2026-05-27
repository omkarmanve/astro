const User=require("../models/User")

exports.getUsers=async(req,res)=>{

try{

const users=await User.find()

res.json(users)

}
catch(err){

res.status(500).json({
message:err.message
})

}

}

exports.getAstrologers=async(req,res)=>{

try{

const astrologers=
await User.find({

role:"astrologer"

})

res.json(astrologers)

}
catch(err){

res.status(500).json({
message:err.message
})

}

}

exports.getProfile=async(req,res)=>{

try{

const user=await User.findById(
req.user._id
)

res.json(user)

}
catch(err){

res.status(500).json({
message:err.message
})

}

}

exports.updateProfile=async(req,res)=>{

try{

const updatedUser=
await User.findByIdAndUpdate(

req.params.id,

req.body,

{new:true}

)

res.json(updatedUser)

}
catch(err){

res.status(500).json({
message:err.message
})

}

}