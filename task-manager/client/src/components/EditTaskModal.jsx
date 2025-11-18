import { useState } from "react";
import api from "../utils/api";

const EditTaskModal = ({ task, close, refresh }) => {
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/cards/${task._id}`, form);
      refresh();
      close();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Edit Task</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={form.title}
            placeholder="Task title"
            className="border p-2 w-full mb-3"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            value={form.description}
            placeholder="Description"
            className="border p-2 w-full mb-3"
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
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
    </div>
  );
};

export default EditTaskModal;
