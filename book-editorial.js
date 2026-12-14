(() => {
  "use strict";
  const one=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)];
  const make=(tag,label)=>Object.assign(document.createElement(tag),{textContent:label||''});
  const plain=x=>x?.textContent?.trim()||'';
  const compact=s=>String(s??'').replace(/<[^>]*>/g,'').trim();
  const num=x=>typeof x==='number'?new Intl.NumberFormat('it-IT',{maximumSignificantDigits:7}).format(x):compact(x);
  function openAncestors(el){for(let p=el;p;p=p.parentElement) if(p.tagName==='DETAILS') p.open=true;}
  function routeHash(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;} const node=document.getElementById(id);
    if(!node)return;openAncestors(node);node.closest('.ae-table')?.querySelector('details')?.setAttribute('open','');
    if(node.classList.contains('ae-plot-target')) node.closest('.ae-plot-slot')?.querySelector('button')?.click();
  }
  function navigation(){
    const toggle=one('#quarto-header .quarto-btn-toggle');
    if(toggle){toggle.setAttribute('aria-label','Capitoli');const txt=make('span','Capitoli');txt.className='ae-chap-label';toggle.append(txt);}
    const side=one('#quarto-sidebar');side?.addEventListener('hidden.bs.collapse',()=>toggle?.focus());
    // Complete the sidebar of earlier published chapters without re-rendering their scientific body.
    if(side&&!one('a.sidebar-link[href*="09-matrici-geometria-rischio.html"]',side)){
      const previous=one('a.sidebar-link[href*="08-capm-robo.html"]',side);
      const item=previous?.closest('li.sidebar-item');
      if(item){
        const copy=item.cloneNode(true),a=one('a.sidebar-link',copy);
        a.href=previous.getAttribute('href').replace('08-capm-robo.html','09-matrici-geometria-rischio.html');
        a.classList.remove('active');a.removeAttribute('aria-current');
        one('.chapter-number',copy).textContent='9';
        one('.chapter-title',copy).textContent='Matrici, geometria e rischio di portafoglio';
        item.after(copy);
      }
    }
    // Behavioral lab link for already published chapters.
    if(side&&!one('a.sidebar-link[href*="laboratorio-finanza-comportamentale.html"]',side)){
      const previous=one('a.sidebar-link[href*="09-matrici-geometria-rischio.html"]',side),item=previous?.closest('li.sidebar-item');
      if(item){const li=make('li');li.className='sidebar-item';const div=make('div');div.className='sidebar-item-container';const a=make('a','A Laboratorio di finanza comportamentale');a.className='sidebar-item-text sidebar-link';a.href=previous.getAttribute('href').replace('capitoli/09-matrici-geometria-rischio.html','appendici/laboratorio-finanza-comportamentale.html');div.append(a);li.append(div);item.after(li);}
    }
    const toc=one('#TOC > ul');if(!toc)return;
    const nav=make('div');nav.className='ae-reading-index';
    const action=make('button','In questa pagina');action.type='button';action.className='ae-mobile-toc';action.setAttribute('aria-haspopup','dialog');
    const panel=make('dialog');panel.setAttribute('aria-label','In questa pagina');const close=make('button','Chiudi indice');close.type='button';panel.append(close);
    const getId=a=>{try{return decodeURIComponent(a.hash.slice(1));}catch{return '';}};
    const available=[];
    for(const li of [...toc.children]){
      const a=one(':scope > a',li);if(!a)continue;
      const link=a.cloneNode(true);link.removeAttribute('id');link.removeAttribute('class');link.removeAttribute('data-scroll-target');
      const d=make('details'), sum=make('summary',plain(a)), nested=all(':scope > ul > li > a',li);
      if(!nested.length){panel.append(link);available.push({link,node:document.getElementById(getId(link))});continue;}
      d.append(sum,link);link.textContent='Vai a: '+plain(a); panel.append(d);
      available.push({link,node:document.getElementById(getId(link)),d});
      for(const row of nested){
        const copy=make('a',plain(row));copy.href=row.getAttribute('href');d.append(copy);
        available.push({link:copy,node:document.getElementById(getId(copy)),d});
      }
    }
    const show=()=>{
      let current=null;try{current=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{}
      const active=available.find(x=>x.node===current)||available.filter(x=>x.node?.getBoundingClientRect().top<=160).at(-1)||available[0];
      all('details',panel).forEach(d=>d.open=d===active?.d);all('a[aria-current]',panel).forEach(x=>x.removeAttribute('aria-current'));active?.link.setAttribute('aria-current','location');
      panel.showModal();close.focus();
    };
    action.onclick=show;close.onclick=()=>panel.close();panel.addEventListener('close',()=>action.focus({preventScroll:true}));
    panel.addEventListener('click',e=>{const a=e.target.closest('a');if(a){panel.close();const n=document.getElementById(getId(a));if(n)openAncestors(n);}});
    nav.append(action,panel);
    const search=one('#quarto-header .quarto-search-button');
    if(search) search.before(nav);
    else document.body.append(nav);
  }
  function glossary(){
    const input=one('#ae-glossary-query'), tbody=one('#acronimi-e-definizioni table tbody');if(!input||!tbody)return;
    const rows=[...tbody.rows]; const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
    const update=()=>{const q=norm(input.value);let n=0;rows.forEach(r=>{r.hidden=q&&!norm(plain(r.cells[0])).includes(q)&&!norm(plain(r.cells[1])).includes(q);if(!r.hidden)n++;});
      one('#ae-glossary-count').textContent=n+(n===1?' voce':' voci');};
    input.addEventListener('input',update);update();if(new URLSearchParams(location.search).has('sigla')){input.value=new URLSearchParams(location.search).get('sigla');update();}
  }
  function tables(){
    const targets=new Set();
    document.fonts?.ready.then(()=>targets.forEach(measure));
    const ro=typeof ResizeObserver==='function'?new ResizeObserver(entries=>entries.forEach(({target})=>measure(target))):null;
    function measure(v){
      targets.add(v);if(!v.clientWidth)return;const wide=v.scrollWidth>v.clientWidth+3;
      v.tabIndex=wide?0:-1;
      const status=v.classList.contains('table-wrap') ? v.previousElementSibling :
        v.classList.contains('ae-scroll') && v.parentElement.querySelector(':scope > .ae-scroll-hint');
      if(status?.classList?.contains("ae-scroll-hint")){status.hidden=!wide || v.scrollLeft+v.clientWidth+3>=v.scrollWidth;}
    }
    for(const v of all('.ae-scroll')){
      if(v.classList.contains('table-wrap')){
        const hint=make('p','Scorri la tabella verso destra per leggere le altre colonne.');
        hint.hidden=true;hint.className='ae-scroll-hint';v.before(hint);
      }
      ro?.observe(v);
      v.addEventListener('scroll',()=>measure(v),{passive:true}); measure(v);}
    for(const t of all('main .math.display')){
      t.setAttribute('aria-label','Formula matematica');
      ro?.observe(t);measure(t);
    }
  }
  const graphMap=new WeakMap();
  function pointText(g,p){
    const tr=p.fullData||p.data||{};
    const ax=(a)=>compact(a?.title?.text);
    const labels=g._fullLayout, scene=labels?.[tr.scene||'scene'];
    const s=[compact(tr.name)];const add=(name,value)=>{if(value!==undefined&&value!==null&&value!=='')s.push(name+': '+num(value));};
    add(ax(p.xaxis||scene?.xaxis)||'x',p.x);add(ax(p.yaxis||scene?.yaxis)||'y',p.y);add(ax(scene?.zaxis)||'z',p.z);
    add('Categoria',p.label);add('Valore',p.value);return s.filter(Boolean).join(' · ');
  }
  function instrumentGraph(g){
    if(!g?._fullLayout||typeof g.on!=='function')return;
    if(graphMap.has(g)&&graphMap.get(g).emitter===g._ev)return;
    const shell=g.closest('.book-chart')||g;
    g.classList.toggle('ae-3d',!!g._fullLayout.scene);
    let status=one(':scope > .ae-point',shell.parentElement);
    if(shell!==g) status=one(':scope > .ae-point',shell);
    if(!status){status=make('output','Seleziona un punto del grafico per leggere il valore.');status.className='ae-point';status.setAttribute('aria-live','polite');shell===g?g.after(status):shell.append(status);}
    graphMap.set(g,{emitter:g._ev});
    const readPoint=p=>{
      status.textContent=pointText(g,p);
      if(!g.closest('#python-livelli-tempo-sotto-il-picco-e-storia-osservata'))return;
      const name=compact(p.fullData?.name??p.data?.name);
      const rows=all('#ae-ch3-episodi [data-ae-episode]');
      const row=rows.find(r=>name===r.dataset.aeEpisode||name.startsWith(r.dataset.aeEpisode+' '));
      if(!row)return;
      rows.forEach(r=>r.classList.toggle('ae-episode-selected',r===row));
      const link=make('a',' · Date di '+row.dataset.aeEpisode);link.href='#'+row.id;status.append(link);
    };
    g.on('plotly_click',e=>{if(e.points?.length) readPoint(e.points[0]);});
    let picker=shell===g?status.nextElementSibling:one(':scope > .ae-point-picker',shell);
    if(!picker?.classList.contains('ae-point-picker')){
      picker=make('details');picker.className='ae-point-picker';picker.append(make('summary','Leggi i punti con la tastiera'));
      const label=make('label','Serie '), series=make('select');label.append(series);
      const indexLabel=make('label','Posizione '), index=make('input'); index.type='number';index.min=1;index.value=1;index.step=1;indexLabel.append(index);
      picker.append(label,indexLabel);status.after(picker);
    }
    const series=one('select',picker), field=one('input',picker);
    const list=()=>Array.from(g._fullData||[]).map((tr,i)=>({tr,i,v:tr.values||tr.y})).filter(({tr,v})=>
      v?.length&&typeof v!=='string'&&!Array.isArray(v[0])&&tr.visible!==false&&tr.visible!=='legendonly'
      &&['scatter','scattergl','bar','pie','scatter3d','scattergeo'].includes(tr.type));
    const refresh=()=>{
      const rows=list(), before=series.value;picker.hidden=rows.length===0;
      if(rows.map(x=>x.i+':'+x.tr.name).join('|')!==picker.dataset.series){
        picker.dataset.series=rows.map(x=>x.i+':'+x.tr.name).join('|');
        series.replaceChildren(...rows.map(({tr,i})=>new Option(compact(tr.name)||'Serie '+(i+1),i)));
        if(rows.some(({i})=>String(i)===before))series.value=before;
      }
    };
    function sample(){
      const row=list().find(({i})=>String(i)===series.value);if(!row)return;
      const {tr,v}=row;field.max=v.length;
      const j=Math.min(v.length,Math.max(1,Math.trunc(Number(field.value)||1)))-1;field.value=j+1;
      const p=tr.type==='pie'?{fullData:tr,label:tr.labels?.[j],value:v[j]}:{
        fullData:tr,x:tr.x?.[j],y:tr.y?.[j],z:tr.z?.[j],xaxis:g._fullLayout[tr.xaxis?.replace(/^x/,'xaxis')||'xaxis'],yaxis:g._fullLayout[tr.yaxis?.replace(/^y/,'yaxis')||'yaxis']};
      readPoint(p);
    }
    series.onchange=()=>{field.value=1;sample();};field.onchange=sample;picker.ontoggle=()=>{if(picker.open)sample();};
    const sync=()=>{
      if(!g._fullLayout)return;refresh();
      const legend=one('.book-chart-legend',shell);
      if(!legend)return;
      const items=all('.book-chart-legend-item',legend);
      legend.classList.toggle('ae-labels-long',items.length>2&&items.some(b=>plain(b).length>18));
      let actions=one(':scope > .ae-legend-actions',shell);
      if(items.length<5){if(actions)actions.hidden=true;return;}
      if(actions){actions.hidden=false;return;}
      actions=make('div');actions.className='ae-legend-actions';
      const show=make('button','Mostra tutte le serie'), reset=make('button','Ripristina');
      show.type=reset.type='button';
      show.onclick=()=>{for(const b of all('.book-chart-legend-item[aria-pressed=false]',legend))b.click();};
      reset.onclick=async()=>{show.click();await window.Plotly.relayout(g,{autosize:true}); const btn=one('.modebar-btn[data-title="Reset axes"],.modebar-btn[data-title="Reset camera to default"]',g);btn?.click();status.textContent='Confronto ripristinato.';};
      actions.append(show,reset);legend.after(actions);
    };
    g.on('plotly_afterplot',()=>requestAnimationFrame(sync));requestAnimationFrame(sync);
  }
  function graphs(){
    // Detect actual initialization, including existing chapter-specific widgets and reopened panels.
    const pending=new Set();let frame=0;
    const queue=g=>{if(g)pending.add(g);if(!frame)frame=requestAnimationFrame(()=>{for(const a of pending)instrumentGraph(a);pending.clear();frame=0;});};
    all('.js-plotly-plot').forEach(queue);
    new MutationObserver(records=>{for(const r of records){const t=r.target;if(t.nodeType!==1)continue;
      const g=t.closest('.js-plotly-plot');if(g&&!graphMap.has(g))queue(g);
      for(const a of r.addedNodes)if(a.nodeType===1){if(a.matches('.js-plotly-plot'))queue(a);else all('.js-plotly-plot',a).forEach(queue);}
    }}).observe(one('main')||document.body,{childList:true,subtree:true});
    const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach(e=>{io.unobserve(e.target);load(e.target);});
    },{rootMargin:'500px 0px'}):null;
    const buckets=new Map();
    function readBucket(url){
      if(!buckets.has(url))buckets.set(url, fetch(url,{credentials:'same-origin'}).then(res=>{
        if(!res.ok)throw Error(res.status);return res.json();
      }).catch(e=>{buckets.delete(url);throw e;}));
      return buckets.get(url);
    }
    let engine;
    function plotly(){
      if(window.Plotly)return Promise.resolve();
      const host=one('main[data-ae-plotly]');
      if(!host)return Promise.reject(Error('Plotly non disponibile'));
      return engine||=new Promise((resolve,reject)=>{
        const tag=make('script');tag.src=host.dataset.aePlotly;
        if(host.dataset.aePlotlyIntegrity){tag.integrity=host.dataset.aePlotlyIntegrity;tag.crossOrigin='anonymous';}
        const fail=()=>{tag.remove();engine=null;reject(Error('Plotly non disponibile'));};
        tag.onload=()=>window.Plotly?resolve():fail();tag.onerror=fail;
        document.head.append(tag);
      });
    }
    async function load(slot){
      if(slot.dataset.state==='loading'||slot.dataset.state==='loaded')return;
      const stage=one('.ae-plot-stage',slot), b=one('button',stage), note=one('span',stage), g=one('.ae-plot-target',slot);
      const hadFocus=document.activeElement===b;
      slot.dataset.state='loading'; b.disabled=true;note.textContent='Caricamento del grafico…';
      try{
        const [bucket]=await Promise.all([readBucket(slot.dataset.plot),plotly()]);
        const [traces,layout,opts]=bucket[Number(slot.dataset.index)];
        if(!window.Plotly)throw Error('Plotly non disponibile');
        g.hidden=false;await window.Plotly.newPlot(g,traces,layout,{...opts,scrollZoom:false,editable:false});
        stage.remove();
        slot.dataset.state='loaded';slot.dispatchEvent(new Event('academy-plot-ready'));queue(g);if(hadFocus){g.tabIndex=0;g.focus({preventScroll:true});}
      }catch{g.hidden=true;slot.dataset.state='failed';b.textContent='Riprova il caricamento';b.disabled=false;note.textContent='Grafico non disponibile. I risultati e il codice restano consultabili nella sezione.';}
    }
    for(const slot of all('.ae-plot-slot')){one('button',slot).onclick=()=>load(slot);if(io)io.observe(slot);else load(slot);}
  }
  function chapter8(){
    const select=one('#ae-ch8-composition');if(!select)return;
    const cards=all('#sec-ra-sentieri .ra8grid > div');
    const mq=matchMedia('(max-width:640px)');
    const update=()=>{cards.forEach((card,i)=>{card.hidden=mq.matches&&i!==Number(select.value);
      if(!card.hidden){const g=one('.js-plotly-plot',card);if(g) requestAnimationFrame(()=>window.Plotly?.Plots.resize(g).catch(()=>{}));}
    });};
    select.addEventListener('change',update);mq.addEventListener('change',update);update();
    const frontier=one('#ra8-lines'), slider=one('#ra8-level');
    function bind(){if(typeof frontier?.on!=='function')return false;
      frontier.on('plotly_click',e=>{const n=Number(e.points?.[0]?.y); if(Number.isFinite(n)){
        slider.value=Math.round(n*100);slider.dispatchEvent(new Event('input',{bubbles:true}));
      }});return true;}
    if(!bind()&&frontier){let watcher=new MutationObserver(()=>{if(bind())watcher.disconnect();});watcher.observe(frontier,{childList:true});}
  }
  document.addEventListener('DOMContentLoaded',()=>{navigation();glossary();tables();graphs();chapter8();routeHash();});
  addEventListener('hashchange',routeHash);
})();
