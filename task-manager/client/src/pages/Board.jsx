import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";
import List from "../components/List";
import AddListModal from "../components/AddListModal";

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

const Board = () => {
  const { id } = useParams();
  const [board, setBoard] = useState({});
  const [lists, setLists] = useState([]);
  const [openListModal, setOpenListModal] = useState(false);

  const fetchBoardData = async () => {
    const boardRes = await api.get(`/boards/${id}`);
    const listRes = await api.get(`/lists/${id}`);

    setBoard(boardRes.data);
    setLists(listRes.data);
  };

  useEffect(() => {
    fetchBoardData();
  }, []);
  const sensors = useSensors(useSensor(PointerSensor));
  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const newListId = over.id;

    try {
      await api.patch(`/cards/move/${taskId}`, {
        newListId,
      });
      fetchBoardData();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-5">{board.title}</h1>

      <button
        onClick={() => setOpenListModal(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-5"
      >
        + Add List
      </button>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-5 overflow-x-auto">
          {lists.map((list) => (
            <List key={list._id} list={list} />
          ))}
        </div>
      </DndContext>

      {openListModal && (
        <AddListModal
          boardId={id}
          close={() => setOpenListModal(false)}
          refresh={fetchBoardData}
        />
      )}
    </div>
  );
};

export default Board;
