(async()=>{
  const root=document.getElementById('profile');
  const heading=document.querySelector('h1');
  const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node;};
  try{
    const data=await TeamProfiles.load();
    const requested=new URLSearchParams(location.search).get('team');
    const name=TrackerAnswers.canonical(requested);
    root.replaceChildren();
    if(!data.teams.includes(name)){
      if(requested)root.append(el('p','Choose a team to view its season.'));
      const list=el('ul','');
      for(const team of [...data.teams].sort())list.append(el('li',team));
      root.append(list);
      return;
    }
    heading.textContent=name;
    document.title=name+' · Team profile';
    root.append(el('p','U11 Girls · 2026/27'));
    const matches=data.matches.filter(m=>m.home===name||m.away===name);
    const select=el('select','');
    select.add(new Option('All competitions',''));
    for(const key of new Set(matches.map(m=>m.competition)))if(key)select.add(new Option(TrackerAnswers.labels[key],key));
    const label=el('label','Competition ');label.append(select);root.append(label);
    const content=el('div','');root.append(content);
    function section(title,lines){
      if(!lines.length)return;
      const box=el('section',''),list=el('ul','');
      for(const line of lines)list.append(el('li',line));
      box.append(el('h2',title),list);content.append(box);
    }
    function render(){
      content.replaceChildren();
      const games=matches.filter(m=>!select.value||m.competition===select.value);
      const s=TrackerAnswers.stats(games,name);
      section('Season record',[`${s.played} played · ${s.w} wins · ${s.d} draws · ${s.l} losses`,`${s.gf} goals scored · ${s.ga} conceded`,...(s.awards?[`Advanced without playing: ${s.awards}`]:[])]);
      const progress=TrackerAnswers.tableGroups(data,select.value).flatMap(g=>g.rows.filter(r=>TrackerAnswers.canonical(r.name)===name).map(r=>g.name+(r.played?' · position '+r.position+' · '+r.points+' points':' · group member')));
      if(!select.value||select.value==='leagueCup')for(const e of data.lc.finals.events)if(e.teams.some(t=>TrackerAnswers.canonical(t)===name))progress.push('League Cup finals · '+e.name);
      if(!select.value||select.value==='national'){
        const rounds=[data.national.fixtures.map(r=>r.slice(0,2)), ...[data.national.round2,data.national.round3,data.national.round4||[]].map(rows=>rows.map(r=>r.slice(1,3)))];
        const stages=['Round One','Round Two','Round Three','Quarter-finals'];
        const latest=rounds.map(rows=>rows.some(pair=>pair.map(TrackerAnswers.canonical).includes(name))).lastIndexOf(true);
        if(latest>=0)progress.push('National Cup · reached '+stages[latest]);
      }
      if(!select.value||select.value==='cup'){
        const latest=data.cup.rounds.filter(r=>r.ties.some(t=>[t.home,t.away].some(v=>typeof v==='string'&&TrackerAnswers.canonical(v)===name))).at(-1);
        if(latest)progress.push('Counties Cup · reached '+latest.name);
      }
      section('Competition progress',progress);
      const completed=m=>['completed','advanced'].includes(m.status);
      for(const finished of [false,true]){
        const rows=games.filter(m=>completed(m)===finished).sort((a,b)=>!a.date?Number(Boolean(b.date)):!b.date?-1:(finished?-1:1)*a.date.localeCompare(b.date));
        section(finished?'Results':'Fixtures',rows.map(m=>TrackerAnswers.describe({...m,home:m.homeLabel,away:m.awayLabel})));
      }
    }
    select.addEventListener('change',render);render();
  }catch{root.textContent='Season records could not load. Refresh to try again.';}
})();
