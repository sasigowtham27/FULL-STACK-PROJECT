import List from "../models/List.js";

// CREATE LIST
export const createList = async (req, res) => {
  try {
    const { boardId, title } = req.body;

    const list = await List.create({
      boardId,
      title,
    });

    res.status(201).json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET LISTS 
export const getLists = async (req, res) => {
  try {
    const { boardId } = req.params;
    const lists = await List.find({ boardId });
    res.json(lists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE LIST TITLE
export const updateList = async (req, res) => {
  try {
    const updatedList = await List.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title },
      { new: true }
    );
    res.json(updatedList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE LIST
export const deleteList = async (req, res) => {
  try {
    await List.findByIdAndDelete(req.params.id);
    res.json({ message: "List deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
