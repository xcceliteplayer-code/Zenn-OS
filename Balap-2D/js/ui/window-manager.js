let topZ = 10;

function makeWindow(app, title, contentHTML){
    const win = document.createElement("div");
    win.className = "window";
    win.style.zIndex = ++topZ;

    win.innerHTML = `
        <div class="titlebar">
            <span>${title}</span>
            <div class="window-controls">
                <button class="btn-min"></button>
                <button class="btn-max"></button>
                <button class="btn-close"></button>
            </div>
        </div>
        <div class="window-content">${contentHTML}</div>
    `;

    document.getElementById("windows-area").appendChild(win);
    enableDrag(win);
    bindControls(win);
    return win;
}

function bindControls(win){
    win.querySelector(".btn-close").onclick = () => win.remove();
    win.onclick = () => win.style.zIndex = ++topZ;
}

function enableDrag(win){
    const bar = win.querySelector(".titlebar");
    let offsetX, offsetY, dragging = false;

    bar.onmousedown = e => {
        dragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        win.style.zIndex = ++topZ;
    };

    document.onmousemove = e => {
        if(!dragging) return;
        win.style.left = e.clientX - offsetX + "px";
        win.style.top = e.clientY - offsetY + "px";
    };

    document.onmouseup = () => dragging = false;
}
