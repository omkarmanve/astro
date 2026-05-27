const express=require("express");

const router=express.Router();

const {
getAstrologers,
createAstrologer
}=require("../controllers/astrologerController");

router.get("/",getAstrologers);

router.post("/",createAstrologer);

module.exports=router;