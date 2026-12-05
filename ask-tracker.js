(() => {
  'use strict';
  const script=document.currentScript;
  const base=new URL('.',script.src);
  const element=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
  const button=element('button','ask-launch','Ask the tracker');button.type='button';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','ask-dialog');
  const dialog=element('dialog','ask-dialog');dialog.id='ask-dialog';dialog.setAttribute('aria-labelledby','ask-heading');
  const header=element('div','ask-header');const title=element('h2','','Ask the tracker');title.id='ask-heading';
  const close=element('button','ask-close','Close ×');close.type='button';header.append(title,close);
  const intro=element('p','ask-intro','Ask about recorded 2026/27 girls’ results and fixtures. Choose any team, or ask for a summary of all teams.');
  const picker=element('div','ask-team-picker');const teamLabel=element('label','','Team');teamLabel.htmlFor='ask-team';const teamSelect=element('select');teamSelect.id='ask-team';teamSelect.append(new Option('Newbury','Newbury'));picker.append(teamLabel,teamSelect);
  const suggestions=element('div','ask-suggestions');suggestions.setAttribute('aria-label','Suggested questions');
  const log=element('div','ask-log');log.setAttribute('role','log');log.setAttribute('aria-label','Questions and answers');log.setAttribute('aria-live','polite');
  const form=element('form','ask-form');const label=element('label','','Your question');label.htmlFor='ask-question';
  const row=element('div','ask-input-row');const input=element('input');input.id='ask-question';input.name='question';input.type='text';input.maxLength=240;input.required=true;input.autocomplete='off';input.placeholder='How many games have Newbury won?';
  const send=element('button','','Ask');send.type='submit';const mic=element('button','ask-mic','');mic.type='button';mic.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-3 0h6"/></svg>';row.append(input,mic,send);form.append(label,row);
  const status=element('p','ask-status');status.setAttribute('role','status');
  const footer=element('p','ask-footnote','Answers use the site’s stored data. Awarded ties are separate from played results.');
  const voiceNote=element('p','ask-voice-note','Voice uses your browser’s speech service and may send audio to its provider. Review the text before pressing Ask.');
  dialog.append(header,intro,picker,suggestions,log,form,status,voiceNote,footer);document.body.append(button,dialog);
  let dataPromise,context={};
  const voice=TrackerVoice.bind({button:mic,input,status,Recognition:window.SpeechRecognition||window.webkitSpeechRecognition,isOpen:()=>dialog.open});
  if(mic.disabled)voiceNote.textContent='You can also use the microphone on your phone’s keyboard.';
  function load() {
    if(!dataPromise) dataPromise=Promise.all(['newbury-fixtures/data.json','data.json','southern-counties-league/data.json','southern-counties-league-cup/data.json','southern-counties-cup/data.json','sevens-cup/data.json'].map(async path=>{
      const response=await fetch(new URL(path,base),{cache:'no-cache'});if(!response.ok)throw Error('Feed unavailable');return response.json();
    })).then(feeds=>TrackerAnswers.build(feeds)).catch(error=>{dataPromise=null;throw error;});
    return dataPromise;
  }
  async function ask(question) {
    if(send.disabled||!question.trim())return;
    const entry=element('section','ask-turn');entry.append(element('h3','ask-question-text',question));log.append(entry);voice.cancel();send.disabled=true;mic.disabled=true;suggestions.querySelectorAll('button').forEach(b=>b.disabled=true);status.textContent='Checking recorded data…';
    try {
      const data=await load();const result=TrackerAnswers.answer(data,question,context);context=result.context;if(!/all teams|every team|each team/i.test(question)&&data.teams.includes(context.team)){teamSelect.value=context.team;setSuggestions();}
      entry.append(element('p','ask-answer',result.text));
      if(result.items.length){const list=element('ul','ask-answer-list');result.items.forEach(text=>list.append(element('li','',text)));entry.append(list);}
      const link=element('a','ask-result-link','View '+({ 'newbury-fixtures/':'Newbury fixtures','national-ko/':'National Cup','southern-counties-league/':'Counties League','southern-counties-league-cup/':'League Cup','southern-counties-cup/':'Counties Cup','sevens-cup/':'Sevens Cup'}[result.path]||'fixtures')+' →');link.href=new URL(result.path,base).href;entry.append(link);status.textContent='';
    } catch(error) {entry.append(element('p','ask-answer','I couldn’t load the tracker data. Please try your question again.'));status.textContent='Data unavailable; you can retry.';}
    finally {send.disabled=false;mic.disabled=!(window.SpeechRecognition||window.webkitSpeechRecognition);suggestions.querySelectorAll('button').forEach(b=>b.disabled=false);entry.scrollIntoView({block:'nearest'});input.focus();}
  }
  function setSuggestions(){
    suggestions.replaceChildren();
    const team=teamSelect.value;
    const questions=[team==='all'?'All teams summary':team+' season summary',team==='all'?'All teams Counties League summary':team+' biggest win',team==='all'?'All teams League Cup summary':'Who are '+team+' playing next?','Counties League table'];
    for(const text of questions){const b=element('button','',text);b.type='button';b.addEventListener('click',()=>{context={};ask(text);});suggestions.append(b);}
  }
  setSuggestions();
  teamSelect.addEventListener('change',()=>{context=teamSelect.value==='all'?{}:{team:teamSelect.value};setSuggestions();});
  async function populateTeams(){
    try{const data=await load();const selected=teamSelect.value;teamSelect.replaceChildren(new Option('All teams','all'),...data.teams.slice().sort((a,b)=>a.localeCompare(b,'en-GB')).map(t=>new Option(t,t)));teamSelect.value=selected;}
    catch(_){status.textContent='Team list unavailable. You can still type a team name and retry.';}
  }
  button.addEventListener('click',()=>{dialog.showModal();button.setAttribute('aria-expanded','true');input.focus();populateTeams();});
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{voice.cancel();button.setAttribute('aria-expanded','false');button.focus();});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.cancel();});
  window.addEventListener('pagehide',()=>voice.cancel());
  form.addEventListener('submit',event=>{event.preventDefault();let q=input.value.trim();if(q){if(teamSelect.value==='all'&&!/all teams|every team|each team/i.test(q))q='All teams '+q;input.value='';ask(q);}});
})();
