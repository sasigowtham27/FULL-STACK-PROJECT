import { useEffect, useState } from "react";
import api from "../utils/api";
import BoardCard from "../components/BoardCard";
import AddBoardModal from "../components/AddBoardModal";

const Dashboard = () => {
  const [boards, setBoards] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Fetch boards on load
  const fetchBoards = async () => {
    try {
      const res = await api.get("/boards");
      setBoards(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Your Boards</h1>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Board
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {boards.length > 0 ? (
    
          boards.map((board) => (
  <BoardCard key={board._id} board={board} refresh={fetchBoards} />
))

        ) : (
          <p>No boards found</p>
        )}
      </div>
      {isOpen && (
        <AddBoardModal close={() => setIsOpen(false)} refresh={fetchBoards} />
      )}
    </div>
  );
};

export default Dashboard;
