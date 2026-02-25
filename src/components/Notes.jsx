// Hooks
import { useEffect, useState } from "react";

// Components
import { Note } from "./Note";
import { CreateNote } from "./CreateNote";

// Uuid
import { v4 as uuid } from "uuid";

export const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [inputText, setInputText] = useState("");
  const [editToggle, setEditToggle] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  const editHandler = (id, text) => {
    setEditToggle(id);
    setInputText(text);
  };

  const saveHandler = () => {
    if (editToggle) {
      setNotes(
        notes.map((note) =>
          note.id === editToggle ? { ...note, text: inputText } : note,
        ),
      );
    } else {
      setNotes((prevNotes) => [
        ...prevNotes,
        {
          id: uuid(),
          text: inputText,
        },
      ]);
    }
    setInputText("");
    setEditToggle(null);
    setShowCreate(false);
  };

  const deleteHandler = (id) => {
    const newNotes = notes.filter((n) => n.id !== id);
    setNotes(newNotes);
  };

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("Notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("Notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <>
      <div className="flex justify-center">
        <button
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition duration-200 mt-10"
          onClick={() => {
            setShowCreate(!showCreate);
            setEditToggle(null);
            setInputText("");
          }}
        >
          {showCreate ? "Close" : "Add New Note"}
        </button>
      </div>
      <div className="max-w-300 mx-auto grid gap-5 p-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(300px,1fr))] mt-8">
        {showCreate && (
          <CreateNote
            inputText={inputText}
            setInputText={setInputText}
            saveHandler={saveHandler}
            onCancel={() => setShowCreate(false)}
          />
        )}

        {notes.map((note) =>
          editToggle === note.id ? (
            <CreateNote
              inputText={inputText}
              setInputText={setInputText}
              saveHandler={saveHandler}
            />
          ) : (
            <Note
              key={note.id}
              id={note.id}
              text={note.text}
              editHandler={editHandler}
              deleteHandler={deleteHandler}
            />
          ),
        )}
      </div>
    </>
  );
};
