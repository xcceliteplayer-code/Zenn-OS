let clipboardHistory = [];
const panel = document.getElementById("clipboard-panel");
const list = document.getElementById("clipboard-items");

document.addEventListener("copy", e => {
    const text = window.getSelection().toString();
    if(text){
        clipboardHistory.unshift(text);
        clipboardHistory = clipboardHistory.slice(0,10);
        renderClipboard();
    }
});

function renderClipboard(){
    list.innerHTML = "";
    clipboardHistory.forEach(item => {
        const div = document.createElement("div");
        div.textContent = item;
        list.appendChild(div);
    });
}

document.addEventListener("keydown", e => {
    if(e.metaKey && e.key.toLowerCase() === "v"){
        panel.classList.toggle("show");
    }
});
