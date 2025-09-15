const { Code } = require("firebase/data-connect");

const userNameEl = document.querySelector('#userName');
const userEmailEl = document.querySelector('#userEmail');
const logoutBtn = document.querySelector('.logout-btn');
const userAvatarEl = document.querySelector('#userAvatar');

const flightForm = document.querySelector('#flightSearchForm');
const origin = document.querySelector('#origin');
const destination = document.querySelector('#to');
const departureDate = document.querySelector('#departure');
const returnDate = document.querySelector('#return');
const counterBtn = document.querySelectorAll('.counter-btn');
const travelClass = document.getElementById("class");
const flightType = document.getElementById("stops");
const result = document.querySelector('.results-container');
const adultsCounter = document.getElementById("adults");
const childrenCounter = document.getElementById("children");
const adultBtns = document.querySelectorAll(".passenger-selector:first-child .counter-btn");
const childBtns = document.querySelectorAll(".passenger-selector:last-child .counter-btn");

const userName = localStorage.getItem('firstName');
const userEmail = localStorage.getItem('email');
const firstChar = userName[0].toUpperCase();
const departureName = await getAirportName(departure.iataCode);
const arrivalName = await getAirportName(arrival.iataCode);

if (userName && userEmail) {
    userNameEl.textContent = userName;
    userEmailEl.textContent = userEmail;
    userAvatarEl.textContent = firstChar;
} else {
    window.location.href = 'login.html';
}

adultBtns[0].addEventListener("click", () => updateCounter(adultsCounter, -1));
adultBtns[1].addEventListener("click", () => updateCounter(adultsCounter, 1));

childBtns[0].addEventListener("click", () => updateCounter(childrenCounter, -1));
childBtns[1].addEventListener("click", () => updateCounter(childrenCounter, 1));


function updateCounter(counterElement, change) {
    let value = parseInt(counterElement.textContent, 10);
    value = Math.max(0, value + change);
    counterElement.textContent = value;
}


flightForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        origin: origin.value,
        destination: destination.value,
        departureDate: departureDate.value,
        returnDate: returnDate.value || "",
        adults: adultsCounter || 1,
        kids: childrenCounter || 0,
        travelClass: travelClass.value,
        stops: flightType.value,
    };

    const res = await fetch("https://localhost:5500/search-flights", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const flights = await res.json();

    result.innerHTML = '';

});

async function getAirportName(iataCode) {
    const response = await fetch(
    `https://test.api.amadeus.com/v1/reference-data/locations?subType=AIRPORT&keyword=${iataCode}`,
    {
        headers: {
            Authorization: `Bearer ${token.access_token}`
        }
    }
    );
    const data = await response.json();
    return data.data[0]?.name || iataCode;
}

result.innerHTML = '';

if (!flights.data || flights.data.length === 0) {
    result.innerHTML = "<p>No flights found</p>";
    return;
}

flights.data.forEach(offer => {
    const itinerary = offer.itineraries[0];
    const segment = itinerary.segments[0];

    const airlineCode = segment.carrierCode;
    const departure = segment.departure;
    const arrival = segment.arrival;
    const duration = itinerary.duration;
    const stops = itinerary.segments.length -1;
    const price = offer.price.total;

    const flight = {
        departure: {
            code: departure.iataCode,
            name: departureName,
            time: departure.at.slice(11, 16)
        },
        arrival: {
            code: arrival.iataCode,
            name: arrivalName,
            time: arrival.at.slice(11, 16)
        },
        airline: airlineCode,
        logo: "✈️", 
        duration: duration.replace("PT", "").toLowerCase(),
        stops: stops === 0 ? "Non-stop" : `${stops} stops(s)`,
        price: `$${price}`
    };

     const flightCard = `
    <div class="flight-card">
      <div class="flight-info">
        <div class="route-info">
          <div class="airport">
            <div class="airport-code">${flight.departure.code}</div>
            <div class="airport-name">${flight.departure.name}</div>
            <div class="time">${flight.departure.time}</div>
          </div>
          <div class="flight-path">
            <div class="flight-line"></div>
            <div class="duration">${flight.duration}</div>
          </div>
          <div class="airport">
            <div class="airport-code">${flight.arrival.code}</div>
            <div class="airport-name">${flight.arrival.name}</div>
            <div class="time">${flight.arrival.time}</div>
          </div>
        </div>
        <div class="airline">
          <div class="airline-logo">${flight.logo}</div>
          <div class="airline-name">${flight.airline}</div>
        </div>
        <div class="flight-duration">
          <div class="duration-time">${flight.duration}</div>
          <div class="stops">${flight.stops}</div>
        </div>
        <div class="price-section">
          <div class="price">${flight.price}</div>
          <button class="select-btn" onclick="selectFlight('${flight.airline}', ${price})">Select</button>
        </div>
      </div>
    </div>
  `;

  result.innerHTML += flightCard;
})


logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('firstName');
    localStorage.removeItem('email');
    window.location.href = 'login.html';
})

