const startBtn = document.getElementById("start-button");
const startMenu = document.getElementById("start-menu");

startBtn.onclick = () => {
    startMenu.classList.toggle("show");
};

document.querySelectorAll(".start-item").forEach(item => {
    item.onclick = () => {
        startMenu.classList.remove("show");
        const app = item.dataset.app;

        if(app === "calculator"){
            makeWindow("calculator","Calculator","<input><button>=</button>");
        }
        if(app === "terminal"){
            makeWindow("terminal","Terminal","<div>$ help</div>");
        }
        if(app === "explorer"){
            makeWindow("explorer","File Explorer","<p>My Files</p>");
        }
        if(app === "focus"){
            document.getElementById("focus-session").classList.toggle("show");
        }
    };
});
