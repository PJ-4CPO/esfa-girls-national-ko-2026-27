(() => {
 'use strict';
 const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const dateLabel=s=>new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T12:00:00Z'));
 let data,region='west',filter='all';
 const list=document.getElementById('sevens-fixtures');
 function render(){
  const group=data.groups.find(g=>g.id===region),started=group.standings.some(t=>t.played>0);
  document.getElementById('group-heading').textContent=group.name+' group';
  document.getElementById('table-caption').textContent=started?'Published regional standings.':'Teams are unranked until results are recorded.';
  document.getElementById('fixtures-kicker').textContent=group.name.toUpperCase()+' · '+group.fixtures.length+' FIXTURES';
  document.getElementById('fixtures-date').textContent=dateLabel(data.regional_date);
  const table=document.getElementById('sevens-table');table.textContent='';
  group.standings.forEach((t,i)=>{
   const row=document.createElement('tr');if(t.name==='Newbury')row.className='newbury-sevens-row';
   row.innerHTML='<td>'+(started?i+1:'—')+'</td><th scope="row">'+safe(t.name)+'</th>'+['played','won','drawn','lost','goals_for','goals_against','points'].map(k=>'<td>'+t[k]+'</td>').join('');
   table.appendChild(row);
  });
  const newburyButton=document.querySelector('[data-sevens-filter="newbury"]');newburyButton.disabled=!group.standings.some(t=>t.name==='Newbury');
  if(newburyButton.disabled)filter='all';
  document.querySelectorAll('[data-sevens-region]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sevensRegion===region)));
  document.querySelectorAll('[data-sevens-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sevensFilter===filter)));
  list.textContent='';
  for(const f of group.fixtures.filter(f=>filter==='all'||[f.home,f.away].includes('Newbury'))){
   const played=f.status==='completed'&&Number.isInteger(f.home_score)&&Number.isInteger(f.away_score);
   const outcome=MatchOutcome.classify(f.home,f.away,played?f.home_score:null,played?f.away_score:null,f.winner);
   const card=document.createElement('div');card.className='fixture'+(played?' complete':'');card.dataset.fixtureId=f.id;
   MatchOutcome.decorate(card,outcome);if(f.status==='postponed')card.classList.add('outcome-postponed');
   card.innerHTML=MatchOutcome.team(f.home,outcome.home,'home')+'<span class="mid"><strong class="'+(played?'score':'vs')+'">'+(played?f.home_score+'–'+f.away_score:'VS')+'</strong><small>'+(played?'FINAL':f.status==='postponed'?'POSTPONED':'SCHEDULED')+'</small>'+(f.pitch?'<small>PITCH '+safe(f.pitch)+'</small>':'')+'</span>'+MatchOutcome.team(f.away,outcome.away,'away');
   list.appendChild(card);
  }
 }
 document.querySelectorAll('[data-sevens-region]').forEach(b=>b.addEventListener('click',()=>{region=b.dataset.sevensRegion;filter='all';render();}));
 document.querySelectorAll('[data-sevens-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.sevensFilter;render();}));
 fetch('data.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json();}).then(d=>{data=d;render();}).catch(()=>{list.textContent='The Sevens fixtures could not be loaded. Please refresh the page.';});
})();
