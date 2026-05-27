const router=require("express").Router()

router.get("/",(req,res)=>{

res.json({

message:"Chat API"

})

})

module.exports=router