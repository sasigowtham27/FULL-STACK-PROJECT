import Board from "../models/Board.js";

// CREATE BOARD
export const createBoard = async (req, res) => {
  try {
    const { title, description } = req.body;

    const board = await Board.create({
      title,
      description,
    });

    res.status(201).json(board);
  } catch (error) {
      console.log("CREATE BOARD ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOARDS
export const getBoards = async (req, res) => {
  try {
    const boards = await Board.find();
    res.json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE BOARD
export const getSingleBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    res.json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE BOARD
export const deleteBoard = async (req, res) => {
  try {
    await Board.findByIdAndDelete(req.params.id);
    res.json({ message: "Board deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// UPDATE BOARD
export const updateBoard = async (req, res) => {
  try {
    const updated = await Board.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title, description: req.body.description },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
