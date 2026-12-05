(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim();

  /* ---------- brilho que segue o cursor ---------- */
  function follow(el,xv,yv){el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty(xv,(e.clientX-r.left)+'px');el.style.setProperty(yv,(e.clientY-r.top)+'px');});}
  follow(document.getElementById('contato'),'--gx','--gy');

  /* ---------- projetos (dados em projects.js) ----------
     Os que têm `featured` viram blocos grandes, na ordem do número; o resto vai
     para a lista "Outros projetos", que filtra pelas abas e abre os detalhes. */
  const featuredEl=document.getElementById('featured'),projects=document.getElementById('projects');
  const preview=document.getElementById('idxPreview'),previewImg=preview.querySelector('img');
  const countEl=document.getElementById('projCount');
  const hover=matchMedia('(hover:hover) and (pointer:fine)').matches;
  let filter='all';
  const T=(lang,pt,key)=>lang==='en'?EN[key]:pt;
  const pick=(base,lang)=>lang==='en'&&base.en?{...base,...base.en,link:{...base.link,...base.en.link}}:base;
  const CAT={produto:'Produto próprio',empresa:'Para empresas e clientes',estudo:'Estudos e pessoais'};
  const pad=n=>String(n).padStart(2,'0');
  const arrow='<span aria-hidden="true">↗</span>';
  function linksHtml(p,lang,cls){
    let h='';
    if(p.demo)h+=`<a class="${cls} primary" href="${p.demo}">${T(lang,'Ver demo interativa','cta.demo')} ${arrow}</a>`;
    if(p.link.href)h+=`<a class="${cls}${p.demo?'':' primary'}" href="${p.link.href}" target="_blank" rel="noopener">${p.link.text} ${arrow}</a>`;
    else h+=`<span class="${cls} note">${p.link.text}</span>`;
    return h;
  }
  function applyFilter(){
    projects.querySelectorAll('.idx-row').forEach(r=>{r.hidden=!(filter==='all'||r.dataset.s===filter);});
  }
  function renderProjects(lang){
    curLang=lang;
    const all=window.PROJECTS.map(b=>pick(b,lang));
    const feat=all.filter(p=>p.featured).sort((a,b)=>a.featured-b.featured);
    const rest=all.filter(p=>!p.featured);
    countEl.textContent=(lang==='en'?EN['projects.count']:'{n} projetos · {f} em destaque').replace('{n}',all.length).replace('{f}',feat.length);

    featuredEl.innerHTML=feat.map((p,i)=>`
      <article class="feat${i%2?' flip':''}" style="--b:${p.brand}">
        <a class="feat-media" href="${p.demo||p.link.href||'#'}"${!p.demo&&p.link.href?' target="_blank" rel="noopener"':''}${!p.demo&&!p.link.href?' tabindex="-1" aria-disabled="true"':''} aria-label="${p.title}">
          <span class="dots" aria-hidden="true"></span>
          <span class="frame"><i></i><img src="${p.image}" alt="" loading="lazy" decoding="async"></span>
        </a>
        <div class="feat-body">
          <div class="feat-meta"><span class="feat-n">${pad(p.featured)}</span><span>${T(lang,CAT[p.filter],'cat.'+p.filter)}</span><span class="status${p.statusKind?' '+p.statusKind:''}">${p.status}</span></div>
          <h3>${p.title}</h3>
          <p class="feat-tag">${p.tagline}</p>
          <p class="feat-desc">${p.desc}</p>
          <ul class="feat-facts">${p.facts.map(f=>`<li>${f}</li>`).join('')}</ul>
          <div class="chips">${p.chips.map(c=>`<span>${c}</span>`).join('')}</div>
          <div class="feat-links">${linksHtml(p,lang,'flink')}</div>
        </div>
      </article>`).join('');

    projects.innerHTML=rest.map((p,i)=>`
      <details class="idx-row" data-s="${p.filter}" style="--b:${p.brand}"${p.image?` data-img="${p.image}"`:''}>
        <summary>
          <span class="idx-n">${pad(i+feat.length+1)}</span>
          <span class="idx-name"><b>${p.title}</b><small>${p.tagline}</small></span>
          <span class="idx-stack">${p.chips.slice(0,3).join(' · ')}</span>
          <span class="status${p.statusKind?' '+p.statusKind:''}">${p.status}</span>
          <span class="idx-plus" aria-hidden="true"></span>
        </summary>
        <div class="idx-more">
          ${p.image?`<img src="${p.image}" alt="" loading="lazy" decoding="async">`:''}
          <div>
            <p>${p.desc}</p>
            <div class="chips">${p.chips.map(c=>`<span>${c}</span>`).join('')}</div>
            <div class="feat-links">${linksHtml(p,lang,'flink')}</div>
          </div>
        </div>
      </details>`).join('');

    featuredEl.querySelectorAll('.feat-media').forEach(el=>follow(el,'--mx','--my'));
    if(hover)projects.querySelectorAll('.idx-row[data-img]').forEach(r=>{
      const s=r.querySelector('summary');
      s.addEventListener('pointerenter',()=>{if(r.open)return;previewImg.src=r.dataset.img;preview.style.setProperty('--b',r.style.getPropertyValue('--b'));preview.classList.add('on');});
      s.addEventListener('pointerleave',()=>preview.classList.remove('on'));
      s.addEventListener('pointermove',e=>{preview.style.transform=`translate(${e.clientX+24}px,${e.clientY-90}px)`;});
      r.addEventListener('toggle',()=>preview.classList.remove('on'));
    });
    applyFilter();
  }
  let curLang='pt';

  /* ---------- abas da lista ---------- */
  const fb=document.querySelectorAll('.filters button');
  fb.forEach(b=>b.addEventListener('click',()=>{
    fb.forEach(x=>x.setAttribute('aria-pressed',x===b));
    filter=b.dataset.f;applyFilter();
  }));

  /* ---------- stack (ícones em icons.js) ---------- */
  const {DEVICONS,GENERIC}=window;
  const groups={back:['Back-end','var(--node)'],front:['Front-end','var(--accent)'],data:['Dados','var(--c-data)'],infra:['DevOps e Cloud','var(--c-infra)'],more:['Práticas','var(--c-ai)']};
  const techs=[
    ['nodejs','Node.js','back'],['python','Python','back'],['php','PHP','back'],['java','Java','back'],['spring','Spring Boot','back'],
    ['typescript','TypeScript','front'],['javascript','JavaScript','front'],['react','React','front'],['nextjs','Next.js','front'],['tailwindcss','Tailwind CSS','front'],
    ['postgresql','PostgreSQL','data'],['supabase','Supabase','data'],['mysql','MySQL','data'],['sqlserver','SQL Server','data'],['mongodb','MongoDB','data'],
    ['linux','Linux','infra'],['docker','Docker','infra'],['nginx','Nginx','infra'],['oracle','Oracle Cloud','infra'],['git','Git','infra'],
    ['ai','Agentes de IA','more'],['integ','WhatsApp e Instagram','more'],['api','APIs REST','more'],['sec','RLS e segurança','more'],['tst','Testes automatizados','more'],
  ];
  const tiles=document.getElementById('tiles'),legend=document.getElementById('legend');
  techs.forEach(([s,n,g],i)=>{
    const el=document.createElement('div');el.className='tile';el.dataset.g=g;el.style.setProperty('--c',groups[g][1]);
    el.innerHTML=`<div class="num"><span>${String(i+1).padStart(2,'0')}</span><i></i></div><div class="ico" aria-hidden="true">${DEVICONS[s]||GENERIC[s]||''}</div><div class="name" data-i18n="tech.${s}">${n}</div>`;
    follow(el,'--mx','--my');tiles.appendChild(el);
  });
  Object.entries(groups).forEach(([k,[label,c]])=>{
    const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.i18n='group.'+k;b.style.setProperty('--c',c);b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>{
      const on=b.getAttribute('aria-pressed')!=='true';
      legend.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));
      b.setAttribute('aria-pressed',on);
      tiles.querySelectorAll('.tile').forEach(t=>t.classList.toggle('dim',on&&t.dataset.g!==k));
    });
    legend.appendChild(b);
  });

  /* ---------- idioma (traduções em i18n.js) ----------
     PT é o texto original do HTML; na primeira troca ele é guardado para poder voltar.
     Ordem de escolha: ?lang= na URL, escolha salva, idioma do navegador. */
  const EN=window.I18N_EN,orig=new WeakMap(),origAria=new WeakMap();
  const meta=document.querySelector('meta[name="description"]'),metaPT=meta.content;
  function setLang(lang){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      if(!orig.has(el))orig.set(el,el.innerHTML);
      const t=lang==='en'?EN[el.dataset.i18n]:undefined;
      el.innerHTML=t!==undefined?t:orig.get(el);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el=>{
      if(!el.dataset.altPt)el.dataset.altPt=el.alt;
      el.alt=lang==='en'?EN[el.dataset.i18nAlt]:el.dataset.altPt;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
      if(!origAria.has(el))origAria.set(el,el.getAttribute('aria-label'));
      el.setAttribute('aria-label',lang==='en'?EN[el.dataset.i18nAria]:origAria.get(el));
    });
    meta.content=lang==='en'?EN['meta.description']:metaPT;
    document.documentElement.lang=lang==='en'?'en':'pt-BR';
    document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
    renderProjects(lang);
  }
  let saved=null;
  try{saved=localStorage.getItem('lang')}catch(e){}
  const q=new URLSearchParams(location.search).get('lang');
  const start=['pt','en'].includes(q)?q:['pt','en'].includes(saved)?saved:(/^pt\b/i.test(navigator.language||'pt')?'pt':'en');
  setLang(start);
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{
    setLang(b.dataset.lang);
    try{localStorage.setItem('lang',b.dataset.lang)}catch(e){}
  }));

  /* ---------- campo de pontos do hero ---------- */
  const cv=document.getElementById('field'),ctx=cv.getContext('2d'),hero=cv.parentElement;
  let W,H,dpr,fg,ac,mouse={x:-9e3,y:-9e3,tx:-9e3,ty:-9e3},t0=performance.now();
  const COLS=64,ROWS=34;
  function resize(){dpr=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);fg=css('--fg');ac=css('--accent');}
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mouse.tx=e.clientX-r.left;mouse.ty=e.clientY-r.top;});
  hero.addEventListener('pointerleave',()=>{mouse.tx=mouse.ty=-9e3;});
  function frame(now){
    const t=(now-t0)/1000;
    mouse.x+= (mouse.tx-mouse.x)*.08; mouse.y+=(mouse.ty-mouse.y)*.08;
    ctx.clearRect(0,0,W,H);
    const cx=W*.62,horizon=H*.18,fov=W*.9;
    for(let j=0;j<ROWS;j++){
      const z=1+j*.42;                         // profundidade
      for(let i=0;i<COLS;i++){
        const x=(i/(COLS-1)-.5)*14;
        const wave=Math.sin(x*.55+t*.7)*.55+Math.cos(z*.6-t*.5)*.45+Math.sin((x+z)*.3+t*.35)*.35;
        let sx=cx+x/z*fov*.18, sy=horizon+(2.6-wave*.5)/z*fov*.2;
        const dx=sx-mouse.x,dy=sy-mouse.y,d=Math.hypot(dx,dy),inf=Math.max(0,1-d/160);
        sy-=inf*18*Math.sin(d*.06-t*4);
        if(sx<-10||sx>W+10||sy<-10||sy>H+10)continue;
        const depth=1-j/ROWS, r=.5+depth*1.3+inf*1.2;
        ctx.globalAlpha=(.08+depth*.5)*(.55+wave*.25)+inf*.5;
        ctx.fillStyle=inf>.15?ac:fg;
        ctx.beginPath();ctx.arc(sx,sy,r,0,6.283);ctx.fill();
      }
    }
    ctx.globalAlpha=1;
    if(!reduce)requestAnimationFrame(frame);
  }
  addEventListener('resize',()=>{resize();if(reduce)frame(performance.now());});
  resize();requestAnimationFrame(frame);
})();
