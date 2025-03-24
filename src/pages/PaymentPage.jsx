import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function PaymentPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const bookingData = location.state?.bookingData || null;

    useEffect(() => {
        if (!bookingData) {
            setError("No booking data found! Redirecting...");
            setTimeout(() => navigate("/"), 3000);
        } else {
            setIsLoading(false);
        }
    }, [bookingData, navigate]);

    const formatBookingData = () => {
        if (!bookingData || !bookingData.bookingDetails) {
            return null;
        }

        return {
            busId: bookingData.busId || "BUS123",
            totalFareAmount: bookingData.totalFareAmount || 500.0,
            bookingdetails: bookingData.bookingDetails.map((passenger) => ({
                seatNumber: passenger.seatNumber,
                name: passenger.name,
                age: passenger.age,
                email: passenger.email || "unknown@example.com",
                phone: passenger.phone || "0000000000",
            })),
        };
    };

    const handlePayment = async () => {
        const formattedBookingData = formatBookingData();
        if (!formattedBookingData) {
            setError("Invalid booking data!");
            return;
        }

        try {
            console.log("Formatted Booking Data:", formattedBookingData);
            alert("Payment successful!");

            await axios.post("http://localhost:8080/api/bookings", formattedBookingData, {
                headers: { "Content-Type": "application/json" },
            });

            navigate("/ticket", { state: { bookingData: formattedBookingData } });
        } catch (error) {
            console.error("Error saving booking:", error);
            setError("Payment failed. Please try again.");
        }
    };

    if (isLoading) return <h2 className="text-2xl font-semibold text-center">Loading...</h2>;
    if (error) return <h2 className="text-2xl font-semibold text-red-500 text-center">{error}</h2>;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
                <h1 className="text-3xl font-bold text-center mb-4">Payment Page</h1>
                <h2 className="text-xl text-gray-700 text-center mb-4">Total Amount: ${bookingData?.totalFareAmount}</h2>

                <h3 className="text-lg font-semibold mb-2">Passenger Details:</h3>
                <ul className="list-disc list-inside mb-4">
                    {bookingData?.bookingDetails?.map((passenger, index) => (
                        <li key={index} className="text-gray-700">
                            {passenger.name} - Seat {passenger.seatNumber}
                        </li>
                    ))}
                </ul>

                <button onClick={handlePayment} className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition">
                    Pay Now
                </button>
            </div>
        </div>
    );
}

export default PaymentPage;
