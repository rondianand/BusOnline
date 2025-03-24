import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function SelectSeats() {
    const { busId } = useParams();
    const navigate = useNavigate();

    const [bus, setBus] = useState(null);
    const [totalSeats, setTotalSeats] = useState(0);
    const [numSeats, setNumSeats] = useState(1);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bookedSeats, setBookedSeats] = useState([]);
    const [passengerDetails, setPassengerDetails] = useState({});
    const [farePerSeat, setFarePerSeat] = useState(600);

    const totalFareAmount = selectedSeats.length * farePerSeat;

    useEffect(() => {
        const fetchBusDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/buses/${busId}`);
                setBus(response.data);
                setFarePerSeat(response.data.fare);
                setTotalSeats(response.data.seats);
            } catch (error) {
                console.error("Error fetching bus details:", error);
            }
        };
        fetchBusDetails();
    }, [busId]);

    useEffect(() => {
        const fetchBookedSeats = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/bookings/${busId}`);
                if (response.data && Array.isArray(response.data)) {
                    const booked = response.data.map((booking) => booking.seatNumber);
                    setBookedSeats(booked);
                } else {
                    setBookedSeats([]);
                }
            } catch (error) {
                setBookedSeats([]);
            }
        };
        fetchBookedSeats();
    }, [busId]);

    const handleSeatClick = (seat) => {
        if (bookedSeats.includes(seat)) return;
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter((s) => s !== seat));
            const updatedDetails = { ...passengerDetails };
            delete updatedDetails[seat];
            setPassengerDetails(updatedDetails);
        } else {
            if (selectedSeats.length < numSeats) {
                setSelectedSeats([...selectedSeats, seat]);
            } else {
                alert(`You can only select ${numSeats} seat(s).`);
            }
        }
    };

    const handleInputChange = (seat, field, value) => {
        setPassengerDetails({
            ...passengerDetails,
            [seat]: { ...passengerDetails[seat], [field]: value },
        });
    };

    const handleProceedToPayment = async (e) => {
        e.preventDefault();
        if (selectedSeats.length !== numSeats) {
            alert(`Please select exactly ${numSeats} seat(s).`);
            return;
        }
        for (let seat of selectedSeats) {
            const details = passengerDetails[seat];
            if (!details || !details.name || !details.age || !details.email || !details.phone) {
                alert(`Please fill in all details for Seat ${seat}`);
                return;
            }
        }
        const bookingData = {
            busId: busId,
            totalFareAmount: totalFareAmount,
            bookingDetails: selectedSeats.map((seat) => ({
                seatNumber: seat,
                name: passengerDetails[seat].name,
                age: passengerDetails[seat].age,
                email: passengerDetails[seat].email,
                phone: passengerDetails[seat].phone,
            })),
        };
        navigate("/payment", { state: { bookingData } });
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Bus Seat Booking</h1>
            <h2 className="text-lg">Bus ID: {busId}</h2>
            <h2 className="text-lg">Fare per seat: ₹{farePerSeat}</h2>
            <h2 className="text-lg font-semibold">Total Fare: ₹{totalFareAmount}</h2>
            <form onSubmit={handleProceedToPayment} className="mt-4">
                <label className="block mb-2">Select Number of Seats:</label>
                <select 
                    className="border p-2 rounded"
                    value={numSeats} 
                    onChange={(e) => setNumSeats(parseInt(e.target.value))}
                >
                    {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>{num}</option>
                    ))}
                </select>
                <h3 className="mt-4 font-bold">Select Your Seats:</h3>
                <div className="grid grid-cols-6 gap-2 mt-2">
                    {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seat) => (
                        <button
                            key={seat}
                            type="button"
                            className={`p-2 border rounded w-12 text-center transition-all 
                                ${bookedSeats.includes(seat) ? "bg-red-400 cursor-not-allowed" : 
                                selectedSeats.includes(seat) ? "bg-green-500 text-white" : "bg-gray-200"}`}
                            onClick={() => handleSeatClick(seat)}
                            disabled={bookedSeats.includes(seat)}
                        >
                            {seat}
                        </button>
                    ))}
                </div>
                <h3 className="mt-4 font-bold">Enter Passenger Details:</h3>
                {selectedSeats.map((seat) => (
                    <div key={seat} className="border p-4 my-2 rounded">
                        <h4 className="font-semibold">Seat {seat}</h4>
                        <input className="block border p-2 my-1 w-full" type="text" placeholder="Name" 
                            value={passengerDetails[seat]?.name || ""} 
                            onChange={(e) => handleInputChange(seat, "name", e.target.value)} required />
                        <input className="block border p-2 my-1 w-full" type="number" placeholder="Age" 
                            value={passengerDetails[seat]?.age || ""} 
                            onChange={(e) => handleInputChange(seat, "age", e.target.value)} required />
                        <input className="block border p-2 my-1 w-full" type="email" placeholder="Email" 
                            value={passengerDetails[seat]?.email || ""} 
                            onChange={(e) => handleInputChange(seat, "email", e.target.value)} required />
                        <input className="block border p-2 my-1 w-full" type="tel" placeholder="Phone" 
                            value={passengerDetails[seat]?.phone || ""} 
                            onChange={(e) => handleInputChange(seat, "phone", e.target.value)} required />
                    </div>
                ))}
                <button type="submit" className="bg-blue-500 text-white p-2 rounded mt-4">Proceed to Payment</button>
            </form>
        </div>
    );
}
export default SelectSeats;
