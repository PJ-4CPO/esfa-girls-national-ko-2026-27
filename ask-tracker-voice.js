/* Browser speech input: transcript stays editable and is never submitted automatically. */
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory();
 else root.TrackerVoice=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 function bind({button,input,status,Recognition,isOpen=()=>true}){
  let current=null;
  const idle=()=>{button.title='Speak your question';button.setAttribute('aria-label','Speak your question');button.setAttribute('aria-pressed','false');};
  idle();
  if(!Recognition){button.disabled=true;status.textContent='Voice input is unavailable in this browser. Type your question or use your keyboard microphone.';return {cancel(){}};}
  function cancel(){const r=current;current=null;idle();if(r)try{r.abort();}catch(_){} }
  button.addEventListener('click',()=>{
   if(current){status.textContent='Stopping…';try{current.stop();}catch(_){cancel();}return;}
   let r;
   try{r=new Recognition();}catch(_){status.textContent='Voice input could not start. Please type your question.';return;}
   current=r;let heard=false,failed=false;
   r.lang='en-GB';r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
   button.title='Stop listening';button.setAttribute('aria-label','Stop listening');button.setAttribute('aria-pressed','true');
   status.textContent='Listening… Speak your question, then review it and press Ask.';
   r.onresult=event=>{
    if(current!==r||!isOpen())return;
    const transcript=Array.from(event.results).filter(result=>result.isFinal!==false).map(result=>result[0]?.transcript||'').join(' ').trim();
    if(transcript){input.value=transcript.slice(0,input.maxLength||240);heard=true;status.textContent='Question ready. Review it, then press Ask.';input.focus();}
   };
   r.onerror=event=>{
    if(current!==r)return;failed=true;
    status.textContent=({'not-allowed':'Microphone access was not allowed. You can type your question.','service-not-allowed':'Voice service is unavailable. You can type your question.','audio-capture':'No microphone is available. You can type your question.','no-speech':'No speech detected. Tap the microphone again or type your question.','network':'Voice recognition could not connect. Try again or type your question.','aborted':'Voice input stopped. You can type your question.'})[event.error]||'Voice input failed. Try again or type your question.';
    current=null;idle();try{r.abort();}catch(_){}
   };
   r.onend=()=>{if(current!==r)return;current=null;idle();if(!heard&&!failed)status.textContent='No speech detected. Tap the microphone again or type your question.';};
   try{r.start();}catch(_){failed=true;cancel();status.textContent='Voice input could not start. Please type your question.';}
  });
  return {cancel};
 }
 return {bind};
});
