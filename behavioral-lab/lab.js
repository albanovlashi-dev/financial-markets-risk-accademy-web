/* Behavioral laboratory v1.5 — synthetic educational tasks only. */
const behavioralData={
  "literacy": [
    [
      "Interesse composto",
      "100 € crescono del 10% annuo per due anni. Valore finale?",
      [
        "120 €",
        "121 €",
        "110 €"
      ],
      1,
      "100 × 1,1² = 121."
    ],
    [
      "Inflazione",
      "Rendimento nominale 3%, inflazione 5%. Rendimento reale approssimativo?",
      [
        "−2%",
        "+2%",
        "+8%"
      ],
      0,
      "(1,03/1,05)−1 ≈ −1,90%."
    ],
    [
      "Diversificazione",
      "A parità di rischio individuale, quale situazione riduce di più la varianza di un portafoglio 50/50?",
      [
        "Correlazione +1",
        "Correlazione 0",
        "Correlazione −1"
      ],
      2,
      "La covarianza entra nella varianza con segno positivo."
    ],
    [
      "Duration",
      "A parità di altre condizioni, un rialzo dei tassi di 1 punto percentuale produce su un bond con duration modificata 5 una variazione approssimativa di?",
      [
        "+5%",
        "−5%",
        "−1%"
      ],
      1,
      "ΔP/P ≈ −Dmod × Δy."
    ],
    [
      "Drawdown",
      "Un capitale perde il 40%. Quanto deve rendere per tornare al valore iniziale?",
      [
        "40%",
        "66,67%",
        "100%"
      ],
      1,
      "1/0,6−1 ≈ 66,67%."
    ],
    [
      "Probabilità",
      "50% di +20 e 50% di −10. Valore atteso?",
      [
        "5",
        "10",
        "15"
      ],
      0,
      "0,5×20−0,5×10=5."
    ],
    [
      "Rischio specifico",
      "Quale rischio tende a ridursi diversificando molti titoli indipendenti?",
      [
        "Rischio di mercato comune",
        "Rischio specifico",
        "Entrambi necessariamente a zero"
      ],
      1,
      "Il rischio comune può permanere."
    ],
    [
      "Volatilità",
      "Due asset hanno uguale rendimento medio. Quello con volatilità maggiore ha necessariamente rendimento futuro maggiore?",
      [
        "Sì",
        "No",
        "Solo se i rendimenti sono normali"
      ],
      1,
      "La volatilità misura dispersione, non garantisce rendimento."
    ],
    [
      "Rischio di coda",
      "Un quantile di perdita al 95% è 10. Cosa misura la perdita attesa di coda?",
      [
        "La media delle perdite nella coda peggiore del 5%",
        "La perdita massima possibile",
        "La perdita media in tutti gli scenari"
      ],
      0,
      "La media di coda (con opportuna gestione degli atomi)."
    ],
    [
      "Cambio",
      "Un asset in valuta estera resta invariato; la valuta estera si deprezza del 10% rispetto all'euro. Per un investitore in euro non coperto?",
      [
        "+10%",
        "0%",
        "−10%"
      ],
      2,
      "Il valore in euro diminuisce del 10%."
    ],
    [
      "Costi",
      "Due fondi hanno gli stessi rendimenti lordi, ma costi annui differenti. Quale ha patrimonio netto maggiore dopo dieci anni?",
      [
        "Quello con costi maggiori",
        "Quello con costi minori",
        "Sono uguali"
      ],
      1,
      "I costi riducono la base di capitalizzazione."
    ],
    [
      "Contributi al rischio",
      "Due asset pesano entrambi il 50%. Contribuiscono necessariamente allo stesso rischio?",
      [
        "Sì",
        "No",
        "Sì, se entrambi hanno rendimento positivo"
      ],
      1,
      "Dipende da volatilità e covarianze."
    ]
  ],
  "risk": [
    [
      "w1",
      "Disponibilità",
      "In un mandato virtuale a lungo termine, quanto saresti disposto ad accettare fluttuazioni temporanee in cambio di un premio atteso? ",
      [
        "Per nulla",
        "Poco",
        "Moderatamente",
        "Molto",
        "Moltissimo"
      ]
    ],
    [
      "w2",
      "Disponibilità",
      "Tra una soluzione stabile e una rischiosa con premio atteso superiore ma non garantito, quanto considereresti la seconda?",
      [
        "Per nulla",
        "Poco",
        "Moderatamente",
        "Molto",
        "Moltissimo"
      ]
    ],
    [
      "c1",
      "Capacità (caso ipotetico)",
      "Un investitore deve pagare 20.000 € tra sei mesi e possiede solo 20.000 €. Quale capacità di sostenere perdite su quel capitale ha?",
      [
        "Molto limitata",
        "Limitata",
        "Media",
        "Elevata",
        "Illimitata"
      ]
    ],
    [
      "c2",
      "Capacità (caso ipotetico)",
      "Un investitore ha un fondo emergenze separato e nessun esborso previsto per dieci anni. Rispetto al caso precedente, la capacità di assorbire fluttuazioni è:",
      [
        "Molto minore",
        "Minore",
        "Uguale",
        "Maggiore",
        "Necessariamente illimitata"
      ]
    ],
    [
      "risk_p1",
      "Percezione",
      "A parità di probabilità e importi, quanto percepisci rischiosa una perdita virtuale di 20%?",
      [
        "Minima",
        "Bassa",
        "Media",
        "Alta",
        "Massima"
      ]
    ],
    [
      "e1",
      "Reazione emotiva",
      "Quanto disagio proveresti osservando il patrimonio virtuale scendere da 100.000 a 80.000 €?",
      [
        "Nessuno",
        "Lieve",
        "Moderato",
        "Elevato",
        "Estremo"
      ]
    ],
    [
      "h1",
      "Orizzonte dichiarato",
      "Per il mandato virtuale, quale orizzonte preferisci?",
      [
        "Meno di 1 anno",
        "1–3 anni",
        "3–5 anni",
        "5–10 anni",
        "Oltre 10 anni"
      ]
    ]
  ],
  "gains": [
    50,
    100,
    125,
    150,
    175,
    200,
    250,
    300,
    400
  ],
  "pairs": [
    [
      "framing",
      "a",
      "Un capitale di 100.000 € è esposto a perdita totale. Scegli: salvare certamente 40.000 € oppure avere il 40% di probabilità di salvarne 100.000 e il 60% di salvarne zero.",
      [
        "Certezza",
        "Lotteria"
      ]
    ],
    [
      "framing",
      "b",
      "Un capitale di 100.000 € è esposto a perdita totale. Scegli: perdere certamente 60.000 € oppure avere il 40% di probabilità di non perdere nulla e il 60% di perdere tutto.",
      [
        "Certezza",
        "Lotteria"
      ]
    ],
    [
      "framing2",
      "a",
      "Scegli per 10.000 € virtuali: mantenere certamente 7.000 € oppure mantenere 10.000 € con probabilità 70%, zero altrimenti.",
      [
        "Certezza",
        "Lotteria"
      ]
    ],
    [
      "framing2",
      "b",
      "Scegli per 10.000 € virtuali: perdere certamente 3.000 € oppure non perdere nulla con probabilità 70%, perdere 10.000 € altrimenti.",
      [
        "Certezza",
        "Lotteria"
      ]
    ],
    [
      "anchor",
      "a",
      "Un numero casuale estratto prima della domanda è 40. Un titolo anonimo ha un unico pagamento futuro di 110 € tra un anno, tasso di sconto certo 10%. Quanto stimi il valore oggi in euro?",
      null
    ],
    [
      "anchor",
      "b",
      "Un numero casuale estratto prima della domanda è 180. Un altro titolo identico ha un unico pagamento futuro di 110 € tra un anno, tasso certo 10%. Quanto stimi il valore oggi in euro?",
      null
    ],
    [
      "recency",
      "a",
      "Rendimenti passati di un asset: −5%, −3%, −2%, +1%, +2%, +3%, +4%, +5%. Il generatore futuro è indipendente dall'ordine passato e ha media 0%. Stima il rendimento atteso del prossimo mese in percentuale.",
      null
    ],
    [
      "recency",
      "b",
      "Rendimenti passati di un altro asset: +5%, +4%, +3%, +2%, +1%, −2%, −3%, −5%. Il generatore futuro è identico e ha media 0%. Stima il rendimento atteso del prossimo mese in percentuale.",
      null
    ],
    [
      "herding",
      "a",
      "Due asset anonimi hanno identici costi, distribuzioni e liquidità. Il gruppo non ha alcuna informazione aggiuntiva. L'80% del gruppo sceglie A. Quanta quota percentuale assegni ad A?",
      null
    ],
    [
      "herding",
      "b",
      "Due asset anonimi hanno identici costi, distribuzioni e liquidità. Il gruppo non ha alcuna informazione aggiuntiva. Il 20% del gruppo sceglie A. Quanta quota percentuale assegni ad A?",
      null
    ],
    [
      "familiarity",
      "a",
      "Due fondi identici per distribuzioni, costi, valuta e liquidità. Il nome di A ti viene mostrato ripetutamente in pubblicità, priva di informazione finanziaria. Quota percentuale in A?",
      null
    ],
    [
      "familiarity",
      "b",
      "Due fondi identici per distribuzioni, costi, valuta e liquidità. Il nome di B ti viene mostrato ripetutamente in pubblicità, priva di informazione finanziaria. Quota percentuale in A?",
      null
    ],
    [
      "naive",
      "a",
      "Scegli una quota percentuale complessiva azionaria: menu con un fondo azionario e un fondo obbligazionario.",
      null
    ],
    [
      "naive",
      "b",
      "Stesse esposizioni, costi e rischi: menu con tre fondi azionari perfettamente identici tra loro e un fondo obbligazionario. Quota percentuale complessiva azionaria?",
      null
    ],
    [
      "ambiguity",
      "a",
      "Urna con 50 palline rosse e 50 nere. Puntando sul rosso vinci 100 € virtuali se esce rosso. Scegli tra puntata o 50 € certi.",
      [
        "Certo",
        "Puntata"
      ]
    ],
    [
      "ambiguity",
      "b",
      "Urna con 100 palline rosse o nere, proporzione ignota. Puntando sul rosso vinci 100 € virtuali se esce rosso. Scegli tra puntata o 50 € certi.",
      [
        "Certo",
        "Puntata"
      ]
    ],
    [
      "outcome",
      "a",
      "Una scelta era conforme al mandato e usava correttamente tutte le informazioni disponibili. Il risultato casuale è positivo. Valuta la qualità del processo da 0 a 100.",
      null
    ],
    [
      "outcome",
      "b",
      "Una scelta era conforme allo stesso mandato e usava correttamente tutte le informazioni disponibili. Il risultato casuale è negativo. Valuta la qualità del processo da 0 a 100.",
      null
    ]
  ],
  "bayes": [
    [
      0.2,
      0.75,
      0.25
    ],
    [
      0.1,
      0.8,
      0.2
    ],
    [
      0.6,
      0.2,
      0.8
    ],
    [
      0.8,
      0.3,
      0.7
    ],
    [
      0.3,
      0.9,
      0.3
    ],
    [
      0.7,
      0.1,
      0.4
    ],
    [
      0.4,
      0.6,
      0.4
    ],
    [
      0.5,
      0.4,
      0.6
    ]
  ]
};
const behavioralCore=(function core(){
const posterior=(p,a,b)=>a*p/(a*p+b*(1-p));
const logit=p=>Math.log(p/(1-p));
const utility=(x,r)=>Math.abs(r-1)<1e-8?Math.log(x):Math.expm1((1-r)*Math.log(x))/(1-r);
const euDiff=(p,r)=>p*(utility(200,r)-utility(385,r))+(1-p)*(utility(160,r)-utility(10,r));
function riskInterval(choices){if(choices.length!==10||choices.some(x=>x!=="A"&&x!=="B"))return {status:"incompleto"}; if(choices[9]!=="B")return {status:"violazione dominanza"}; if(choices.some((x,i)=>x==="A"&&choices.slice(0,i).includes("B")))return {status:"cambi multipli"};let lo=null,hi=null;for(let i=0;i<=2000;i++){const r=-5+i/200; if(choices.every((x,j)=>x==="A"?euDiff((j+1)/10,r)>=-1e-9:euDiff((j+1)/10,r)<=1e-9)){lo??=r;hi=r;}}return lo===null?{status:"nessuna soluzione nella griglia"}:{status:"ok",lo,hi,left:lo===-5,right:hi===5};}
function lossInterval(gs,cs){if(cs.length!==gs.length||cs.some(x=>x!=="yes"&&x!=="no"))return {status:"incompleto"};let i=cs.indexOf("yes");if(i>=0&&cs.slice(i).includes("no"))return {status:"cambi multipli"};return {status:"ok",lo:i===0?0:gs[i<0?gs.length-1:i-1]/100,hi:i<0?null:gs[i]/100};}
function calibration(rows){let valid=rows.filter(x=>x.answer!==null&&Number.isFinite(x.conf));if(!valid.length)return null;let n=valid.length,k=valid.reduce((s,x)=>s+Number(x.correct),0)/n,c=valid.reduce((s,x)=>s+x.conf,0)/n;return {n,k,c,gap:c-k,brier:valid.reduce((s,x)=>s+(x.conf-Number(x.correct))**2,0)/n};}
function shuffled(xs,seed){let a=xs.slice(),s=seed>>>0;for(let i=a.length-1;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;let j=s%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
return {posterior,logit,utility,euDiff,riskInterval,lossInterval,calibration,shuffled};
})();
if(typeof module!=="undefined") module.exports={behavioralCore,behavioralData};
if(typeof document!=="undefined") (function browser(data,model){
const root=document.getElementById("behavioral-lab");if(!root)return;
const {literacy,risk,gains,pairs,bayes}=data;
const seed=crypto.getRandomValues(new Uint32Array(1))[0], state={version:"2.0",seed,answers:{}};
const groups=[[],[],[],[],[]];
literacy.forEach((q,i)=>groups[0].push({id:"l"+i,q:q[1],opts:q[2].concat("Non so"),confidence:true}));
risk.forEach(q=>groups[1].push({id:q[0],q:q[2],opts:q[3]}));
groups[1].push({id:"dd",q:"Quale drawdown massimo (%) ritieni di poter tollerare senza cambiare strategia, nel mandato virtuale?",min:0,max:100});
for(let i=1;i<=10;i++)groups[2].push({id:"r"+i,q:`Probabilità premio alto ${i*10}%, premio basso ${100-i*10}%. A: 200 € oppure 160 €; B: 385 € oppure 10 €. Quale scegli?`,opts:["A","B"]});
gains.forEach((g,i)=>groups[3].push({id:"m"+i,q:`50% di guadagnare ${g} € e 50% di perdere 100 €. Rifiutare equivale a zero.`,opts:["Rifiuto","Accetto"]}));
const pitems=pairs.map((p,i)=>({id:"p"+i,q:p[2],opts:p[3],min:p[0]==="recency"?-100:0,max:p[0]==="anchor"?1000:100}));
const left=model.shuffled(pitems.filter((_,i)=>pairs[i][1]==="a"),seed),right=model.shuffled(pitems.filter((_,i)=>pairs[i][1]==="b"),seed^12345);
groups[4]=seed%2?left.concat(right):right.concat(left);
const bitems=bayes.map((b,i)=>({id:"b"+i,q:`Probabilità iniziale di recessione ${Math.round(b[0]*100)}%. Probabilità del segnale se recessione ${Math.round(b[1]*100)}%, se non recessione ${Math.round(b[2]*100)}%. Dopo il segnale, quale probabilità (%) attribuisci alla recessione?`,min:0,max:100}));
const tasks=model.shuffled(groups[0],seed).concat(groups[1],groups[2],groups[3],groups[4],model.shuffled(bitems,seed^54321));
let cursor=0;
function el(tag,txt){let e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;}
function add(tag,txt,parent=root){let e=el(tag,txt);parent.append(e);return e;}
function button(txt,fn,parent=root){let e=add("button",txt,parent);e.type="button";e.addEventListener("click",fn);return e;}
function render(){root.replaceChildren();let progress=add("p",`Decisione ${cursor+1} di ${tasks.length} — nessuna risposta inviata a un server.`);progress.setAttribute("role","status");let item=tasks[cursor],title=add("h3",item.q);title.tabIndex=-1;let form=add("form"),fs=add("fieldset",undefined,form);add("legend","Scegli una risposta",fs);let old=state.answers[item.id], input, conf;
if(item.opts){let options=item.confidence?model.shuffled(item.opts.map((v,i)=>({v,i})).slice(0,-1),seed^Number(item.id.slice(1))).concat({v:"Non so",i:3}):item.opts.map((v,i)=>({v,i}));options.forEach(o=>{let label=add("label",undefined,fs),r=add("input",undefined,label);r.type="radio";r.name="choice";r.value=o.i;r.required=true;r.checked=old?.value===o.i;label.append(document.createTextNode(" "+o.v));});}
else{let label=add("label","Valore numerico",fs);input=add("input",undefined,label);input.type="number";input.min=item.min;input.max=item.max;input.step="any";input.required=true;if(old)input.value=old.value;}
if(item.confidence){let label=add("label","Probabilità (%) che la risposta scelta sia corretta (non richiesta se «Non so»)",fs);conf=add("input",undefined,label);conf.type="number";conf.min=0;conf.max=100;conf.step=1;conf.value=old?.conf??"";function update(){let chosen=form.querySelector('input[name="choice"]:checked');conf.disabled=chosen?.value==="3";conf.required=!conf.disabled;}form.addEventListener("change",update);update();}
let submit=add("button",cursor===tasks.length-1?"Concludi e analizza":"Conferma e continua",form);submit.type="submit";
form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;let v=item.opts?Number(form.querySelector('input[name="choice"]:checked').value):Number(input.value);state.answers[item.id]={value:v,conf:item.confidence&&v!==3?Number(conf.value):null};cursor++;if(cursor===tasks.length){if(window.behavioralMarket)window.behavioralMarket.start(root,state,report);else root.textContent="Modulo di mercato non disponibile. Ricaricare la pagina.";}else{render();root.querySelector("h3").focus();}});
button("Interrompi e azzera sessione",()=>{if(confirm("Eliminare tutte le risposte?"))location.reload();});}
function report(){root.replaceChildren();add("h3","Report sperimentale individuale");add("p","Risultati didattici, non validati psicometricamente; non sono una raccomandazione né una profilazione regolamentare.");
const a=id=>state.answers[id]?.value, fmt=x=>Number(x).toFixed(2), pct=x=>fmt(100*x)+"%";
function section(title,headers,rows){add("h4",title);let wrap=add("div");wrap.className="bl-table";wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label",title);let t=add("table",undefined,wrap),head=add("thead",undefined,t),tr=add("tr",undefined,head);headers.forEach(h=>{let th=add("th",h,tr);th.scope="col";});let body=add("tbody",undefined,t);rows.forEach(row=>{let tr=add("tr",undefined,body);row.forEach(v=>add("td",String(v),tr));});}
let lrows=literacy.map((q,i)=>({answer:a("l"+i)===3?null:a("l"+i),correct:a("l"+i)===q[3],conf:state.answers["l"+i].conf===null?null:state.answers["l"+i].conf/100})),cal=model.calibration(lrows);
add("p",`Conoscenze: ${lrows.filter(x=>x.correct).length}/${literacy.length} corrette, ${lrows.filter(x=>x.answer===null).length} «Non so».`);
add("p",cal?`Calibrazione sulle ${cal.n} risposte valutabili: accuratezza ${pct(cal.k)}, fiducia ${pct(cal.c)}, divario ${fmt(100*cal.gap)} punti percentuali; Brier ${fmt(cal.brier)}.`:"Calibrazione non disponibile.");
section("Correzione delle conoscenze",["Area","Esito","Spiegazione"],literacy.map((q,i)=>[q[0],lrows[i].correct?"Corretta":lrows[i].answer===null?"Non so":"Errata",q[4]]));
section("Preferenze e capacità: dimensioni distinte",["Dimensione","Risposta"],risk.map(q=>[q[1],q[3][a(q[0])]]).concat([["Drawdown dichiarato",a("dd")+"%"]]));
let rs=model.riskInterval(Array.from({length:10},(_,i)=>a("r"+(i+1))===0?"A":"B"));add("h4","Avversione al rischio");add("p",rs.status==="ok"?`Intervallo CRRA sulla griglia: ${rs.left?"bordo sinistro censurato: ":""}${fmt(rs.lo)} – ${rs.right?"bordo destro censurato: ":""}${fmt(rs.hi)}. Passo 0,005, dominio −5…5; utilità sui premi, senza ricchezza esterna.`:rs.status+"; nessuna stima forzata.");
let ls=model.lossInterval(gains,gains.map((_,i)=>a("m"+i)===1?"yes":"no"));add("h4","Avversione alle perdite");add("p",ls.status==="ok"?`Intervallo indicativo λ: ${fmt(ls.lo)} – ${ls.hi===null?"non limitato":fmt(ls.hi)} (utilità lineare e probabilità simmetriche).`:ls.status+"; nessuna stima forzata.");
let pmap={};pairs.forEach((p,i)=>{(pmap[p[0]]??={})[p[1]]=a("p"+i);});
section("Contrasti sperimentali (nessuna soglia diagnostica)",["Esperimento","A","B","Contrasto"],Object.entries(pmap).map(([k,v])=>[k,v.a,v.b,k.startsWith("framing")||k==="ambiguity"?(v.a===v.b?"Scelta invariata":"Scelta cambiata"):fmt(v.b-v.a)]));
add("p","Nei due framing, 0=certezza e 1=lotteria; nell'ambiguità, 0=certo e 1=puntata. Ancoraggio: euro; altri contrasti numerici: punti percentuali o scala 0–100. Ambiguità e preferenza per rischio non sono errori in sé. Effetti diversi possono produrre la stessa risposta.");
let errors=bayes.map((b,i)=>a("b"+i)-100*model.posterior(...b));
section("Aggiornamento delle probabilità",["Caso","Tua stima %","Benchmark %","Errore in punti percentuali"],bayes.map((b,i)=>[i+1,a("b"+i),fmt(100*model.posterior(...b)),fmt(errors[i])]));
add("p",`Errore assoluto medio: ${fmt(errors.reduce((s,e)=>s+Math.abs(e),0)/errors.length)} punti percentuali. Segnali ipotetici, nessuna previsione di mercato.`);
if(window.behavioralMarket)window.behavioralMarket.report(root,state);
button("Esporta risposte JSON",()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=el("a");link.href=url;link.download="behavioral-lab-session.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
button("Nuova sessione",()=>location.reload());root.querySelector("h3").tabIndex=-1;root.querySelector("h3").focus();}
render();
})(behavioralData,behavioralCore);
