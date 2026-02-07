const trayTime = document.getElementById("tray-time");

function updateClock(){
    const now = new Date();
    trayTime.textContent =
        now.getHours().toString().padStart(2,"0") + ":" +
        now.getMinutes().toString().padStart(2,"0");
}

setInterval(updateClock, 1000);
updateClock();