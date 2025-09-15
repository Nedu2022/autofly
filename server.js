const express = require("express");
const fetch = require("node-fetch");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
app.use(express.json());

const AMADEUS_API_KEY = process.env.AMADEUS_API_KEY;
const AMADEUS_API_SECRET = process.env.AMADEUS_API_SECRET;

async function getAccessToken() {
  const response = await fetch(
    "https://test.api.amadeus.com/v1/security/oauth2/token",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: AMADEUS_API_KEY,
        client_secret: AMADEUS_API_SECRET,
      }),
    }
  );
  return response.json();
}

app.post("/search-flights", async (req, res) => {
  const {
    origin,
    destination,
    departureDate,
    returnDate,
    adults,
    kids,
    travelClass,
    stops,
  } = req.body;

  try {
    const token = await getAccessToken();
    const nonStop = stops === "direct" ? true : false;
    const response = await fetch(
      `https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=${origin}&destinationLocationCode=${destination}&departureDate=${departureDate}&${
        returnDate ? `returnDate=${returnDate}&` : ""
      }&adults=${adults}&children=${kids}&travelClass=${travelClass}&nonStop=${nonStop}&currencyCode=USD&max=5`,
      {
        headers: {
          Authorization: `Bearer ${token.access_token}`,
        },
      }
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/airline/:code", async (req, res) => {
    const { code } = req.params;

    try {
        const token = await getAccessToken();

        const response = await fetch(
            `https://test.api.amadeus.com/v1/reference-data/airlines?airlineCodes=${code}`,
            {
                headers: {
                    Authorization: `Bearer ${token.access_token}`,
                },
            }
        );

        const data = await response.json();

        if (data.data && data.data.length > 0) {
            const airline = data.data[0];
            res.json({
                code: airline.iataCode,
                name: airline.businessName || airline.commonName,
                logo: "✈️",
            });
        } else {
            res.json({
                code,
                name: "unknown Airline",
                logo: "✈️",
            });
        }
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
})

app.listen(5500, () => {
  console.log("Server is running on port 5500");
});
