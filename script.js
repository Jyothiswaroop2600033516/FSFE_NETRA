
const rovars = [
    { id: "R 01", zone: "Library", status: "online", battery: 92, temperature: 32, sonar: 150, speed: 5 },
    { id: "R 02", zone: "R block", status: "offline", battery: 85, temperature: 28, sonar: 120, speed: 3 },
    { id: "R 03", zone: "C block", status: "online", battery: 75, temperature: 30, sonar: 100, speed: 4 },
    { id: "R 04", zone: "M block", status: "online", battery: 60, temperature: 35, sonar: 80, speed: 2 },
    { id: "R 05", zone: "E block", status: "offline", battery: 50, temperature: 25, sonar: 60, speed: 1 },
    { id: "R 06", zone: "F block", status: "online", battery: 40, temperature: 20, sonar: 40, speed: 0 }
];

let selectedRover = null;
let historyData = [];

// Update digital clock
function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

// Run clock every second
updateClock();
setInterval(updateClock, 1000);


// Render Rover Fleet
function renderFleet() {

    const body = document.getElementById("fleet-Body");
    const searchInput = document.getElementById("rover-Search");

    if (!body || !searchInput) return;

    const search = searchInput.value.toLowerCase();

    body.innerHTML = "";

    rovars
        .filter(rover =>
            rover.id.toLowerCase().includes(search) ||
            rover.zone.toLowerCase().includes(search)
        )
        .forEach(rover => {

            const row = document.createElement("tr");

            // Highlight selected rover
            if (rover.id === selectedRover?.id) {
                row.classList.add("selected");
            }

            // Add rover details
            row.innerHTML = `
                <td>${rover.id}</td>
                <td>${rover.zone}</td>
                <td>${rover.status}</td>
                <td>${rover.battery}%</td>
                <td>${rover.temperature}°C</td>
                <td>${rover.sonar} cm</td>
                <td>${rover.speed}</td>
            `;

            // Select rover on click
            row.addEventListener("click", () => {

                selectedRover = rover;

                renderFleet();

            });

            body.appendChild(row);
        });
}


// Search rover
document.getElementById("rover-Search")
    ?.addEventListener("input", renderFleet);


// Initial rendering
renderFleet();
