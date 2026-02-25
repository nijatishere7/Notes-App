// Icons
import { MdEdit } from "react-icons/md";
import { FaTrash } from "react-icons/fa";

export const Note = ({ id, text, editHandler, deleteHandler }) => {
  return (
    <div className="bg-yellow-100 p-4 rounded-lg shadow-md flex flex-col justify-between h-48">
      <div className="text-xl wrap-break-word">{text}</div>
      <div className="flex justify-end mt-4 gap-2">
        <span className="flex-1 pt-4 text-gray-600">
          {new Date().toLocaleDateString("en-Us", {
            hour: "2-digit",
            minute: "2-digit",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          })}
        </span>
        <button
          onClick={() => deleteHandler(id)}
          className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition duration-200"
        >
          <FaTrash />
        </button>
        <button
          onClick={() => editHandler(id, text)}
          className="bg-blue-500 text-white px-3 py-2 rounded text-xl hover:bg-blue-600 transition duration-200"
        >
          <MdEdit />
        </button>
      </div>
    </div>
  );
};
