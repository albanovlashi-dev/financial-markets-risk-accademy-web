/* Financial Markets & Risk Accademy — shared, presentation-only Plotly layout. */
(function () {
  'use strict';
  const managed = new WeakMap();
  const wrapped = new WeakSet();
  const SCALE_TYPES = new Set(['heatmap','surface','contour','histogram2d','histogram2dcontour','mesh3d','choropleth','isosurface','volume','cone','streamtube']);
  const enabled = t => t.visible !== false && t.visible !== 'legendonly';
  const box = (className, tag='div') => {
    const n = document.createElement(tag); n.className = className; return n;
  };
  function text(value) {
    const t = document.createElement('template');
    t.innerHTML = String(value ?? '').replace(/<br\s*\/?>/gi,' ');
    return t.content.textContent.trim();
  }
  function legendColumns(n) {
    return n === 4 ? 2 : Math.max(1,Math.min(3,n));
  }

  function stateFor(gd) {
    if (managed.has(gd)) return managed.get(gd);
    if (!gd.parentElement) return null;
    const shell = box('book-chart'), title = box('book-chart-title','p');
    const menus = box('book-chart-selectors'), legend = box('book-chart-legend');
    title.hidden = menus.hidden = legend.hidden = true;
    gd.parentElement.insertBefore(shell,gd);
    shell.append(title,menus,gd,legend);
    gd.classList.add('book-chart-plot');
    const state = {gd,shell,title,menus,legend,buttons:[], menuSpec:[], bound:false, legendKey:'', frame:0};
    managed.set(gd,state);
    // Hidden tabs and subsequently opened details do not always trigger a
    // window resize. Observe the actual available width, not the height.
    if(typeof ResizeObserver==='function'){
      state.lastWidth=0;
      state.observer=new ResizeObserver(([entry])=>{
        const w=Math.round(entry.contentRect.width);
        if(w===state.lastWidth) return;
        state.lastWidth=w;
        if(!w||!gd._fullLayout) return;
        requestAnimationFrame(()=>{
          if(gd.isConnected&&gd._fullLayout&&gd.clientWidth){
            if(w>600&&state.sourceAnnotations?.length){
              const patches={};
              state.sourceAnnotations.forEach((v,i)=>{
                const got=gd.layout.annotations?.[i]?.font?.size;
                if(got!==v&&got!==undefined) patches['annotations['+i+'].font.size']=v??null;
              });
              if(Object.keys(patches).length) Promise.resolve(window.Plotly.relayout(gd,patches)).catch(()=>{});
            }
            Promise.resolve(window.Plotly?.Plots?.resize(gd)).catch(()=>{});
          }
        });
      });
      state.observer.observe(shell);
    }
    return state;
  }
  function applyTitle(s,layout) {
    const source = layout?.title;
    // Keep auto-generated widget labels when no prose title was supplied.
    const value = typeof source==='object' ? source?.text : source;
    const title = text(value);
    if (s.title.textContent !== title) s.title.textContent=title;
    s.title.hidden=!title;
  }
  function nativeLegend(gd) {
    const seen=new Set(), items=[];
    for (const node of gd.querySelectorAll('.infolayer g.traces')) {
      const parent=node.closest('g[class]');
      // Only real legend entries, not hover labels or subplot annotations.
      if (!parent || !Array.from(node.querySelectorAll('rect[class]')).some(x=>/^(legend\d*)toggle$/.test(x.getAttribute('class')||''))) continue;
      const label=node.querySelector('text[class$="legendtext"], text[class$="text"]');
      const toggle=Array.from(node.querySelectorAll('rect[class]')).find(x=>/^(legend\d*)toggle$/.test(x.getAttribute('class')||''));
      const labelText=label ? (Array.from(label.querySelectorAll('.line')).map(x=>x.textContent).join(' ') || label.textContent).trim() : '';
      const sample=node.querySelector('g.layers');
      if(!labelText || !toggle) continue;
      // Plotly already handles legendgroups, legendrank, slices and hidden entries.
      const datum=node.__data__?.[0];
      if(datum?.groupTitle) continue;
      const source=datum?.trace;
      const stable=toggle.getAttribute('class')+'|'+(source?.uid??source?.index??items.length)+'|'+labelText;
      if(seen.has(stable)) continue;
      seen.add(stable);
      const muted=source?.visible==='legendonly'||(datum?.label && (gd.layout.hiddenlabels||[]).includes(datum.label))
                  || Number(node.style.opacity||1)<.9;
      const swatch=sample ? Array.from(sample.querySelectorAll('path,line,rect,circle')).map(x=>
          [x.getAttribute('d'),x.style.stroke,x.style.fill,x.style.strokeDasharray].join('|')).join('~') : '';
      items.push({label:labelText,toggle,sample,muted:!!muted,swatch});
    }
    return items;
  }
  function renderLegend(s) {
    const items=nativeLegend(s.gd);
    // Always replace references after Plotly redraw; keep HTML nodes for keyboard focus.
    s.buttons=items;
    const key=JSON.stringify(items.map(i=>[i.label,i.muted,i.swatch]));
    s.legend.hidden=!items.length;
    if(key===s.legendKey) return;
    s.legendKey=key;
    s.legend.style.setProperty('--book-legend-cols',legendColumns(items.length));
    s.legend.replaceChildren();
    s.legend.setAttribute('role','group');
    s.legend.setAttribute('aria-label','Legenda');
    items.forEach((item,index)=>{
      const b=box('book-chart-legend-item','button');
      b.type='button';
      b.title=item.label;
      b.setAttribute('aria-pressed',String(!item.muted));
      b.setAttribute('aria-label',item.label+(item.muted?' (nascosta)':' (visibile)'));
      if(s.gd._context?.staticPlot) b.disabled=true;
      if(item.sample) {
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 -10 42 20'); svg.setAttribute('aria-hidden','true');
        svg.setAttribute('class','book-chart-swatch');
        const copy=item.sample.cloneNode(true);
        // Copy the original line/marker/fill glyph, never the interactive controls.
        copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
        svg.append(copy); b.append(svg);
      }
      const label=box('book-chart-legend-label','span');label.textContent=item.label;
      b.append(label);
      b.addEventListener('click',()=>{
        const t=s.buttons[index]?.toggle;
        if(!t?.isConnected) return;
        t.dispatchEvent(new MouseEvent('mousedown',{button:0,buttons:1,view:window,bubbles:true}));
        t.dispatchEvent(new MouseEvent('mouseup',{button:0,buttons:0,view:window,bubbles:true}));
      });
      s.legend.append(b);
    });
  }
  function renderMenus(s,specs,P) {
    // Keep the original argument objects and selection semantics; only relocate the UI.
    const old=s.menuSpec;
    s.menuSpec=specs.map((m,i)=>({ ...m, active:m.active===undefined?(old[i]?.active??0):m.active }));
    const signature=JSON.stringify(specs.map(m=>[m.active,m.type,...(m.buttons||[]).map(b=>b.label)]));
    if(s.menuKey===signature) return;
    s.menuKey=signature;
    s.menus.replaceChildren();
    const available=s.menuSpec.map((m,i)=>({m,i})).filter(({m})=>m.visible!==false&&(m.buttons||[]).length);
    s.menus.hidden=!available.length;
    available.forEach(({m,i},n)=>{
      const select=box('book-chart-select form-select','select');
      select.setAttribute('aria-label',available.length===1?'Seleziona la vista del grafico':`Seleziona la vista del grafico ${n+1}`);
      if(m.active<0) {
        const placeholder=new Option('Seleziona una vista','-1',false,true);
        placeholder.disabled=true; select.add(placeholder);
      }
      m.buttons.forEach((b,j)=>{
        if(b.visible===false) return;
        const option=new Option(text(b.label)||`Vista ${j+1}`,String(j));
        select.add(option);
      });
      select.value=String(m.active);
      select.addEventListener('change',()=>{
        const current=s.menuSpec[i], j=Number(select.value), b=current.buttons[j];
        if(!b) return;
        const previous=current.active;
        const args=j===previous&&b.args2?b.args2:(b.args||[]);
        current.active=j;
        if(typeof s.gd.emit==='function') s.gd.emit('plotly_buttonclicked',{
          menu:current,button:b,active:j,previousActive:previous
        });
        if(b.execute!==false&&b.method!=='skip'&&typeof P[b.method||'restyle']==='function'){
          Promise.resolve(P[b.method||'restyle'](s.gd,...args)).catch(e=>console.warn('Vista grafico non aggiornata:',e));
        }
      });
      s.menus.append(select);
    });
  }
  const lowScale = existing=>({ ...existing,orientation:'h', x:.5,xanchor:'center', y:-.17,yanchor:'top',
                      len:.69, thickness:Math.min(Number(existing?.thickness)||11,15),
                      title:existing?.title?{...(typeof existing.title==='string'?{text:existing.title}:existing.title),side:'bottom'}:undefined });
  function colorSources(data,layout) {
    const series=[], ids=new Set();
    data.forEach((t,index)=>{
      const axis=t.coloraxis||t.marker?.coloraxis;
      if(axis) { if(enabled(t) && layout[axis]?.showscale!==false) ids.add(axis); return; }
      if(SCALE_TYPES.has(t.type)&&t.showscale!==false) series.push([index,null]);
      if(t.marker?.showscale===true) series.push([index,'marker']);
    });
    return {series, ids, count:ids.size+series.filter(([i])=>enabled(data[i])).length};
  }
  function normalized(s,data,inLayout) {
    const layout={...(inLayout||{})};
    delete layout.width;
    layout.autosize=true;
    applyTitle(s,layout);
    s.sourceAnnotations=(layout.annotations||[]).map(a=>a.font?.size);
    const one=data.length===1?data[0]:null;
    if(layout.showlegend===undefined&&one?.name&&one.showlegend!==false&&
       ['scatter','scattergl','bar','histogram','box','violin'].includes(one.type||'scatter')){
      layout.showlegend=true;
    }
    const original=layout.updatemenus||[];
    layout.updatemenus=original.map(m=>({...m,visible:false}));
    // Keep Plotly's legend engine (including grouping and pie behavior) but place
    // its hidden source inside paper, where it no longer steals plotting width.
    Object.keys(layout).filter(k=>/^legend\d*$/.test(k)).concat('legend').forEach(k=>{
      layout[k]={...(layout[k]||{}),orientation:'v',x:.01,xanchor:'left',y:.98,yanchor:'top'};
    });
    const cb=colorSources(data,layout);
    if(cb.count===1) {
      cb.ids.forEach(id=>{ const a=layout[id]||{}; layout[id]={...a,colorbar:lowScale(a.colorbar)}; });
      cb.series.forEach(([i,k])=>{
        const item={...data[i]};
        if(k) item[k]={...item[k],colorbar:lowScale(item[k].colorbar)};
        else item.colorbar=lowScale(item.colorbar);
        data[i]=item;
      });
    }
    const explicit=layout.margin||{}, titled=!s.title.hidden;
    const topAnnotations=(layout.annotations||[]).some(a=>(a.yref||'paper')==='paper'&&Number(a.y)>=.98);
    const topAxis=Object.entries(layout).some(([k,a])=>/^xaxis\d*$/.test(k)&&a?.side==='top');
    const bottomAnnotations=(layout.annotations||[]).some(a=>(a.yref||'paper')==='paper'&&Number(a.y)<0);
    const multiScene=Object.keys(layout).filter(k=>/^scene\d*$/.test(k)).length>1;
    const deliberate=cb.count>1||multiScene;
    const baseTop=topAnnotations||topAxis?48:26;
    const t=deliberate?(explicit.t??70):Math.max(baseTop,Math.min(explicit.t??baseTop,(titled||original.length)?54:72));
    const b=cb.count===1 ? Math.max(explicit.b??0,108)
             : deliberate||bottomAnnotations?(explicit.b??68):Math.max(47,Math.min(explicit.b??62,76));
    layout.margin={...explicit,l:explicit.l??56,r:explicit.r??20,t,b};
    // Multi-panel scale positioning is deliberate; do not move independent bars.
    if(!deliberate && cb.count===0 && layout.margin.r>=70 &&
        !Object.entries(layout).some(([k,a])=>/^yaxis\d*$/.test(k)&&a?.side==='right')){
      layout.margin.r=22;
    }
    return [layout,original];
  }
  function fitPaperLabels(s) {
    // Measured subplot titles can be wider than a compact SVG viewport.
    // Do not alter data annotations, formula text, or reference coordinates.
    const g=s.gd, edge=g.getBoundingClientRect();
    if(!edge.width||edge.width>600) return;
    const update={};
    for(const node of g.querySelectorAll('.annotation[data-index]')){
      const i=Number(node.getAttribute('data-index')), a=g._fullLayout.annotations?.[i];
      if(!a||a.xref!=='paper'||a.yref!=='paper'||a.showarrow!==false||a.xanchor==='left'||a.xanchor==='right') continue;
      const r=node.getBoundingClientRect();
      if(!r.width||(r.left>=edge.left+3&&r.right<=edge.right-3)) continue;
      const center=(r.left+r.right)/2;
      const room=2*Math.min(center-edge.left-4,edge.right-center-4);
      const old=Number(a.font?.size)||16;
      const reduced=Math.max(9,Math.floor(old*room/r.width));
      if(reduced<old) update['annotations['+i+'].font.size']=reduced;
    }
    if(Object.keys(update).length) Promise.resolve(window.Plotly.relayout(g,update)).catch(()=>{});
  }
  function sync(s) {
    cancelAnimationFrame(s.frame);
    s.frame=requestAnimationFrame(()=>{
      if(!s.gd.isConnected||!s.gd._fullLayout) return;
      applyTitle(s,s.gd.layout);
      renderLegend(s);
      fitPaperLabels(s);
    });
  }
  function instrument(P) {
    if(!P||!P.newPlot||wrapped.has(P)) return P;
    wrapped.add(P);
    for(const method of ['newPlot','react']) {
      const native=P[method]; if(typeof native!=='function') continue;
      P[method]=function(target,data,layout,config) {
        const gd=typeof target==='string'?document.getElementById(target):target;
        const state=gd&&stateFor(gd);
        // The book uses the four-argument form. Leave other Plotly APIs intact.
        if(!state||!Array.isArray(data)) return native.apply(this,arguments);
        state.shell.hidden=false;
        const prepared=data.slice(), [next,menus]=normalized(state,prepared,layout);
        next.font={...next.font,family:'AcademyRoman, Georgia, serif'};
        renderMenus(state,menus,P);
        const result=native.call(this,target,prepared,next,{...(config||{}),responsive:true,editable:false});
        Promise.resolve(result).then(()=>{
          if(!state.bound&&typeof gd.on==='function'){gd.on('plotly_afterplot',()=>sync(state));state.bound=true;}
          sync(state);
        },()=>{});
        return result;
      };
    }
    const purge=P.purge;
    if(typeof purge==='function') P.purge=function(target) {
      const gd=typeof target==='string'?document.getElementById(target):target;
      const s=gd&&managed.get(gd);
      if(s) {
        cancelAnimationFrame(s.frame);s.bound=false;s.menuKey=undefined;s.legendKey='';s.buttons=[];s.menuSpec=[];
        s.shell.hidden=s.title.hidden=s.menus.hidden=s.legend.hidden=true;
        s.legend.replaceChildren();s.menus.replaceChildren();
      }
      return purge.apply(this,arguments);
    };
    return P;
  }
  // Installed in <head>, before the CDN UMD script sets window.Plotly.
  if(window.Plotly) instrument(window.Plotly);
  else {
    let candidate;
    Object.defineProperty(window,'Plotly',{configurable:true,enumerable:true,
      get(){return candidate;}, set(value){candidate=instrument(value);}});
  }
  document.addEventListener('load',event=>{
    if(event.target?.tagName==='SCRIPT'&&(event.target.src||'').includes('plotly')) instrument(window.Plotly);
  },true);
})();
