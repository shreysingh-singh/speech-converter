document.addEventListener("DOMContentLoaded",() => {
    const textarea = document.querySelector("textarea");
    const button = document.querySelector("button");
    let isSpeaking = true;

    const textToSpeek = () =>{
      const synth = window.speechSynthesis;
      const text = textarea.value;

      // It will check the condition then only allow to speek  
      if (!synth.speaking && text) {
        const utterance = new SpeechSynthesisUtterance(text);
        synth.speak(utterance);
      }
      if(text.length > 50){
        if(synth.speaking && isSpeaking){
            button.innerText = 'Pause';
            synth.resume();
            isSpeaking = false;
        }else{
            button.innerText = 'Resume';
            synth.pause();
            isSpeaking = true;
            
        }
        
      }
      setInterval(() =>{
        if(!synth.speaking && !isSpeaking){
            isSpeaking = true;
            button.innerText = 'Convert To Speech'
        }
      })
    }
    button.addEventListener('click',textToSpeek);
})