let progress = 0;

const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const loading = document.getElementById("loading");
const desktop = document.getElementById("desktop");

const bootInterval = setInterval(() => {
    progress++;
    bar.style.width = progress + "%";
    percent.textContent = progress + "%";

    if (progress >= 100) {
        clearInterval(bootInterval);
        loading.style.display = "none";
        desktop.style.display = "block";
    }
}, 25);
