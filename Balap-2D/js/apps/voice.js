window.startVoiceTyping = function(){
    if(!("webkitSpeechRecognition" in window)){
        alert("Browser tidak mendukung voice typing");
        return;
    }

    const rec = new webkitSpeechRecognition();
    rec.lang = "id-ID";
    rec.start();

    rec.onresult = e=>{
        const text = e.results[0][0].transcript;
        const active = document.activeElement;
        if(active && active.value !== undefined){
            active.value += text;
        }
    };
};
