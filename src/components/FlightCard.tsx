import type { Flight } from "../types/flight";

export const FlightCard = ({ flight }: { flight: Flight }) => (
  <div className="border rounded-lg shadow p-4 mb-4 hover:shadow-lg transition flex justify-between items-center">
    <div>
      <h3 className="font-semibold text-lg">{flight.airline}</h3>
      <p>{new Date(flight.departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} → {new Date(flight.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
      <p className="text-sm text-gray-500">{flight.stops === 0 ? "Non-stop" : flight.stops + " Stop(s)"} · {flight.duration}</p>
    </div>
    <div className="text-right">
      <p className="font-bold text-lg">{flight.currency} {flight.price}</p>
      <button className="bg-blue-600 text-white px-4 py-1 rounded mt-2 hover:bg-blue-700">Select</button>
    </div>
  </div>
);
