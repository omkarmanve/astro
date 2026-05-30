import Astrologer from "../models/Astrologer.js";

export const getProfile = async (
  req,
  res
) => {
  try {
    const astrologer =
      await Astrologer.findOne({
        userId: req.user._id,
      });

    res.status(200).json({
      astrologer,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const updateProfile = async (
  req,
  res
) => {
  try {

    const {
      name,
      bio,
      experience,
    } = req.body;

    let astrologer =
      await Astrologer.findOne({
        userId: req.user._id,
      });

    if (!astrologer) {

      astrologer =
        new Astrologer({
          userId: req.user._id,
        });

    }

    astrologer.name = name;
    astrologer.bio = bio;
    astrologer.experience =
      experience;

    if (req.file) {

      astrologer.profileImage =
        req.file.path;

    }

    await astrologer.save();

    res.status(200).json({
      success: true,
      astrologer,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const getAllAstrologers = async (
  req,
  res
) => {
  try {

    const astrologers =
      await Astrologer.find();

    res.status(200).json(
      astrologers
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};