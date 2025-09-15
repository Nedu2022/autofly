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
const result = document.querySelector('.no-results');



const userName = localStorage.getItem('firstName');
const userEmail = localStorage.getItem('email');
const firstChar = userName[0].toUpperCase();

if (userName && userEmail) {
    userNameEl.textContent = userName;
    userEmailEl.textContent = userEmail;
    userAvatarEl.textContent = firstChar;
} else {
    window.location.href = 'login.html';
}


flightForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        origin: origin.value,
        destination: destination.value,
        departureDate: departureDate.value,
        returnDate: returnDate.value,
        travelClass: travelClass.value,
        flightType: flightType.value,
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


logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('firstName');
    localStorage.removeItem('email');
    window.location.href = 'login.html';
})

