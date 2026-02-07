function openCopilot(){
    const content = `
        <div id="copilot-chat">Halo! Aku Zenn Copilot 🤖</div>
        <input id="copilot-input" placeholder="contoh: buka calculator">
    `;
    const win = makeWindow("copilot","Zenn Copilot",content);
    const input = win.querySelector("#copilot-input");
    const chat = win.querySelector("#copilot-chat");

    input.onkeydown = e=>{
        if(e.key==="Enter"){
            const q = input.value.toLowerCase();
            chat.innerHTML += `<br>> ${q}`;
            input.value = "";

            if(q.includes("calculator")){
                document.dispatchEvent(new Event("open-calculator"));
                chat.innerHTML += "<br>Membuka Calculator…";
            } else if(q.includes("terminal")){
                document.dispatchEvent(new Event("open-terminal"));
                chat.innerHTML += "<br>Membuka Terminal…";
            } else {
                chat.innerHTML += "<br>Aku mengerti 👍";
            }
        }
    };
}

document.addEventListener("open-copilot", openCopilot);
