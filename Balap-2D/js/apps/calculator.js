function openCalculator(){
    const content = `
        <input id="calc-display" type="text" readonly style="width:100%;margin-bottom:10px">
        <div id="calc-buttons">
            ${["7","8","9","+","4","5","6","-","1","2","3","*","0",".","=","/"]
                .map(b=>`<button>${b}</button>`).join("")}
        </div>
    `;

    const win = makeWindow("calculator","Calculator",content);
    const display = win.querySelector("#calc-display");

    win.querySelectorAll("button").forEach(btn=>{
        btn.onclick = ()=>{
            if(btn.textContent === "="){
                try{ display.value = eval(display.value); }
                catch{ display.value = "Error"; }
            } else {
                display.value += btn.textContent;
            }
        };
    });
}

document.addEventListener("open-calculator", openCalculator);
