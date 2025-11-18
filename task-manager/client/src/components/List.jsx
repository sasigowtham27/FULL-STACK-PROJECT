import { useEffect, useState } from "react";
import api from "../utils/api";
import TaskCard from "./TaskCard";
import AddTaskModal from "./AddTaskModal";
import { useDroppable } from "@dnd-kit/core";
import { AiOutlineDelete } from "react-icons/ai";


const List = ({ list }) => {
  const [tasks, setTasks] = useState([]);
  const [openTaskModal, setOpenTaskModal] = useState(false);
  const [editTitle, setEditTitle] = useState(false);
  const [titleText, setTitleText] = useState(list.title);

  const fetchTasks = async () => {
    const res = await api.get(`/cards/${list._id}`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const { setNodeRef } = useDroppable({
    id: list._id,
  });
  const saveTitle = async () => {
    try {
      await api.patch(`/lists/${list._id}`, {
        title: titleText,
      });
      setEditTitle(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div ref={setNodeRef} className="bg-white shadow p-4 w-64 rounded">
      {editTitle ? (
        <input
          value={titleText}
          onChange={(e) => setTitleText(e.target.value)}
          onBlur={saveTitle}
          autoFocus
          className="border p-1 w-full font-semibold"
        />
      ) : (
        <h3
          className="font-semibold text-lg mb-3 cursor-pointer"
          onClick={() => setEditTitle(true)}
        >
          {titleText}
        </h3>

        
      )}
<div className="flex justify-between items-center mb-3">
  {editTitle ? (
    <input
      value={titleText}
      onChange={(e) => setTitleText(e.target.value)}
      onBlur={saveTitle}
      autoFocus
      className="border p-1 w-full font-semibold"
    />
  ) : (
    <h3
      className="font-semibold text-lg cursor-pointer"
      onClick={() => setEditTitle(true)}
    >
      {titleText}
    </h3>
  )}
  <button
    onClick={async () => {
      if (!confirm("Delete this list? All tasks will be removed.")) return;
      await api.delete(`/lists/${list._id}`);
      window.location.reload();
    }}
    className="text-red-500 hover:text-red-700 ml-2"
  >
    <AiOutlineDelete size={18} />
  </button>
</div>
      <div className="flex flex-col gap-3 mb-3">
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} refresh={fetchTasks} />
        ))}
      </div>

      <button
        onClick={() => setOpenTaskModal(true)}
        className="bg-blue-500 text-white w-full py-1 rounded"
      >
        + Add Task
      </button>

      {openTaskModal && (
        <AddTaskModal
          listId={list._id}
          close={() => setOpenTaskModal(false)}
          refresh={fetchTasks}
        />
      )}
    </div>
  );
};

export default List;
