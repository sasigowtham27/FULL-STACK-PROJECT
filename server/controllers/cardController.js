import Card from "../models/Card.js";

// CREATE CARD
export const createCard = async (req, res) => {
  try {
    const { title, description, listId } = req.body;

    const card = await Card.create({
      title,
      description,
      listId,
    });

    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCardsByList = async (req, res) => {
  try {
    const cards = await Card.find({ listId: req.params.listId });
    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// MOVE CARD
export const moveCard = async (req, res) => {
  try {
    const { newListId } = req.body;

    const updated = await Card.findByIdAndUpdate(
      req.params.id,
      { listId: newListId },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE CARD
export const updateCard = async (req, res) => {
  try {
    const updated = await Card.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE CARD
export const deleteCard = async (req, res) => {
  try {
    await Card.findByIdAndDelete(req.params.id);
    res.json({ message: "Card deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
