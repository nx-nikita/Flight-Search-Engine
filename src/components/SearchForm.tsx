import { useState } from "react";

interface Props {
  onSearch: (params: any) => void;
}

export const SearchForm = ({ onSearch }: Props) => {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !departureDate) return;
    onSearch({ origin, destination, departureDate });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg shadow mb-4 flex flex-wrap gap-4 items-end"
    >
      <div>
        <label className="block text-sm font-medium">From</label>
        <input
          className="border rounded px-2 py-1"
          placeholder="JFK"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">To</label>
        <input
          className="border rounded px-2 py-1"
          placeholder="LAX"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Departure</label>
        <input
          type="date"
          className="border rounded px-2 py-1"
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
      >
        Search Flights
      </button>
    </form>
  );
};
