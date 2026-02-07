document.addEventListener("keydown", e => {

    /* Clipboard */
    if(e.metaKey && e.key.toLowerCase() === "v"){
        e.preventDefault();
    }

    /* Focus Session */
    if(e.metaKey && e.key.toLowerCase() === "f"){
        document.getElementById("focus-session").classList.toggle("show");
    }

    /* Voice typing (Win + H) */
    if(e.metaKey && e.key.toLowerCase() === "h"){
        if(window.startVoiceTyping){
            startVoiceTyping();
        }
    }
});
