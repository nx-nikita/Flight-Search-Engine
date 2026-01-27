import { useState } from "react";
import { SearchForm } from "../components/SearchForm";
import { Filters } from "../components/Filters";
import { FlightCard } from "../components/FlightCard";
import { PriceGraph } from "../components/PriceGraph";
import { Loader } from "../components/Loader";
import { useFlights } from "../hooks/useFlights";

export const Home = () => {
  const [searchParams, setSearchParams] = useState({});
  const [filters, setFilters] = useState({});
  const { flights, loading, error } = useFlights(searchParams, filters);

  // ✅ 1. Loading state
  if (loading) {
    return (
      <div className="p-4 max-w-4xl mx-auto">
        <Loader/>
      </div>
    );
  }

  // ✅ 2. Error state
  if (error) {
    return (
      <div className="p-4 max-w-4xl mx-auto">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl mb-4">Flight Search Engine</h1>

      <SearchForm onSearch={setSearchParams} />
      <Filters onChange={setFilters} />

    

{!loading && flights.length === 0 && (
        <p className="mt-6 text-gray-500 text-center">
          No flights found. Try changing search or filters.
        </p>
      )}
        <>
         {flights.length > 0 && <PriceGraph flights={flights} />}


          <div className="flight-list mt-4">
            {flights.map(f => (
              <FlightCard key={f.id} flight={f} />
            ))}
          </div>
        </>
    
    </div>
  );
};
