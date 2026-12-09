(() => {
  const base=new URL('.',document.currentScript.src);
  let dataPromise;
  function load() {
    if(!dataPromise) dataPromise=Promise.all(['newbury-fixtures/data.json','data.json','southern-counties-league/data.json','southern-counties-league-cup/data.json','southern-counties-cup/data.json','sevens-cup/data.json'].map(async path=>{
      const response=await fetch(new URL(path,base),{cache:'no-cache'});if(!response.ok)throw Error('Feed unavailable');return response.json();
    })).then(feeds=>TrackerAnswers.build(feeds)).catch(error=>{dataPromise=null;throw error;});
    return dataPromise;
  }
  const profileUrl=name=>{
    const url=new URL('teams/',base);
    url.searchParams.set('team',TrackerAnswers.canonical(name));
    return url;
  };
  window.TeamProfiles={load,profileUrl};
  load().then(data=>{
    const aliases=new Map();
    for(const name of data.teams){
      aliases.set(name,name);
      if(!/ [B-Z]$/.test(name))aliases.set(name+' A',name);
    }
    for(const [alias,name] of Object.entries({'Oxford City':'Oxford','Newbury District':'Newbury','High Wycombe':'Wycombe','Reigate':'Reigate & Banstead'}))aliases.set(alias,name);
    const names=[...aliases.keys()].sort((a,b)=>b.length-a.length);
    const pattern=new RegExp('\\b(?:'+names.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\b','g');
    function linkText(node){
      if(!node.parentElement?.closest('main,.ask-answer,.ask-answer-list') || node.parentElement.closest('a,button,select,textarea,script,style,svg,[data-profile-heading]'))return;
      const value=node.textContent;
      const parts=document.createDocumentFragment();
      let offset=0;
      for(const match of value.matchAll(pattern)){
        const a=document.createElement('a');
        a.href=profileUrl(aliases.get(match[0]));
        a.className='team-link';
        a.textContent=match[0];
        parts.append(value.slice(offset,match.index),a);
        offset=match.index+match[0].length;
      }
      if(offset){parts.append(value.slice(offset));node.replaceWith(parts);}
    }
    function decorate(root){
      if(root.nodeType===Node.TEXT_NODE){linkText(root);return;}
      const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walk.nextNode())nodes.push(walk.currentNode);
      nodes.forEach(linkText);
    }
    const observer=new MutationObserver(records=>{
      observer.disconnect();
      for(const record of records)for(const node of record.addedNodes)if(node.isConnected)decorate(node);
      observe();
    });
    function observe(){observer.observe(document.body,{subtree:true,childList:true});}
    decorate(document.body);
    observe();
  }).catch(()=>{ /* Existing pages remain usable if a feed is offline. */ });
})();
