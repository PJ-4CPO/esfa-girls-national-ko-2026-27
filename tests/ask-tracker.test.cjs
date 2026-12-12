const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const engine=require('../ask-tracker-engine.js');
const feeds=['newbury-fixtures/data.json','data.json','southern-counties-league/data.json','southern-counties-league-cup/data.json','southern-counties-cup/data.json','sevens-cup/data.json'].map(p=>JSON.parse(fs.readFileSync(path.join(__dirname,'..',p))));
const data=engine.build(feeds);
const ask=(q,c={})=>engine.answer(data,q,c,'2026-12-05');
test('Newbury season totals count overlapping feeds once and separate awarded advancements',()=>{
 assert.match(ask('How many games have Newbury won this season?').text,/10 wins, 1 draw and 6 losses from 17/);
 assert.match(ask('Newbury wins').text,/2 advancements without playing/);
 assert.equal(data.matches.filter(m=>[m.home,m.away].includes('Newbury')).length,30);
});
test('competition filter and follow-up preserve explicit scope',()=>{
 const a=ask('Newbury league wins');assert.match(a.text,/4 wins, 0 draws and 1 loss from 5/);
 assert.match(ask('And goals?',a.context).text,/19 goals scored, 10 conceded/);
 assert.match(ask('Newbury wins overall',a.context).text,/10 wins/);
});
test('biggest win uses margin, highest scoring match uses combined goals',()=>{
 assert.match(ask('Newbury’s biggest win').items[0],/6–0 Wycombe/);
 assert.match(ask('Newbury highest scoring match').items[0],/Woking 4–5 Newbury/);
 const copy={...data,matches:[...data.matches,{home:'Newbury',away:'Example',hs:7,as:1,status:'completed',competition:'league'}]};
 assert.equal(engine.answer(copy,'Newbury biggest win').items.length,2);
});
test('next fixtures distinguish expected date from confirmed date and omit completed past fixtures',()=>{
 const a=ask('Who are Newbury playing next?');assert.equal(a.items.length,1);assert.ok(a.items.every(s=>/16 Jan 2027/.test(s)));assert.doesNotMatch(a.items.join(' '),/Gloucester v Newbury.*5 Dec/);
 assert.doesNotMatch(a.text,/earlier scheduled fixture/);assert.doesNotMatch(a.items.join(' '),/21 Nov|Swansea/);
});
test('goals and clean sheets only include played matches',()=>{
 assert.match(ask('How many goals have Newbury scored?').text,/40 goals scored, 24 conceded/);
 assert.match(ask('Newbury clean sheets').text,/4 clean sheets/);
});
test('unknown and unsupported requests do not invent answers',()=>{
 assert.match(ask('How many games have Arsenal won?').text,/don’t recognise/);
 assert.match(ask('What about Arsenal wins?').text,/don’t recognise/);
 assert.match(ask('Newbury last season results').text,/don’t hold/);
 assert.match(ask('Predict Newbury score').text,/don’t hold/);
 assert.match(ask('Which team has most wins?').text,/named team/);
});
test('cup rounds are not mistaken for completed stages',()=>{
 assert.match(ask('Which teams are through to the quarter finals?').text,/Canterbury and Hull and Brighton and Newcastle and Liverpool and Merton and Stockport and Newbury.*Round Three is complete/);
 assert.match(ask('Counties Cup stage').text,/not all completed/);
 assert.match(ask('Newbury League Cup finals').text,/Champions Trophy.*24 Apr 2027.*Woking/);
});
test('opponent lookup separates Oxford results across competitions',()=>{
 const a=ask('Who won Newbury v Oxford?');assert.equal(a.items.length,3);assert.match(a.items[0],/Oxford 1–0 Newbury · Sevens Cup/);assert.match(a.items[1],/Newbury v Oxford · Counties Cup.*Newbury advanced without a played score/);assert.match(a.items[2],/4–3 Oxford · National Cup/);
});

test('published Counties Cup results and next Newbury tie agree across feeds',()=>{
 const round=feeds[4].rounds[0];assert.ok(round.ties.every(t=>t.result?.winner));
 assert.deepEqual(round.ties.map(t=>[t.home,t.result.homeScore,t.result.awayScore,t.away]),[['Newbury',null,null,'Oxford'],['East Cornwall',0,2,'Gloucester'],['St Albans',null,null,'Merton']]);
 const next=ask('Newbury Counties Cup fixtures');assert.equal(next.items.length,1);assert.match(next.items[0],/Gloucester v Newbury.*6 Mar 2027/);
 assert.match(ask('Newbury Counties Cup wins').text,/0 wins, 0 draws and 0 losses from 0.*1 advancement without playing/);
 assert.match(ask('St Albans Counties Cup results').items[0],/St Albans v Merton.*St Albans advanced without a played score/);
 assert.equal(feeds[0].entries.filter(m=>m.id==='NB-26').length,1);
});


test('National Cup wins agree across feeds and qualify the winners without inventing pairings',()=>{
 const r=feeds[1].round3;
 assert.deepEqual(r.filter(t=>Number.isInteger(t[3])).map(t=>[t[1],t[3],t[4],t[2]]),[['Maidstone',0,4,'Canterbury'],['Hull',2,0,'Leeds'],['Brighton',3,1,'Bexley'],['Newcastle',1,1,'Barnsley'],['Liverpool',9,0,'Rugby'],['Merton',5,2,'SE Essex'],['Bolton',2,2,'Stockport'],['Swansea',2,7,'Newbury']]);
 const nb=feeds[0].entries.find(m=>m.id==='NB-23');
 assert.deepEqual([nb.date,nb.status,nb.home_score,nb.away_score],['2026-11-28','completed',2,7]);
 assert.match(ask('Newbury National Cup stage').text,/through to.*quarter-finals.*Swansea 2–7 Newbury.*Merton v Newbury.*Match date TBC.*Play by 9 Jan 2027/);
 assert.match(ask('Swansea National Cup stage').text,/eliminated in.*Round Three/);
 assert.match(ask('Liverpool National Cup stage').text,/through to.*quarter-finals.*Liverpool 9–0 Rugby/);
 assert.match(ask('Rugby National Cup stage').text,/eliminated in.*Round Three/);
 assert.match(ask('Canterbury National Cup stage').text,/through to.*quarter-finals.*Maidstone 0–4 Canterbury/);
 assert.match(ask('Newbury National Cup wins').text,/2 wins, 0 draws and 0 losses from 2/);
 assert.equal(data.matches.filter(m=>m.home==='Swansea'&&m.away==='Newbury').length,1);
 assert.equal(r.filter(t=>t[3]===null&&t[4]===null).length,0);
});


test('Newcastle shootout winner is distinct from the drawn match score',()=>{
 const tie=feeds[1].round3.find(t=>t[0]==='3.04');
 assert.deepEqual(tie.slice(3,5),[1,1]);
 assert.deepEqual(tie[5].penalties,{home:3,away:2});
 assert.equal(tie[5].winner,'Newcastle');
 assert.match(ask('Newcastle National Cup stage').text,/through to.*quarter-finals.*1–1.*won 3–2 on penalties/);
 assert.match(ask('Barnsley National Cup stage').text,/eliminated.*1–1.*Newcastle won 3–2 on penalties/);
 assert.match(ask('Newcastle National Cup results').items.join(' '),/1–1 Barnsley.*won 3–2 on penalties after extra time/);
 assert.equal(data.matches.find(m=>m.home==='Newcastle'&&m.away==='Barnsley').status,'completed');
 const vm=require('node:vm'),sandbox={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../match-outcomes.js'),'utf8'),sandbox);
 const outcome=sandbox.window.MatchOutcome.classify('Newcastle','Barnsley',2,2,'Newcastle');
 assert.equal(outcome.home,'win');assert.equal(outcome.away,'loss');assert.equal(outcome.draw,false);
});


test('Stockport shootout uses home-away penalty fields but describes winner first',()=>{
 const tie=feeds[1].round3.find(t=>t[0]==='3.07');
 assert.deepEqual(tie[5].penalties,{home:0,away:1});assert.equal(tie[5].winner,'Stockport');
 assert.match(ask('Stockport National Cup stage').text,/through to.*quarter-finals.*Bolton 2–2 Stockport.*Stockport won 1–0 on penalties/);
 assert.match(ask('Bolton National Cup stage').text,/eliminated.*Stockport won 1–0 on penalties/);
 assert.match(ask('Stockport National Cup results').items.join(' '),/Stockport won 1–0 on penalties after extra time/);
 assert.match(ask('Hull National Cup stage').text,/through to.*quarter-finals.*Hull 2–0 Leeds/);
 assert.match(ask('Merton National Cup stage').text,/through to.*quarter-finals.*Merton 5–2 SE Essex/);
});

test('league source results reconcile every standings column and fixture coverage',()=>{
 const l=feeds[2];assert.equal(l.results.length,l.state.recorded_results);
 for(const [team,p,w,d,loss,gf,ga,pts] of l.standings){
   const games=l.results.filter(r=>r[0]===team||r[3]===team);
   const scores=games.map(r=>r[0]===team?[r[1],r[2]]:[r[2],r[1]]);
   assert.deepEqual([games.length,scores.filter(s=>s[0]>s[1]).length,scores.filter(s=>s[0]===s[1]).length,scores.filter(s=>s[0]<s[1]).length,scores.reduce((n,s)=>n+s[0],0),scores.reduce((n,s)=>n+s[1],0)],[p,w,d,loss,gf,ga]);
   assert.equal(pts,3*w+2*d+loss);
 }
 assert.match(ask('Dacorum league position').text,/position 2, 13 points from 6 games/);
 assert.equal(l.results.length+l.upcoming.length,42);
});
test('Sevens results and the remaining April event are distinct',()=>{
 const list=ask('Newbury Sevens results').items;
 assert.equal(list.length,4);assert.equal(list.filter(s=>/12 Dec 2026/.test(s)).length,4);
 assert.ok(list.some(s=>/Gloucester B 1–0 Newbury/.test(s)));
 assert.match(ask('Newbury wins').text,/10 wins, 1 draw and 6 losses from 17/);
});
test('Wales and West scorelines reconcile published group goals and outcomes',()=>{
 const region=feeds[3].other_region;assert.equal(region.fixtures.length,28);
 for(const group of region.groups)for(const t of group.standings){
  const scores=region.fixtures.filter(f=>f.group===group.group&&[f.home,f.away].includes(t.name)).map(f=>f.home===t.name?[f.score.home,f.score.away]:[f.score.away,f.score.home]);
  assert.deepEqual([scores.length,scores.filter(s=>s[0]>s[1]).length,scores.filter(s=>s[0]===s[1]).length,scores.filter(s=>s[0]<s[1]).length,scores.reduce((n,s)=>n+s[0],0),scores.reduce((n,s)=>n+s[1],0)],[t.played,t.won,t.drawn,t.lost,t.goals_for,t.goals_against],t.name);
 }
});

test('A and B squads do not match their parent district as an opponent',()=>{
 assert.equal(ask('Swansea A League Cup results').items.length,4);
 assert.equal(ask('Gloucester A League Cup results').items.length,3);
 assert.equal(ask('Swansea National Cup results').items.length,3);
});

test('quarter-final fixtures keep deadlines separate from confirmed dates',()=>{
 assert.equal(feeds[1].round4.length,4);
 assert.ok(feeds[1].round4.every(r=>r[3]===null&&r[4]===null&&r[5].playBy==='2027-01-09'));
 assert.equal(feeds[1].round4.filter(r=>r[5].matchDate).length,2);
 const nb=feeds[0].entries.find(r=>r.id==='NB-30');
 assert.equal(nb.date,null);assert.equal(nb.home,'Merton');assert.equal(nb.play_by,'2027-01-09');
 const fixtures=ask('Newbury National Cup fixtures');assert.equal(fixtures.items.length,1);
 assert.match(fixtures.items[0],/Merton v Newbury.*Date TBC; play by 9 Jan 2027/);
 const draw=ask('National Cup draw');assert.equal(draw.items.length,4);
 assert.match(draw.items[0],/Merton v Newbury.*Match date TBC/);
 assert.match(draw.items[2],/Canterbury v Brighton.*9 Jan 2027/);
 assert.equal(data.matches.filter(m=>m.competition==='national'&&m.round===4).length,3);
});

test('both Sevens draws contain exactly ten distinct pairings and four fixtures per team',()=>{
 const s=feeds[5];assert.equal(s.groups.length,2);
 for(const g of s.groups){
  assert.equal(g.fixtures.length,10);assert.equal(g.standings.length,5);
  assert.equal(new Set(g.fixtures.map(f=>[f.home,f.away].sort().join('|'))).size,10);
  for(const t of g.standings)assert.equal(g.fixtures.filter(f=>[f.home,f.away].includes(t.name)).length,4);
  assert.ok(g.fixtures.every(f=>f.date==='2026-12-12'&&Number.isInteger(f.home_score)&&Number.isInteger(f.away_score)&&f.status==='completed'));
  assert.ok(g.standings.every(t=>t.played===4&&t.points===3*t.won+t.drawn));
 }
 assert.equal(data.matches.filter(m=>m.competition==='sevens'&&m.date==='2026-12-12').length,20);
 assert.equal(data.matches.filter(m=>m.competition==='sevens'&&m.date==='2026-12-12'&&[m.home,m.away].includes('Newbury')).length,4);
 const east=ask('Sevens East group table');assert.equal(east.path,'sevens-cup/');assert.match(east.items.join(' '),/Woking A.*Woking B/);
 const west=ask('Newbury Sevens group');assert.match(west.text,/Published regional standings/);assert.match(west.items.join(' '),/Gloucester A.*Gloucester B.*Newbury.*Oxford.*Stroud/);
 assert.equal(ask('Newbury Sevens fixtures').path,'sevens-cup/');
 assert.match(ask('Sevens finals').text,/17 Apr 2027.*not confirmed/);
 assert.match(ask('Newbury wins').text,/10 wins, 1 draw and 6 losses from 17/);
});

test('assumed Counties Cup awards preserve source observations but never contribute goals or wins',()=>{
 for(const id of ['R1-1','R1-3']) {
  const t=feeds[4].rounds[0].ties.find(t=>t.id===id);
  assert.equal(t.result.type,'assumed-awarded');assert.equal(t.result.awardBasis,'assumed');
  assert.equal(t.result.homeScore,null);assert.equal(t.result.awayScore,null);
  assert.deepEqual(t.result.published_observations.map(o=>o.homeScore),[1,2]);
  const match=data.matches.find(m=>m.competition==='cup'&&m.home===t.home&&m.away===t.away);
  assert.equal(match.status,'advanced');assert.equal(match.winner,t.home);
 }
 assert.match(ask('Newbury Counties Cup goals').text,/0 goals scored, 0 conceded.*0 recorded played games/);
 assert.match(ask('St Albans Counties Cup wins').text,/0 wins.*0 recorded played games.*1 advancement without playing/);
 assert.doesNotMatch(ask('Newbury goals').text,/under review|provisional/);
});

 test('5 December results occur once and Newbury fixture is synchronised',()=>{
 const l=feeds[2], pairs=[['Gloucester',1,2,'Newbury','2026-12-05'],['Woking',1,3,'Dacorum','2026-12-05']];
 for(const r of pairs){assert.equal(l.results.filter(x=>JSON.stringify(x)===JSON.stringify(r)).length,1);assert.ok(!l.upcoming.some(x=>x[0]===r[0]&&x[1]===r[3]&&x[2]===r[4]));}
 const n=feeds[0].entries.find(x=>x.id==='NB-15');assert.deepEqual([n.home_score,n.away_score,n.status],[1,2,'completed']);
 assert.ok(l.results.some(x=>x[0]==='Reigate & Banstead'&&x[3]==='St Albans'&&x[4]==='2026-12-05'));
 });

test('named summaries combine match statistics with the correct published tables',()=>{
 const a=ask('Summarise Gloucester statistics');
 assert.match(a.text,/Gloucester:.*recorded played games.*goals scored/);
 assert.match(a.items.join(' '),/Counties League published table.*Gloucester.*8 pts.*P 5/);
 assert.ok(a.items.some(s=>s.startsWith('Counties Cup ·')));
 assert.match(ask('Newbury season summary').text,/10 wins, 1 draw and 6 losses from 17.*40 goals scored, 24 conceded.*2 advancement/);
 const sw=ask('Swansea A League Cup summary');
 assert.match(sw.items.join(' '),/Wales & West · Group 3 published table.*Swansea A/);
 assert.doesNotMatch(sw.items.join(' '),/Central & East published table/);
});
test('all-team summaries cover each exact team and honour competition filters',()=>{
 const league=ask('Summarise statistics for all teams in the Counties League');
 assert.equal(league.items.length,7);
 assert.match(league.items.find(s=>s.startsWith('Newbury ·')),/P 5 · W 4 D 0 L 1 · GF 19 GA 10/);
 const all=ask('All teams summary');assert.equal(all.items.length,data.teams.length);
 assert.equal(all.items.filter(s=>s.startsWith('Gloucester ·')).length,1);
 assert.equal(all.items.filter(s=>s.startsWith('Gloucester B ·')).length,1);
 const cup=ask('All teams Counties Cup summary');
 assert.match(cup.items.find(s=>s.startsWith('Newbury ·')),/P 0.*GF 0 GA 0.*1 unplayed advancement/);
 const sevens=ask('All teams Sevens summary');assert.equal(sevens.items.length,10);assert.ok(sevens.items.every(s=>/P 4 · W [0-4] D [0-4] L [0-4]/.test(s)));
});
test('League Cup table queries include the named team region or all regional groups',()=>{
 assert.match(ask('Swansea A League Cup table').items.join(' '),/Wales & West · Group 3.*Swansea A/);
 assert.doesNotMatch(ask('Swansea A League Cup table').items.join(' '),/Central & East/);
 assert.match(ask('League Cup table').items.join(' '),/Central & East.*Wales & West · Group 4/);
 assert.match(ask('Newbury League Cup table').items.join(' '),/Central & East/);
});

test('unknown team summaries do not silently use Newbury',()=>{assert.match(ask('Arsenal summary').text,/don’t recognise/);assert.match(ask('Saint Albans summary').text,/St Albans:/);});

test('first-team aliases share a profile and B squads retain their own fixtures',()=>{
 for(const name of ['Gloucester','Woking']){
  assert.deepEqual(ask(name+' A summary'),ask(name+' summary'));
  assert.deepEqual(ask('How many games have '+name+' A won?'),ask('How many games have '+name+' won?'));
  assert.ok(!data.teams.includes(name+' A'));
  assert.ok(data.teams.includes(name+' B'));
 }
});
