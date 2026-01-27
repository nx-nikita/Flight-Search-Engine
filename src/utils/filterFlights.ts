import type { Flight } from "../types/flight";

export const filterFlights = (flights: Flight[], filters: any): Flight[] => {
  return flights.filter((flight) => {
const stopsMatch = filters.stops === undefined || flight.stops <= filters.stops;
    const maxPriceMatch = filters.maxPrice === undefined || flight.price <= filters.maxPrice;
const airlineMatch =
      !filters.airlines?.length ||
      filters.airlines.some((a: string) =>
        flight.airline.toLowerCase().includes(a)
      );

    return stopsMatch && maxPriceMatch && airlineMatch;
  });
};
