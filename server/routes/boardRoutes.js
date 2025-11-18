import express from "express";
import {
  createBoard,
  getBoards,
  getSingleBoard,
  updateBoard,
  deleteBoard,
} from "../controllers/boardController.js";

const router = express.Router();

router.post("/", createBoard);
router.get("/", getBoards);
router.get("/:id", getSingleBoard);
router.patch("/:id", updateBoard);
router.delete("/:id", deleteBoard);


export default router;
