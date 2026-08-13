// ================= SEARCH =================

function searchFlights() {

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (from === "" || to === "") {
        alert("Please enter origin and destination.");
        return;
    }

    document.getElementById("resultText").textContent =
        "4 flights found from " + from + " to " + to;

    document.getElementById("flights")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ================= SWAP =================

function swapLocations() {

    const from =
        document.getElementById("from");

    const to =
        document.getElementById("to");

    const temp = from.value;

    from.value = to.value;
    to.value = temp;
}


// ================= FLIGHT SELECTION =================

function selectFlight(price) {

    document.getElementById("flightPrice")
        .textContent = price.toLocaleString("en-IN");

    const total = price + 350;

    document.getElementById("totalPrice")
        .textContent = total.toLocaleString("en-IN");

    document.getElementById("booking")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ================= SEAT SELECTION =================

function selectSeat(seat) {

    if (seat.classList.contains("occupied")) {
        return;
    }


    document.querySelectorAll(".seat")
        .forEach(s => {

            s.classList.remove("selected-seat");

        });


    seat.classList.add("selected-seat");


    document.getElementById("selectedSeat")
        .textContent = seat.textContent;
}


// ================= CONFIRM BOOKING =================

function confirmBooking() {

    const selectedSeat =
        document.getElementById("selectedSeat").textContent;


    if (selectedSeat === "Not selected") {

        alert("Please select a seat first.");

        return;
    }


    document.getElementById("confirmation")
        .classList.remove("hidden");
}


// ================= CLOSE CONFIRMATION =================

function closeConfirmation() {

    document.getElementById("confirmation")
        .classList.add("hidden");
}


// ================= FILTER FLIGHTS =================

function filterFlights() {

    const airlineFilters =
        [...document.querySelectorAll(
            '.filter-group input[type="checkbox"][value="SkyJet"],' +
            '.filter-group input[type="checkbox"][value="Air India"],' +
            '.filter-group input[type="checkbox"][value="IndiGo"]'
        )]
        .filter(input => input.checked)
        .map(input => input.value);


    const priceFilters =
        [...document.querySelectorAll(
            '.filter-group input[type="checkbox"][value="under3000"],' +
            '.filter-group input[type="checkbox"][value="3000to5000"]'
        )]
        .filter(input => input.checked)
        .map(input => input.value);


    const flights =
        document.querySelectorAll(".flight-card");


    flights.forEach(flight => {

        const airline =
            flight.dataset.airline;

        const price =
            Number(flight.dataset.price);


        let airlineMatch =
            airlineFilters.length === 0 ||
            airlineFilters.includes(airline);


        let priceMatch = true;


        if (priceFilters.length > 0) {

            priceMatch = false;


            if (
                priceFilters.includes("under3000") &&
                price < 3000
            ) {
                priceMatch = true;
            }


            if (
                priceFilters.includes("3000to5000") &&
                price >= 3000 &&
                price <= 5000
            ) {
                priceMatch = true;
            }

        }


        if (airlineMatch && priceMatch) {

            flight.style.display = "grid";

        } else {

            flight.style.display = "none";

        }

    });
}


// ================= SORT =================

function sortFlights() {

    const list =
        document.getElementById("flightList");

    const flights =
        [...list.querySelectorAll(".flight-card")];

    const type =
        document.getElementById("sortSelect").value;


    flights.sort((a, b) => {

        if (type === "price") {

            return Number(a.dataset.price) -
                   Number(b.dataset.price);

        }


        if (type === "duration") {

            return Number(a.dataset.duration) -
                   Number(b.dataset.duration);

        }


        return 0;

    });


    flights.forEach(flight => {

        list.appendChild(flight);

    });
}