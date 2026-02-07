let snappingWindow = null;

document.addEventListener("mousedown", e => {
    const win = e.target.closest(".window");
    if(win) snappingWindow = win;
});

document.addEventListener("mousemove", e => {
    if(!snappingWindow) return;

    const overlay = document.getElementById("snap-overlay");
    overlay.style.display = "block";

    if(e.clientX < 50){
        overlay.className = "left";
    } else if(e.clientX > window.innerWidth - 50){
        overlay.className = "right";
    } else if(e.clientY < 50){
        overlay.className = "top";
    } else {
        overlay.className = "";
    }
});

document.addEventListener("mouseup", e => {
    const overlay = document.getElementById("snap-overlay");
    overlay.style.display = "none";

    if(!snappingWindow) return;

    if(e.clientX < 50){
        snapLeft(snappingWindow);
    }
    else if(e.clientX > window.innerWidth - 50){
        snapRight(snappingWindow);
    }
    else if(e.clientY < 50){
        snapTop(snappingWindow);
    }

    snappingWindow = null;
});

function snapLeft(win){
    win.style.left = "0";
    win.style.top = "0";
    win.style.width = "50%";
    win.style.height = "100%";
}

function snapRight(win){
    win.style.left = "50%";
    win.style.top = "0";
    win.style.width = "50%";
    win.style.height = "100%";
}

function snapTop(win){
    win.style.left = "0";
    win.style.top = "0";
    win.style.width = "100%";
    win.style.height = "50%";
}
