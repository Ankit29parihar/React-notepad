import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [notes, setNotes] = useState([]);

  const handleAddNote = (e) => {
    e.preventDefault();

    const copy = [...notes];

    copy.unshift({ title, details }); // unshift adds element at the start of array
    setNotes(copy);
    console.log(notes);

    setTitle("");
    setDetails("");
  };

  const titleHandleChange = (e) => {
    setTitle(e.target.value);
    // console.log(e.target.value);
  };

  const detailsHandleChange = (e) => {
    setDetails(e.target.value);
  };

  const deleteNote = (e) => {
    const copy = [...notes];
    copy.splice(e, 1);
    setNotes(copy);
  }

  return (
    <div className="lg:flex h-screen">
      <form
        action=""
        className=" lg:w-3/4 flex p-10 flex-col gap-4 items-start"
        onSubmit={(e) => {
          handleAddNote(e);
        }}
      >
        <h2 className="font-bold text-4xl">Add Notes</h2>
        <input
          type="text"
          name="heading"
          id="heading"
          placeholder="Enter notes heading"
          className="p-3 border-2 rounded w-full outline-none"
          value={title}
          onChange={(e) => {
            titleHandleChange(e);
          }}
        />

        <textarea
          name=""
          id=""
          placeholder="Write details here.."
          className="border-2 rounded p-3 h-60  w-full outline-none"
          value={details}
          onChange={(e) => {
            detailsHandleChange(e);
          }}
        ></textarea>

        <button
          type="submit"
          className="border-1 active:scale-95 outline-none w-full bg-white text-black px-4 py-3"
        >
          Add Note
        </button>
      </form>

      {/* recent notes */}
      <div className="p-10 lg:w-2/5 lg:border-l-2 h-screen overflow-y-auto">
        <h2 className="font-bold text-4xl mb-5">Recent Notes</h2>
        <div className="flex flex-wrap gap-4 justify-start">
          {notes.map((note, idx) => (
            <div
              key={idx}
              className="bg-[url('https://png.pngtree.com/thumb_back/fh260/background/20210430/pngtree-yellow-vintage-note-paper-background-with-stripes-image_697102.jpg')] bg-cover text-black p-4 rounded-2xl w-45 h-50 flex flex-col justify-between gap-4 shadow-lg"
            >
              <div>
                <h3 className="font-bold text-lg leading-tight mb-2">
                  {note.title}
                </h3>
                <p className="leading-tight text-xs font-semibold text-gray-600">
                  {note.details}
                </p>
              </div>

              <button onClick={(idx) => {
                deleteNote(idx);
              }} className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
