import express from "express";

import Chat from "../models/Chat.js";

const router = express.Router();

router.post(
  "/start-chat",
  async (req, res) => {
    try {
      const { userId, astrologerId } =
        req.body;

      let chat = await Chat.findOne({
        userId,
        astrologerId,
      });

      if (!chat) {
        chat = await Chat.create({
          userId,
          astrologerId,
          messages: [],
        });
      }

      res.json(chat);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

router.post(
  "/send-message",
  async (req, res) => {
    try {
      const { chatId, sender, text } =
        req.body;

      const chat =
        await Chat.findById(chatId);

      chat.messages.push({
        sender,
        text,
      });

      await chat.save();

      res.json(chat);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

export default router;