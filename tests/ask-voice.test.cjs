const {test}=require('node:test');const assert=require('node:assert/strict');
const {bind}=require('../ask-tracker-voice.js');
function setup(supported=true){
 const button={attrs:{},addEventListener(_,fn){this.click=fn},setAttribute(k,v){this.attrs[k]=v}};
 const input={value:'Existing typed question',maxLength:240,focus(){this.focused=true}},status={textContent:''};let latest,open=true;
 class Recognition{constructor(){latest=this}start(){this.started=true}stop(){this.stopped=true}abort(){this.aborted=true}}
 const control=bind({button,input,status,Recognition:supported?Recognition:null,isOpen:()=>open});
 return {button,input,status,control,get recognition(){return latest},close(){open=false;control.cancel()}};
}
test('unsupported speech keeps typing and gives a clear fallback',()=>{
 const x=setup(false);assert.equal(x.button.disabled,true);assert.match(x.status.textContent,/Type your question/);assert.equal(x.input.value,'Existing typed question');
});
test('voice starts only on a click and fills editable text without submission',()=>{
 const x=setup();assert.equal(x.recognition,undefined);x.button.click();const r=x.recognition;
 assert.equal(r.started,true);assert.equal(r.lang,'en-GB');assert.equal(x.button.attrs['aria-pressed'],'true');
 r.onresult({results:[Object.assign([{transcript:'How many games have Gloucester won?'}],{isFinal:true})]});
 assert.equal(x.input.value,'How many games have Gloucester won?');assert.match(x.status.textContent,/Review it/);r.onend();assert.equal(x.button.attrs['aria-pressed'],'false');
});
test('stop control ends recognition and no speech preserves typed text',()=>{
 const x=setup();x.button.click();const r=x.recognition;x.button.click();assert.equal(r.stopped,true);r.onend();assert.equal(x.input.value,'Existing typed question');assert.match(x.status.textContent,/No speech/);
});
test('permission and network errors reset controls and remain recoverable',()=>{
 const x=setup();x.button.click();x.recognition.onerror({error:'not-allowed'});assert.match(x.status.textContent,/not allowed/);assert.equal(x.button.attrs['aria-pressed'],'false');
 x.button.click();const r=x.recognition;r.onerror({error:'network'});assert.match(x.status.textContent,/could not connect/);assert.equal(r.aborted,true);
});
test('closing or cancelling ignores late transcripts from an old session',()=>{
 const x=setup();x.button.click();const old=x.recognition;x.close();old.onresult({results:[[{transcript:'Late text'}]]});assert.equal(x.input.value,'Existing typed question');assert.equal(old.aborted,true);
 const y=setup();y.button.click();const first=y.recognition;y.control.cancel();y.button.click();first.onend();assert.equal(y.button.attrs['aria-pressed'],'true');
});
