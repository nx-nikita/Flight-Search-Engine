import { useState } from "react";

interface Props {
  onChange: (filters: {
    stops?: number;
    maxPrice?: number;
    airlines: string[];
  }) => void;
}

export const Filters = ({ onChange }: Props) => {
  const [stops, setStops] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [airlines, setAirlines] = useState<string>("");

  const emitChange = (
    nextStops = stops,
    nextMaxPrice = maxPrice,
    nextAirlines = airlines
  ) => {
    onChange({
      stops: nextStops,
      maxPrice: nextMaxPrice,
      airlines: nextAirlines
        ? nextAirlines.split(",").map(a => a.trim().toLowerCase())
        : [],
    });
  };

  return (
      <div className="filters bg-white p-4 rounded-lg shadow mb-4 flex flex-wrap gap-4 items-end">
      <div>
        <label className="block text-sm">Max Stops</label>
        <input
          type="number"
          value={stops ?? ""}
          onChange={(e) => {
            const value =
              e.target.value === "" ? undefined : Number(e.target.value);
            setStops(value);
            emitChange(value);
          }}
          className="border rounded px-2 py-1"
          placeholder="Any"
        />
      </div>

      <div>
        <label className="block text-sm">Max Price</label>
        <input
          type="number"
          value={maxPrice ?? ""}
          onChange={(e) => {
            const value =
              e.target.value === "" ? undefined : Number(e.target.value);
            setMaxPrice(value);
            emitChange(stops, value);
          }}
          className="border rounded px-2 py-1"
          placeholder="Any"
        />
      </div>

      <div>
        <label className="block text-sm">Airlines</label>
        <input
          type="text"
          value={airlines}
          onChange={(e) => {
            setAirlines(e.target.value);
            emitChange(stops, maxPrice, e.target.value);
          }}
          className="border rounded px-2 py-1"
          placeholder="IndiGo,AirIndia"
        />
      </div>
    </div>
  );
};
 