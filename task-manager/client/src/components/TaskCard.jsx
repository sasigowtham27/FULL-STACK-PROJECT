import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import EditTaskModal from "./EditTaskModal";
import { AiOutlineDelete } from "react-icons/ai";
import api from "../utils/api";

const TaskCard = ({ task, refresh }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task._id,
  });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  const [openEdit, setOpenEdit] = useState(false);
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      await api.delete(`/cards/${task._id}`);
      refresh();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={style}
        className="bg-gray-100 p-3 rounded shadow-sm cursor-pointer relative"
      >
        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 text-red-500 hover:text-red-700"
        >
          <AiOutlineDelete size={18} />
        </button>

        <div onDoubleClick={() => setOpenEdit(true)}>
          <p className="font-medium">{task.title}</p>
          {task.description && (
            <p className="text-sm text-gray-600">{task.description}</p>
          )}
        </div>
      </div>

      {openEdit && (
        <EditTaskModal
          task={task}
          refresh={refresh}
          close={() => setOpenEdit(false)}
        />
      )}
    </>
  );
};

export default TaskCard;
