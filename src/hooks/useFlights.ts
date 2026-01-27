import { useState, useEffect } from "react";
import { searchFlights } from "../api/amadeus";
import type { Flight } from "../types/flight";
import { filterFlights } from "../utils/filterFlights";

export const useFlights = (searchParams: any, filters: any) => {
  const [rawFlights, setRawFlights] = useState<Flight[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 1️⃣ Fetch flights
  useEffect(() => {
    if (!searchParams.origin || !searchParams.destination || !searchParams.departureDate) {
      setRawFlights([]);
      setFlights([]);
      return;
    }

    setLoading(true);
    setError(null);

    searchFlights(searchParams)
      .then((data) => {
        const mapped = data.map((f: any) => ({
          id: f.id,
          price: Number(f.price.total),
          currency: f.price.currency,
          airline: f.validatingAirlineCodes?.[0] ?? "N/A",
          duration: f.itineraries?.[0]?.duration ?? "",
          stops: f.itineraries?.[0]?.segments.length - 1,
          departure: f.itineraries[0].segments[0].departure.at,
          arrival: f.itineraries[0].segments.slice(-1)[0].arrival.at,
        }));

        setRawFlights(mapped);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [searchParams]);

  // 2️⃣ Apply filters (REAL-TIME)
  useEffect(() => {
    setFlights(filterFlights(rawFlights, filters));
  }, [filters, rawFlights]);

  return { flights, loading, error };
};
