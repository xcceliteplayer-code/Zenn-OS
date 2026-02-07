let focusTime = 25 * 60;
let focusInterval = null;

const timer = document.getElementById("focus-timer");
const startBtn = document.getElementById("focus-start");

function updateFocusUI(){
    const min = Math.floor(focusTime / 60);
    const sec = focusTime % 60;
    timer.textContent =
        min.toString().padStart(2,"0") + ":" +
        sec.toString().padStart(2,"0");
}

startBtn.onclick = () => {
    if(focusInterval) return;

    focusInterval = setInterval(() => {
        focusTime--;
        updateFocusUI();

        if(focusTime <= 0){
            clearInterval(focusInterval);
            focusInterval = null;
            alert("Focus session selesai!");
        }
    }, 1000);
};

updateFocusUI();
