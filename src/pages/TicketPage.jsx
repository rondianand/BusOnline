import { useLocation, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";

function TicketPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const bookingData = location.state?.bookingData;
    const ticketRef = useRef(null); // Reference to ticket content

    if (!bookingData) {
        return <h2 className="text-red-500 text-xl font-semibold">No ticket found! Redirecting...</h2>;
    }

    // Function to download ticket as PDF
    const downloadTicketPDF = () => {
        const input = ticketRef.current;
        html2canvas(input).then((canvas) => {
            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "mm", "a4"); // Portrait mode, mm units, A4 size
            pdf.addImage(imgData, "PNG", 10, 10, 190, 0); // Adjust dimensions
            pdf.save(`ticket-${bookingData.busId}.pdf`);

            // Navigate to the search page after download
            setTimeout(() => navigate("/search"), 1000);
        });
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
            <div 
                ref={ticketRef} 
                className="bg-white shadow-lg p-6 border border-gray-300 rounded-lg text-center w-fit"
            >
                <h1 className="text-2xl font-bold text-gray-700">Ticket Confirmation</h1>
                <h2 className="text-lg font-semibold text-gray-600">Bus ID: {bookingData.busId}</h2>
                <h3 className="text-lg font-semibold text-blue-500">Total Fare: ${bookingData.totalFareAmount}</h3>

                <h3 className="text-lg font-semibold text-gray-700 mt-4">Passengers:</h3>
                <ul className="list-disc list-inside text-gray-600">
                    {bookingData.bookingdetails.map((passenger, index) => (
                        <li key={index} className="mt-1">
                            {passenger.name} - Seat {passenger.seatNumber}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Button to Download Ticket as PDF */}
            <button 
                onClick={downloadTicketPDF} 
                className="mt-6 px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition duration-200"
            >
                Download PDF
            </button>
        </div>
    );
}

export default TicketPage;
