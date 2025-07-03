// src/components/events/Content.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";
import { useEvent } from "../../Context/EventContext";

function Content() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { events, loading } = useEvent();

  function handleAddEventClick() {
    if (!user) {
      navigate("/login", { state: { from: "/add-event" } });
    } else {
      navigate("/add-event");
    }
  }

  if (loading) return <p>Loading events...</p>;
  const staticEvents = [
    {
      title: "Blood Donation Camp",
      date: "2025-07-20",
      description:
        "Help save lives by participating in our blood donation event.",
      img: "https://azimpremjiuniversity.edu.in/media/photos/events/2024-blood-donation-drive/Blood-donation-poster-1.jpg",
    },
  ];
  const allEvents = [...events, ...staticEvents];

  return (
    <div className="bg-[#FFFFFF]  p-4 min-h-screen mt-20">
      {/*<div>
        <button
          className="border border-pink-400 rounded-2xl px-4 py-2 mb-6 hover:bg-pink-500 hover:text-amber-50 text-pink-400"
          onClick={handleAddEventClick}
        >
          Add Event
        </button>
      </div>*/}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-15">
        {allEvents.map((event, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-xl border border-white/30 bg-white/10 backdrop-blur-md text-black transition-transform hover:scale-[1.02]"
          >
            {event.img && (
              <img
                src={event.img}
                alt={event.title}
                className="w-full h-[180px] object-cover"
              />
            )}

            <div className="p-4 space-y-3">
              <h2 className="text-xl font-bold text-center">{event.title}</h2>
              <p className="text-sm text-center text-gray-700">
                📅 {new Date(event.date).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-800 leading-relaxed line-clamp-4">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Content;
