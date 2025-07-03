import React from 'react';
import AddEventForm from './AddEventForm';

function AddEvent() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Add New Event</h2>
        <AddEventForm />
      </div>
    </div>
  );
}

export default AddEvent;
