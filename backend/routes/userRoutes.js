import express from "express";

import protect from "../middleware/roleMiddleware.js";

import {authorize} from
"../middleware/roleMiddleware.js";

const router=express.Router();

router.get(
"/admin",

protect,

authorize("admin"),

(req,res)=>{

res.json("Admin panel")

}

)

router.get(
"/astrologer",

protect,

authorize("astrologer"),

(req,res)=>{

res.json("Astrologer panel")

}

)

router.get(
"/user",

protect,

authorize("user"),

(req,res)=>{

res.json("User panel")

}

)

export default router;