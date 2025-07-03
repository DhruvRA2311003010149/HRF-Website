// src/Context/EventContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const EventContext = createContext();

export function useEvent() {
  return useContext(EventContext);
}

export function EventProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await axios.get("http://localhost:3000/api/events");
        const data = res.data;

        // Ensure it's an array before setting
        if (Array.isArray(data)) {
          setEvents(data);
        } else if (data.events && Array.isArray(data.events)) {
          setEvents(data.events);
        } else {
          console.warn("Unexpected response format:", data);
          setEvents([]);
        }
      } catch (err) {
        console.error("Failed to fetch events", err);
        setEvents([]); // fallback
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  async function addEvent(eventData) {
    try {
      const res = await axios.post("/api/events", eventData);
      setEvents((prev) => [res.data, ...prev]);
      return { success: true };
    } catch (err) {
      console.error("Failed to add event", err);
      return { success: false, error: err };
    }
  }

  return (
    <EventContext.Provider value={{ events, loading, addEvent }}>
      {children}
    </EventContext.Provider>
  );
}
