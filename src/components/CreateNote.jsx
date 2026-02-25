// Icons
import { FaSave } from "react-icons/fa";

export const CreateNote = ({ inputText, setInputText, saveHandler }) => {
  return (
    <>
      <div className="bg-yellow-100 p-4 rounded-lg shadow-md flex flex-col justify-between h-48">
        <textarea
          cols={10}
          rows={5}
          placeholder="Create a new note..."
          value={inputText}
          maxLength={200}
          onChange={(e) => setInputText(e.target.value)}
          className="text-xl resize-none bg-transparent outline-none w-full h-32"
        />
        <div className="flex justify-between items-center mt-4">
          <span className="text-gray-600 pt-4">{inputText.length}/200</span>
          <button
            className="bg-green-500 text-white text-xl px-3 py-2 rounded hover:bg-green-600 transition duration-200"
            onClick={saveHandler}
          >
            <FaSave />
          </button>
        </div>
      </div>
    </>
  );
};
