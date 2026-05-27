const router=require("express").Router()

const {

sendMessage,
getChats

}=require("../controllers/chatController")

const {

protect

}=require("../middleware/authMiddleware")

router.post(

"/send",

protect,

sendMessage

)

router.get(

"/:userId",

protect,

getChats

)

module.exports=router