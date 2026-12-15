/* Shared, deterministic answers from public tracker feeds. No remote AI service. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TrackerAnswers = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const pages = {national:'national-ko/',league:'southern-counties-league/',leagueCup:'southern-counties-league-cup/',cup:'southern-counties-cup/',sevens:'sevens-cup/'};
  const labels = {national:'National Cup',league:'Counties League',leagueCup:'League Cup',cup:'Counties Cup',sevens:'Sevens Cup'};
  const clean = s => String(s || '').toLowerCase().replace(/[’']/g,'').replace(/saint albans/g,'st albans').replace(/[^a-z0-9]+/g,' ').trim();
  const canonical = value => {
    const s = typeof value === 'string' ? value.replace(/ A$/i, '') : value;
    return ({'oxford city':'Oxford','high wycombe':'Wycombe','reigate':'Reigate & Banstead','st. albans':'St Albans'}[String(s).toLowerCase()] || s);
  };
  const scored = m => Number.isInteger(m.hs) && Number.isInteger(m.as) && m.status === 'completed';
  function comp(text) {
    const q=clean(text);
    if (/sevens|seven|7 a side|7s/.test(q)) return 'sevens';
    if (/league cup|champions trophy|intermediate|plate/.test(q)) return 'leagueCup';
    if (/national|knockout|knock out|esfa/.test(q)) return 'national';
    if (/count(?:y|ies) cup|southern counties.*cup/.test(q)) return 'cup';
    if (/league/.test(q)) return 'league';
    if (/southern counties girls cup/.test(q)) return 'cup';
    return null;
  }
  function build(feeds) {
    const [nb,national,league,lc,cup,sevens] = feeds;
    const matches=[];
    function add(m,primary=false) {
      m.homeLabel=m.home; m.awayLabel=m.away; m.winner=canonical(m.winner);
      m.home=canonical(m.home);m.away=canonical(m.away);
      // Newbury's chronological feed is authoritative for its matches and dates.
      if (!primary && [m.home,m.away].includes('Newbury')) return;
      matches.push(m);
    }
    for (const m of nb.entries) add({id:m.id,home:m.home,away:m.away,hs:m.home_score,as:m.away_score,status:m.status,winner:m.winner,date:m.date,expected:m.expected_date,venue:m.venue,playBy:m.play_by,event:m.event_name,scoreDisputed:m.score_disputed,competition:comp(m.competition)},true);
    for (const r of league.results) add({home:r[0],hs:r[1],as:r[2],away:r[3],date:r[4],status:'completed',competition:'league'});
    for (const r of league.upcoming) add({home:r[0],away:r[1],date:r[2],status:clean(r[3]),competition:'league'});
    for (const r of lc.results) add({home:r.home,away:r.away,hs:r.home_score,as:r.away_score,date:lc.state.tournament_date,status:'completed',competition:'leagueCup'});
    for (const r of lc.other_region.fixtures||[]) add({home:r.home,away:r.away,hs:r.score.home,as:r.score.away,date:r.date,status:'completed',competition:'leagueCup'});
    for (const [i,rows] of [national.fixtures,national.round2,national.round3,national.round4||[]].entries()) {
      for(const r of rows) {
        const a=i===0?{home:r[0],away:r[1],hs:r[2],as:r[3],meta:r[6]||{}}:{home:r[1],away:r[2],hs:r[3],as:r[4],meta:r[5]||{}};
        add({...a,status:Number.isInteger(a.hs)&&Number.isInteger(a.as)?'completed':a.meta.winner?'advanced':'scheduled',winner:a.meta.winner,date:a.meta.matchDate,playBy:a.meta.playBy,competition:'national',round:i+1});
      }
    }
    for (const round of cup.rounds) for(const t of round.ties) if(typeof t.home==='string'&&typeof t.away==='string') {
      add({home:t.home,away:t.away,hs:t.result?.homeScore,as:t.result?.awayScore,winner:t.result?.winner,scoreDisputed:t.result?.scoreDisputed,date:round.date,status:t.result?(t.result.type==='played'?'completed':'advanced'):'scheduled',competition:'cup',round:round.name});
    }
    for(const group of sevens?.groups||[])for(const f of group.fixtures) add({id:f.id,home:f.home,away:f.away,hs:f.home_score,as:f.away_score,status:f.status,winner:f.winner,date:f.date,region:group.id,competition:'sevens'});
    for(const m of matches.filter(m=>m.competition==='sevens'&&!m.region)){
      const group=sevens?.groups.find(g=>g.fixtures.some(f=>canonical(f.home)===m.home&&canonical(f.away)===m.away&&f.date===m.date));
      if(group)m.region=group.id;
    }
    const teams=[...new Set([...matches.flatMap(m=>[m.home,m.away]),...national.teams.map(r=>r[0]),...lc.finals.events.flatMap(e=>e.teams),...sevens.groups.flatMap(g=>g.standings.map(r=>r.name))].map(canonical).filter(t=>t&&!/TBC|winner|loser/i.test(t)))];
    return {matches,teams,league,lc,national,cup,sevens};
  }
  function tableGroups(data, competition) {
    const groups=[];
    if(!competition||competition==='league') groups.push({competition:'league',name:'Counties League',rows:data.league.standings.map((r,i)=>({name:r[0],position:i+1,played:r[1],won:r[2],drawn:r[3],lost:r[4],goals_for:r[5],goals_against:r[6],points:r[7]}))});
    if(!competition||competition==='leagueCup') {
      groups.push({competition:'leagueCup',name:'League Cup · Central & East',rows:data.lc.standings});
      for(const g of data.lc.other_region.groups)groups.push({competition:'leagueCup',name:'League Cup · Wales & West · Group '+g.group,rows:g.standings});
    }
    if(!competition||competition==='sevens')for(const g of data.sevens?.groups||[])groups.push({competition:'sevens',name:'Sevens Cup · '+g.name,rows:g.standings});
    return groups;
  }
  function stats(matches,team) {
    const played=matches.filter(m=>scored(m)&&[m.home,m.away].includes(team));
    const scores=played.map(m=>m.home===team?[m.hs,m.as]:[m.as,m.hs]);
    return {played:played.length,w:scores.filter(s=>s[0]>s[1]).length,d:scores.filter(s=>s[0]===s[1]).length,l:scores.filter(s=>s[0]<s[1]).length,gf:scores.reduce((n,s)=>n+s[0],0),ga:scores.reduce((n,s)=>n+s[1],0),clean:scores.filter(s=>s[1]===0).length,awards:matches.filter(m=>m.status==='advanced'&&m.winner===team).length};
  }
  const statLine=s=>`P ${s.played} · W ${s.w} D ${s.d} L ${s.l} · GF ${s.gf} GA ${s.ga} · GD ${s.gf-s.ga>=0?'+':''}${s.gf-s.ga} · ${s.clean} clean sheets${s.awards?' · '+s.awards+' unplayed advancement(s)':''}`;
  const tableLine=r=>`${r.name} · ${r.played===0?'Unranked':'position '+r.position} · ${r.points} pts · P ${r.played} · W ${r.won} D ${r.drawn} L ${r.lost} · GF ${r.goals_for} GA ${r.goals_against}`;
  const dateLabel=d=>d?new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/London'}):'Date TBC';
  function describe(m) {
    const title=m.event?`${m.home} · ${m.event}`:`${m.home} ${scored(m)?`${m.hs}–${m.as}`:'v'} ${m.away}`;
    const date=m.date?dateLabel(m.date):m.expected?`Expected ${dateLabel(m.expected)}; date TBC`:m.playBy?`Date TBC; play by ${dateLabel(m.playBy)}`:'Date TBC';
    return `${title}${m.meta?.penalties?` · ${m.winner} won ${m.winner===m.home?m.meta.penalties.home:m.meta.penalties.away}–${m.winner===m.home?m.meta.penalties.away:m.meta.penalties.home} on penalties after extra time`:''} · ${labels[m.competition]} · ${date}${m.venue?' · '+m.venue:''}${m.scoreDisputed?' · Score under review':''}${m.status==='advanced'?` · ${m.winner} advanced without a played score`:m.status==='postponed'?' · Postponed':''}`;
  }
  function answer(data,question,previous={},today=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/London'})) {
    let q=clean(question);
    for(const t of data.teams) q=q.replace(new RegExp('\\b'+clean(t)+'s\\b','g'),clean(t));
    const found=data.teams.filter(t=>(' '+q+' ').includes(' '+clean(t)+' ')).sort((a,b)=>b.length-a.length);
    // A named A/B squad must not also match its parent district as a second opponent.
    for(let i=found.length-1;i>=0;i--) if(found.some((other,j)=>j!==i&&other.length>found[i].length&&(' '+clean(other)+' ').includes(' '+clean(found[i])+' '))) found.splice(i,1);
    for(const [alias,team] of [['high wycombe','Wycombe'],['reigate','Reigate & Banstead'],['oxford city','Oxford'],['newbury district','Newbury']]) if((' '+q+' ').includes(' '+alias+' ')&&!found.includes(team)) found.push(team);
    const team=found[0]||previous.team||'Newbury';
    const competition=/all competitions|overall|whole season/.test(q)?null:comp(question)||previous.competition||null;
    const context={team,competition};
    const noun=(n,one,many)=>`${n} ${n===1?one:many}`;
    const reply=(text,items=[],path=null)=>({text,items,path:path||(competition?pages[competition]:team==='Newbury'?'newbury-fixtures/':'national-ko/'),context});
    const subject=q.match(/(?:games|matches) (?:have|has) (.+?) (?:won|lost|drawn|played|scored)/)?.[1] || q.match(/what about (.+?) (?:wins|losses|results)/)?.[1];
    const bareSubject=!found.length?q.match(/^([a-z]+(?: [a-z]+)?) (?:wins|losses|results|fixtures|biggest win|summary|statistics|stats|overview|season summary)$/)?.[1]:null;
    if(bareSubject&&!['our','their','season','all','all teams','every team','each team','league','national cup','counties cup','county cup','league cup'].includes(bareSubject)) return reply('I don’t recognise that team in the stored tracker data. Try a team listed in the competition pages.');
    if(/\bcup\b/.test(q)&&!comp(question)&&!previous.competition) return reply('Which cup do you mean? Please specify National Cup, League Cup, Counties Cup or Sevens Cup.');
    if(subject && !data.teams.some(t=>clean(t)===clean(canonical(subject))) && !['we','they','newbury district'].includes(subject)) return reply('I don’t recognise that team in the stored tracker data. Try Newbury or a team listed in the competition pages.');
    if(/which team.*most|who.*most wins|compare/.test(q)) return reply('I can show a named team’s recorded results or a competition table. Try “Counties League table” or “Newbury wins”.');
    if (!q) return reply('Ask about wins, results, goals, upcoming fixtures, standings or cup rounds.');
    if ((q.match(/\b20\d{2}\b/g)||[]).some(y=>!['2026','2027'].includes(y)) || /last season|2025|2024|boys|sophia|player|scorer|kickoff|kick off|what time|predict|probabilit|odds/.test(q)) return reply('I can answer questions about the recorded 2026/27 district girls’ team data. I don’t hold player statistics, earlier seasons or predictions.');
    if (/\b(where|venue|address|postcode|location)\b/.test(q) && !/table|position|league standings/.test(q)) {
      const locations=data.matches.filter(m=>m.venue&&m.status==='scheduled'&&(!competition||m.competition===competition)&&[team,...found].every(t=>[m.home,m.away].includes(t)));
      if(locations.length) return reply(describe(locations[0]),[],pages[locations[0].competition]);
    }
    const summary=/summar|statistics|stats|overview|tell me about|how (?:are|is).*doing/.test(q);
    const allTeams=/all teams|every team|each team|team summaries/.test(q);
    if(summary||allTeams) {
      const relevant=data.matches.filter(m=>!competition||m.competition===competition);
      const teams=allTeams?data.teams.filter(t=>!competition||relevant.some(m=>[m.home,m.away].includes(t))||tableGroups(data,competition).some(g=>g.rows.some(r=>canonical(r.name)===t))).sort((a,b)=>a.localeCompare(b,'en-GB')):[team];
      if(allTeams)return reply(`Recorded ${competition?labels[competition]+' ':''}team summaries for 2026/27. Played scorelines only; unplayed advancements are separate. Coverage varies by team and competition. A/B squads remain separate.`,teams.map(t=>t+' · '+statLine(stats(relevant,t))+tableGroups(data,competition).flatMap(g=>g.rows.filter(r=>canonical(r.name)===t).map(r=>' · '+g.name+': '+(r.played===0?'unranked':'position '+r.position)+', '+r.points+' pts')).join('')),competition?pages[competition]:'southern-counties-league/');
      const totals=stats(relevant,team);
      const items=[];
      for(const key of Object.keys(labels)){
        if(competition&&competition!==key)continue;
        const games=relevant.filter(m=>m.competition===key&&[m.home,m.away].includes(team));
        if(games.length)items.push(labels[key]+' · '+statLine(stats(games,team)));
      }
      for(const g of tableGroups(data,competition)){
        const r=g.rows.find(r=>canonical(r.name)===team);
        if(r)items.push(g.name+' published table · '+tableLine(r));
      }
      return reply(`${team}${competition?' · '+labels[competition]:''}: ${noun(totals.w,'win','wins')}, ${noun(totals.d,'draw','draws')} and ${noun(totals.l,'loss','losses')} from ${totals.played} recorded played games; ${totals.gf} goals scored, ${totals.ga} conceded and ${totals.clean} clean sheets.${totals.awards?' Plus '+totals.awards+' advancement(s) without playing.':''} Played totals use match scorelines; published table figures are shown separately. Shootout progression does not change a drawn match score. Coverage is limited to stored competitions.`,items,competition?pages[competition]:team==='Newbury'?'newbury-fixtures/':'southern-counties-league/');
    }
    if(competition==='sevens'&&data.sevens&&/table|standing|position|points|leading|top of|rank|groups?|teams|entrants/.test(q)){
      const region=/\beast\b/.test(q)?'east':/\bwest\b/.test(q)?'west':data.sevens.groups.find(g=>g.standings.some(t=>canonical(t.name)===team))?.id||'west';
      const groups=/both|all groups/.test(q)?data.sevens.groups:data.sevens.groups.filter(g=>g.id===region);
      return reply('Sevens Cup regional groups · '+dateLabel(data.sevens.regional_date)+'. '+(groups.every(g=>g.standings.every(t=>t.played===0))?'No results recorded yet; teams are unranked.':'Published regional standings.'),groups.flatMap(g=>[g.name+' group',...g.standings.map(t=>t.name+' · '+t.points+' pts · P '+t.played+' · W '+t.won+' D '+t.drawn+' L '+t.lost)]),pages.sevens);
    }
    if (/table|standing|position|points|leading|top of|rank/.test(q)) {
      if(competition==='leagueCup') {
        let groups=tableGroups(data,'leagueCup');
        if(/wales|west/.test(q))groups=groups.filter(g=>g.name.includes('West'));
        else if(/central|east/.test(q))groups=groups.filter(g=>g.name.includes('East'));
        else if(found.length||previous.team)groups=groups.filter(g=>g.rows.some(r=>canonical(r.name)===team));
        if(!groups.length)return reply(`No published League Cup table is stored for ${team}.`,[],pages.leagueCup);
        return reply('Published League Cup regional tables · Tournament One.',groups.flatMap(g=>[g.name,...g.rows.map(tableLine)]),pages.leagueCup);
      }
      if(competition&&competition!=='league') return reply('There is no league table for that knockout competition. Ask which round is published instead.');
      const rows=data.league.standings;
      const idx=rows.findIndex(r=>r[0]===team);const r=rows[idx];
      return reply(`${r?`${team}: position ${idx+1}, ${r[7]} points from ${r[1]} games. `:''}Recorded Counties League standings.`,rows.map((r,i)=>`${i+1}. ${r[0]} · ${r[7]} pts · P ${r[1]} · W ${r[2]} D ${r[3]} L ${r[4]}`),pages.league);
    }
    if ((/round|quarter|semi|final|through|progress|advanced|awarded|barnet|stage|qualified/.test(q)||(competition==='national'&&/draw/.test(q)))&&!/how many.*(?:won|win|lost|loss|draw|played)/.test(q)) {
      if(competition==='leagueCup'||/qualified/.test(q)) {
        const event=data.lc.finals.events.find(e=>e.teams.some(t=>canonical(t)===team));
        return event?reply(`${team} are listed in the ${event.name} on ${dateLabel(data.lc.finals.date)} at ${event.location}.`,event.teams,pages.leagueCup):reply(`No League Cup finals allocation is recorded for ${team}.`,[],pages.leagueCup);
      }
      if(competition==='sevens'&&data.sevens) return reply('Sevens Cup: regional tournaments on '+dateLabel(data.sevens.regional_date)+'; Finals / Plate listed for '+dateLabel(data.sevens.finals.date)+'. Newbury’s allocation, venue and opponents are not confirmed.',[],pages.sevens);
      if(competition==='cup') return reply('Counties Cup: the published draw includes Round One, quarter-finals, semi-finals, third-place play-off and final. These are draw stages; they are not all completed.',data.cup.rounds.map(r=>`${r.name} · ${dateLabel(r.date)}${r.venue?' · '+r.venue:''}`),pages.cup);
      const quarterDraw=data.national.round4||[];
      const quarterInfo=r=>r[1]+' v '+r[2]+' · '+(r[5]?.matchDate?dateLabel(r[5].matchDate):'Match date TBC')+(r[5]?.venue?' · '+r[5].venue:'')+(r[5]?.matchDate?'':' · Play by '+dateLabel(r[5]?.playBy||data.national.round_dates.quarterFinals.playBy));
      if(quarterDraw.length&&/draw|fixtures|pairings/.test(q)) return reply('Published National Cup quarter-final draw. Play-by deadlines are separate from confirmed match dates.',quarterDraw.map(quarterInfo),pages.national);
      const rows=data.national.round3;
      const roundWinner=r=>Number.isInteger(r[3])&&Number.isInteger(r[4])?(r[3]>r[4]?r[1]:r[4]>r[3]?r[2]:r[5]?.winner):r[5]?.winner;
      const qualifiers=rows.map(roundWinner).filter(Boolean);
      if(/which teams|who.*through|who.*quarter/.test(q)) return qualifiers.length
        ?reply(`Confirmed National Cup quarter-finalists: ${qualifiers.join(' and ')}. ${qualifiers.length===rows.length?'Round Three is complete.':`${rows.length-qualifiers.length} Round Three ties remain unresolved.`} ${quarterDraw.length?'The quarter-final draw is published.':'Quarter-final pairings and dates are not yet recorded.'}`,(quarterDraw.length?quarterDraw.map(quarterInfo):rows.filter(roundWinner).map(r=>`${r[1]} ${Number.isInteger(r[3])?`${r[3]}–${r[4]}`:'v'} ${r[2]} · ${roundWinner(r)} through`)),pages.national)
        :reply('The latest stored National Cup draw is Round Three (last 16). A quarter-final field is not yet recorded.',rows.map(r=>`${r[1]} v ${r[2]}`),pages.national);
      const advanced=data.matches.filter(m=>m.status==='advanced'&&m.winner===team&&(!competition||m.competition===competition));
      const tie=rows.find(r=>[canonical(r[1]),canonical(r[2])].includes(team));
      const nextQuarter=quarterDraw.find(r=>[canonical(r[1]),canonical(r[2])].includes(team));
      if(tie&&roundWinner(tie)) {
        const won=canonical(roundWinner(tie))===team;
        return reply(`${team} ${won?'are through to the National Cup quarter-finals':'were eliminated in National Cup Round Three'}. ${tie[1]} ${Number.isInteger(tie[3])?`${tie[3]}–${tie[4]}`:'v'} ${tie[2]}.${tie[5]?.penalties?` ${tie[5].winner} won ${tie[5].winner===tie[1]?tie[5].penalties.home:tie[5].penalties.away}–${tie[5].winner===tie[1]?tie[5].penalties.away:tie[5].penalties.home} on penalties after extra time.`:''}${won?(nextQuarter?' Quarter-final: '+quarterInfo(nextQuarter)+'.':' Quarter-final opponent and date TBC.'):''}`,[],pages.national);
      }
      return reply(`${advanced.length?`${team} have ${advanced.length} recorded advancement(s) without a played score. `:''}${tie?`${team} are in the published National Cup Round Three draw against ${canonical(tie[1])===team?tie[2]:tie[1]}. The play-by deadline is ${dateLabel(data.national.round_dates.round3.playBy)}; this is not a confirmed match date.`:'No later National Cup round is recorded for this team.'}`,advanced.map(m=>`${m.home} v ${m.away} · ${m.winner} advanced; no played score`),pages.national);
    }
    let matches=data.matches.filter(m=>[m.home,m.away].includes(team)&&(!competition||m.competition===competition));
    if(competition==='sevens'&&/\b(?:east|west)\b/.test(q))matches=matches.filter(m=>m.region===(/\beast\b/.test(q)?'east':'west'));
    if(found.length>1) matches=matches.filter(m=>[m.home,m.away].includes(found[1]));
    const played=matches.filter(scored);
    const goals=m=>m.home===team?[m.hs,m.as]:[m.as,m.hs];
    const wins=played.filter(m=>goals(m)[0]>goals(m)[1]);
    const losses=played.filter(m=>goals(m)[0]<goals(m)[1]);
    const draws=played.filter(m=>m.hs===m.as);
    const scope=`${team}${competition?' in the '+labels[competition]:''}`;
    const partial=(team==='Newbury'?'':' Match-level coverage varies by competition; these are recorded scorelines only.')+(played.some(m=>m.scoreDisputed)?' One recorded score is under review because published sources disagree; goal totals are provisional.':'');
    if (/next|upcoming|fixture|when|playing|play next|postpon|sevens|7 a side/.test(q)&&!/result|biggest|highest|won|lost|draw/.test(q)) {
      const postponed=/postpon/.test(q);
      const overdue=matches.filter(m=>m.status==='scheduled'&&m.date&&m.date<today);
      const future=matches.filter(m=>postponed?m.status==='postponed':['scheduled','tentative'].includes(m.status)&&(!(m.date||m.expected)||(m.date||m.expected)>=today)).sort((a,b)=>(a.date||a.expected||'9999').localeCompare(b.date||b.expected||'9999'));
      const next=/next/.test(q);
      const list=next&&future.length?future.filter(m=>(m.date||m.expected)===(future[0].date||future[0].expected)):future;
      return reply(`${scope}: ${postponed?'postponed fixtures':next?'next recorded fixture(s)':'recorded upcoming fixtures'}.${!future.length?' None recorded.':''}${overdue.length&&!postponed?` ${overdue.length} earlier scheduled fixture(s) still have no recorded result.`:''}`,list.map(describe));
    }
    if (/biggest|largest|highest|most goals|best score|worst|heaviest/.test(q)) {
      const loss=/defeat|loss|lost|worst|heaviest/.test(q);
      const combined=/combined|total goals|highest scoring game|highest scoring match/.test(q);
      const most=/most goals|highest score|highest scoring/.test(q)&&!combined;
      const pool=combined?played:loss?losses:most?played:wins;
      if(!pool.length) return reply(`No matching played scorelines are recorded for ${scope}.`);
      const value=m=>combined?m.hs+m.as:most?goals(m)[0]:loss?goals(m)[1]-goals(m)[0]:goals(m)[0]-goals(m)[1];
      const max=Math.max(...pool.map(value));
      return reply(`${scope}: ${combined?'highest combined score':most?'most goals scored in one game':loss?'heaviest defeat':'biggest win by goal margin'} (${max} ${combined||most?'goals':'goal margin'}).${partial}`,pool.filter(m=>value(m)===max).map(describe));
    }
    if(/goal|scored|conceded|clean sheet/.test(q)) {
      const gf=played.reduce((n,m)=>n+goals(m)[0],0),ga=played.reduce((n,m)=>n+goals(m)[1],0);
      return reply(`${scope}: ${gf} goals scored, ${ga} conceded, goal difference ${gf-ga>=0?'+':''}${gf-ga}, and ${played.filter(m=>goals(m)[1]===0).length} clean sheets across ${played.length} recorded played games.${partial}`);
    }
    if(/won|wins?|lost|loss|draw|drawn|played|record|results?|form|how many games|how many matches/.test(q)) {
      if((/results?|form/.test(q)&&!/how many/.test(q)) || (found.length>1&&/who won|score/.test(q))) return reply(`${scope}: ${played.length} recorded played results${matches.some(m=>m.status==='advanced')?' plus advancement without a played score':''}.${partial}`,matches.filter(m=>scored(m)||m.status==='advanced').slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(describe));
      const awards=matches.filter(m=>m.status==='advanced'&&m.winner===team).length;
      return reply(`${scope}: ${noun(wins.length,'win','wins')}, ${noun(draws.length,'draw','draws')} and ${noun(losses.length,'loss','losses')} from ${noun(played.length,'recorded played game','recorded played games')} in 2026/27.${awards?` Plus ${noun(awards,'advancement','advancements')} without playing, excluded from the win and played totals.`:''}${partial}`);
    }
    return reply('Try “How many games have Newbury won?”, “Newbury’s biggest win”, “Who are Newbury playing next?” or “Counties League table”. You can name another team or competition. I can only answer the supported questions from stored tracker data.');
  }
  return {build,answer,describe,canonical,stats,labels,tableGroups};
});
