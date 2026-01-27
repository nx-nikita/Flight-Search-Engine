import axios from "axios";





const API_KEY = import.meta.env.VITE_AMADEUS_API_KEY;
const API_SECRET = import.meta.env.VITE_AMADEUS_API_SECRET;

let token: string | null = null;
let tokenExpiry: number | null = null;

export const getToken = async () => {
  if (token && tokenExpiry && Date.now() < tokenExpiry) {
    return token;
  }

  const response = await axios.post(
    "https://test.api.amadeus.com/v1/security/oauth2/token",
    new URLSearchParams({
      grant_type: "client_credentials",
      client_id: API_KEY,
      client_secret: API_SECRET,
    }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  token = response.data.access_token;
  tokenExpiry = Date.now() + response.data.expires_in * 1000;

  return token;
};

export const searchFlights = async (params: {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults?: number;
}) => {
  if (!params.origin || !params.destination || !params.departureDate) {
    throw new Error("Missing required parameters");
  }

  if (params.origin === params.destination) {
    throw new Error("Origin and destination cannot be the same");
  }

  try {
    const accessToken = await getToken();

    const response = await axios.get(
      "https://test.api.amadeus.com/v2/shopping/flight-offers",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
  originLocationCode: params.origin.toUpperCase(),
  destinationLocationCode: params.destination.toUpperCase(),
          departureDate: params.departureDate,
          ...(params.returnDate && { returnDate: params.returnDate }),
          adults: params.adults || 1,
          max: 12,
        },
      }
    );

    return response.data.data.sort(
      (a: any, b: any) =>
        Number(a.price.total) - Number(b.price.total)
    );
  } catch (error: any) {
    console.error(
      "Amadeus API Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};
