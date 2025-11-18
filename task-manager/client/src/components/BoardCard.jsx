import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EditBoardModal from "./EditBoardModal";
import api from "../utils/api";

const BoardCard = ({ board, refresh }) => {
  const navigate = useNavigate();
  const [openEdit, setOpenEdit] = useState(false);


const deleteBoard = async (id) => {
  try {
    await api.delete(`/boards/${id}`);
    refresh();
  } catch (err) {
    console.log("Delete error:", err);
    alert("Failed to delete board");
  }
};

  return (
    <>
      <div className="bg-white p-5 rounded shadow cursor-pointer hover:shadow-lg transition relative">
        <div
          className="board-card"
          onClick={() => navigate(`/board/${board._id}`)}
        >
          <h3 className="text-lg font-semibold">{board.title}</h3>
          <p className="text-sm text-gray-500 mt-1">
            {board.description || "No description"}
          </p>
        </div>

       
        <div className="absolute top-2 right-2 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation(); 
              setOpenEdit(true);
            }}
            className="btn-light"
           
          >
            Edit
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm("Are you sure you want to delete this board?")) {
                deleteBoard(board._id);
              }
            }}
            className="text-sm px-2 py-1 border rounded bg-red-50 hover:bg-red-100 text-red-600"
          >
            Delete
          </button>
        </div>
      </div>

      {openEdit && (
        <EditBoardModal
          board={board}
          onClose={() => setOpenEdit(false)}
          refresh={refresh}
        />
      )}
    </>
  );
};

export default BoardCard;
