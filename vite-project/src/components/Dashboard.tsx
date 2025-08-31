import React, { useState } from "react";

const Dashboard: React.FC = () => {
  const [notes, setNotes] = useState<string[]>(["Note 1", "Note 2"]);

  const handleAddNote = () => {
    const newNote = `Note ${notes.length + 1}`;
    setNotes([...notes, newNote]);
  };

  const handleDeleteNote = (index: number) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <div className="flex justify-between items-center p-4 bg-white shadow">
        <div className="flex items-center gap-2">
          <span className="text-xl">🔆</span>
          <h2 className="text-lg font-bold">Dashboard</h2>
        </div>
        <button className="text-blue-500 font-semibold">Sign Out</button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center flex-grow p-4">
        {/* Welcome Card */}
        <div className="w-full max-w-md bg-white p-6 rounded-lg shadow mb-6 text-center">
          <h1 className="text-xl font-bold mb-2">Welcome, Jonas Khanwald !</h1>
          <p className="text-gray-600">Email: xxxxxx@xxxx.com</p>
        </div>

        {/* Create Note */}
        <button
          onClick={handleAddNote}
          className="w-full max-w-md bg-blue-500 text-white py-3 rounded-lg font-semibold mb-6"
        >
          Create Note
        </button>

        {/* Notes List */}
        <div className="w-full max-w-md">
          <h2 className="text-lg font-semibold mb-2">Notes</h2>
          {notes.map((note, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-white border rounded-lg p-3 mb-2 shadow-sm"
            >
              <span>{note}</span>
              <button
                onClick={() => handleDeleteNote(index)}
                className="text-red-500 hover:text-red-700"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
