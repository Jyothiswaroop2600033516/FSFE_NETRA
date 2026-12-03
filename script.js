const rovars=[
    {id:"R 01", zone:"Library",status:"online",battery:92,temperature:32,sonar:150,speed:5},
    {id:"R 02", zone:"R block",status:"offline",battery:85,temperature:28,sonar:120,speed:3},
    {id:"R 03", zone:"C block",status:"online",battery:75,temperature:30,sonar:100,speed:4},
    {id:"R 04", zone:"m block",status:"online",battery:60,temperature:35,sonar:80,speed:2},
    {id:"R 05", zone:"E block",status:"offline",battery:50,temperature:25,sonar:60,speed:1},
    {id:"R 06", zone:"F block",status:"online",battery:40,temperature:20,sonar:40,speed:0}
    ];
let selectedRover;
let historyData;
function updateClock() {
    const clock = document.getElementById("clock");
    if (clock)
        clock.textContent = new Date().toLocaleTimeString();
}
// Run once now, then repeat every 1000 ms
updateClock();
setInterval(updateClock, 1000);

function renderFleet() {
    const body=document.getElementById("fleet-Body");

    const search=document.getElementById("rover-Search").value.toLowerCase();

    if(!body) return;
    body.innerHTML="";

    rovars.filter(rover => rover.id.toLowerCase().includes(search) || rover.zone.toLowerCase().includes(search)).forEach(rover => {
        if(rover.id=== selectedRover?.id){
            row.classList.add("selected");
        }
},
row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}</td>
            <td>${rover.temperature}</td>
            <td>${rover.sonar}</td>
            <td>${rover.speed}</td>
        `;
        row.addEventListener("click", () => {
            selectedRover = rover;
            renderFleet();
           
        });
        body.appendChild(row);
    }