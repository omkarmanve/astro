import express from "express";
import User from "../models/User.js";

const router = express.Router();


// GET ALL USERS
router.get("/users", async (req, res) => {
  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});


// SEARCH USER
router.get("/search", async (req, res) => {

  try {

    const keyword = req.query.keyword;

    const users = await User.find({
      name: {
        $regex: keyword,
        $options: "i"
      }
    });

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// DELETE USER
router.delete("/user/:id", async (req, res) => {

  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// TOTAL USERS
router.get("/total-users", async (req, res) => {

  try {

    const totalUsers = await User.countDocuments({
      role: "user"
    });

    res.json({
      totalUsers
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// ASTROLOGERS LIST
router.get("/astrologers", async (req, res) => {

  try {

    const astrologers = await User.find({
      role: "astrologer"
    });

    res.json(astrologers);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

export default router;