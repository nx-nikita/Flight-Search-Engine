import { useState, useEffect } from "react";
import axios from "axios";

export function useAmadeusToken() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const clientId = import.meta.env.VITE_AMADEUS_API_KEY;
        const clientSecret = import.meta.env.VITE_AMADEUS_API_SECRET;

        const params = new URLSearchParams();
        params.append("grant_type", "client_credentials");
        params.append("client_id", clientId);
        params.append("client_secret", clientSecret);

        const res = await axios.post(
          "https://test.api.amadeus.com/v1/security/oauth2/token",
          params
        );

        setToken(res.data.access_token);
      } catch (error) {
        console.error("Error fetching Amadeus token:", error);
      }
    };

    fetchToken();
  }, []);

  return token;
}
