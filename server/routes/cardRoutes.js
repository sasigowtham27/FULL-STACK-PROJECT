import express from "express";
import {
  createCard,
  getCardsByList,
  moveCard,
  updateCard,
  deleteCard,
} from "../controllers/cardController.js";

const router = express.Router();

router.post("/", createCard);
router.get("/:listId", getCardsByList);
router.patch("/move/:id", moveCard);
router.patch("/:id", updateCard);
router.delete("/:id", deleteCard);

export default router;
