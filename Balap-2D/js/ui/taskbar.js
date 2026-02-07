document.querySelectorAll(".task-icon").forEach(icon => {
    icon.onclick = () => {
        const app = icon.dataset.app;

        if(app === "calculator"){
            makeWindow("calculator","Calculator","<input><button>=</button>");
        }

        if(app === "terminal"){
            makeWindow("terminal","Terminal","<div>$ echo Zenn OS</div>");
        }

        if(app === "explorer"){
            makeWindow("explorer","File Explorer","<p>Folder kosong</p>");
        }
    };
});
