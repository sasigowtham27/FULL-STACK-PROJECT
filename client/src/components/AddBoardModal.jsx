import { useState } from "react";
import api from "../utils/api";

const AddBoardModal = ({ close, refresh }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/boards", form);

      refresh();
      close(); 
    } catch (error) {
      console.log("Board create error:", error);
      alert("Failed to create board");
    }
  };

  return (
    <div className="modal-bg">
      <div className="modal-box">
        <h2 className="text-xl font-bold mb-4">Create New Board</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Board Title"
            className="border p-2 w-full mb-3"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            placeholder="Description"
            className="border p-2 w-full mb-3"
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <div className="flex justify-end gap-2">
            <button type="button" onClick={close} className="btn-light">
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary"
              
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBoardModal;
