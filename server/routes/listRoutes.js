import express from "express";
import {
  createList,
  getLists,
  updateList,
  deleteList,
} from "../controllers/listController.js";


const router = express.Router();

router.post("/", createList);
router.get("/:boardId", getLists);
router.patch("/:id", updateList);
router.delete("/:id", deleteList);


export default router;
