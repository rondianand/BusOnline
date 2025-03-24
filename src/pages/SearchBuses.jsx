import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SearchBuses() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [buses, setBuses] = useState([]);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    axios
      .get("http://localhost:8080/api/buses/search", {
        params: { source, destination, date },
      })
      .then((response) => setBuses(response.data))
      .catch((error) => console.error("Error fetching buses:", error));
  };

  const handleSelectSeats = (busId) => {
    navigate(`/select-seats/${busId}`);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-lg shadow">
      <h2 className="text-2xl font-semibold text-center mb-4">Search Buses</h2>
      <form onSubmit={handleSearch} className="grid gap-4">
        <input
          type="text"
          placeholder="Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
          className="p-2 border rounded-md w-full"
        />
        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
          className="p-2 border rounded-md w-full"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="p-2 border rounded-md w-full"
        />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
          Search
        </button>
      </form>
      <div className="mt-6">
        {buses.length > 0 ? (
          <ul className="space-y-4">
            {buses.map((bus) => (
              <li key={bus.id} className="p-4 bg-white rounded-lg shadow">
                <p className="text-lg font-medium">Bus Number: {bus.busNumber}</p>
                <p>Fare: ₹{bus.fare}</p>
                <p>Source: {bus.source} → Destination: {bus.destination}</p>
                <p>Starting Time: {bus.startingTime}</p>
                <p>Departure Date: {bus.departureDate}</p>
                <button
                  onClick={() => handleSelectSeats(bus.id)}
                  className="mt-2 bg-green-600 text-white py-1 px-3 rounded-md hover:bg-green-700"
                >
                  Select Seats
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-600 mt-4">No buses found</p>
        )}
      </div>
    </div>
  );
}

export default SearchBuses;
