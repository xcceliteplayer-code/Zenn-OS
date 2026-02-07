function openTerminal(){
    const content = `
        <div id="terminal-output">$ Zenn OS Terminal</div>
        <input id="terminal-input" placeholder="ketik perintah...">
    `;
    const win = makeWindow("terminal","Terminal",content);
    const input = win.querySelector("#terminal-input");
    const output = win.querySelector("#terminal-output");

    input.onkeydown = e=>{
        if(e.key==="Enter"){
            const cmd = input.value;
            output.innerHTML += `<br>$ ${cmd}`;
            input.value = "";

            if(cmd==="help") output.innerHTML += "<br>help, clear, date";
            else if(cmd==="date") output.innerHTML += "<br>"+new Date();
            else if(cmd==="clear") output.innerHTML = "";
            else output.innerHTML += "<br>command not found";
        }
    };
}

document.addEventListener("open-terminal", openTerminal);
