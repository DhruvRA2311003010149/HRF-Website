import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../../Context/EventContext";  // adjust the path if needed

function AddEventForm() {
  const { addEvent } = useContext(EventContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !date || !description) {
      alert("Please fill all fields");
      return;
    }

    const result = await addEvent({ title, date, description });

    if (result.success) {
      // Clear form fields if you want (optional)
      setTitle("");
      setDate("");
      setDescription("");
      
      // Redirect to events page after successful submission
      navigate("/events");  // or the route you use to show all events
    } else {
      alert("Failed to add event. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-slate-700 rounded-md">
      <h2 className="text-2xl font-bold mb-4 text-amber-50">Add New Event</h2>

      <label className="block mb-2 text-amber-50">Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-4 p-2 rounded"
        placeholder="Event Title"
      />

      <label className="block mb-2 text-amber-50">Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full mb-4 p-2 rounded"
      />

      <label className="block mb-2 text-amber-50">Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-4 p-2 rounded"
        rows={4}
        placeholder="Write event details here..."
      />

      <button
        type="submit"
        className="bg-amber-500 text-slate-900 font-bold py-2 px-4 rounded hover:bg-amber-400"
      >
        Submit Event
      </button>
    </form>
  );
}

export default AddEventForm;
