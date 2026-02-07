let currentDesktop = 0;

const wallpapers = [
    "linear-gradient(135deg,#111,#000)",
    "linear-gradient(135deg,#001f3f,#000)",
    "linear-gradient(135deg,#2c001e,#000)"
];

function switchDesktop(index){
    currentDesktop = index;
    document.getElementById("wallpaper").style.background = wallpapers[index];
}

document.addEventListener("keydown", e => {
    if(e.ctrlKey && e.key === "ArrowRight"){
        switchDesktop((currentDesktop + 1) % wallpapers.length);
    }
    if(e.ctrlKey && e.key === "ArrowLeft"){
        switchDesktop((currentDesktop - 1 + wallpapers.length) % wallpapers.length);
    }
});
