import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [buses, setBuses] = useState([]);
  const [newBus, setNewBus] = useState({
    busNumber: "",
    name: "",
    seats: "",
    fare: "",
    source: "",
    destination: "",
    startingTime: "",
    departureDate: "",
  });

  const navigate = useNavigate();

  const changevalue = (e) => {
    setNewBus({ ...newBus, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  const fetchBuses = async () => {
    const response = await axios.get("http://localhost:8080/api/buses");
    setBuses(response.data);
  };

  const handleAddBus = async () => {
    await axios.post("http://localhost:8080/api/buses", newBus);
    alert("Added successfully");
    fetchBuses();
  };

  const handleDeleteBus = async (id) => {
    await axios.delete(`http://localhost:8080/api/buses/${id}`);
    alert("Deleted successfully");
    fetchBuses();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Admin Dashboard</h2>
      
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Add New Bus</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.keys(newBus).map((key) => (
            <input
              key={key}
              type={key === "fare" || key === "seats" ? "number" : key === "startingTime" ? "time" : key === "departureDate" ? "date" : "text"}
              name={key}
              placeholder={key.replace(/([A-Z])/g, " $1").trim()}
              value={newBus[key]}
              onChange={changevalue}
              className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ))}
        </div>
        <button
          onClick={handleAddBus}
          className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add Bus
        </button>
      </div>

      <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Manage Buses</h3>
        <ul className="divide-y divide-gray-200">
          {buses.map((bus) => (
            <li key={bus.id} className="p-4 flex justify-between items-center">
              <span className="text-gray-800 font-medium">
                {bus.busNumber} - {bus.name} | {bus.source} → {bus.destination} | Seats: {bus.seats} | Fare: ₹{bus.fare}
              </span>
              <button
                onClick={() => handleDeleteBus(bus.id)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AdminDashboard;
