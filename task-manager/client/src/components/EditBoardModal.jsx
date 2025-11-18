import { useState, useEffect } from "react";
import api from "../utils/api";

const EditBoardModal = ({ board, onClose, refresh }) => {
  const [form, setForm] = useState({ title: "", description: "" });

  useEffect(() => {
    if (board) {
      setForm({
        title: board.title || "",
        description: board.description || "",
      });
    }
  }, [board]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/boards/${board._id}`, form);
      refresh && refresh();
      onClose && onClose();
    } catch (err) {
      console.error("Failed to update board", err);
      alert(err?.response?.data?.message || "Failed to update board");
    }
  };

  if (!board) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-96 shadow"
      >
        <h2 className="text-xl font-semibold mb-4">Edit Board</h2>

        <label className="block mb-2 text-sm font-medium">Title</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <label className="block mb-2 text-sm font-medium">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border p-2 mb-4 rounded"
          rows={4}
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBoardModal;
