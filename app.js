(function(){
  const C = window.CONFIG || {};
  const P = window.PRODUCTOS || [];
  const CATS = [
    {id:"pequenos", c:"Pequeños", t:"Pequeños y para la familia", s:"Cebollitas, triangulitos, volcanes, varillas y más."},
    {id:"cajas-chicas", c:"8–19 tiros", t:"Cajas de 8 a 19 tiros", s:"Buenas para empezar o completar el combo."},
    {id:"cajas-medianas", c:"25–49 tiros", t:"Cajas de 25 a 49 tiros", s:"Para la noche del 24 y el 31."},
    {id:"cajas-grandes", c:"Grandes", t:"Cajas grandes y gigantes", s:"De 25 a 138 tiros, con cajas gigantes de efecto alto."},
    {id:"show", c:"Shows", t:"Shows completos", s:"De 150 a 500 tiros para cerrar el año en grande."}
  ];
  CATS.sort((x,y)=>P.filter(p=>p.cat===x.id).every(p=>p.agotado)-P.filter(p=>p.cat===y.id).every(p=>p.agotado));
  const NOFOTO = `<div class="nofoto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>Foto próximamente</div>`;
  const fmt = n => "RD$" + n.toLocaleString("es-DO");
  const byId = {}, owner = {}, sel = {};
  P.forEach(p=>{
    if (p.variantes) { sel[p.id]=p.variantes[0].id; p.variantes.forEach(v=>{ byId[v.id]={id:v.id,nombre:p.nombre,contenido:v.contenido,precio:v.precio,foto:p.foto}; owner[v.id]=p; }); }
    else { byId[p.id]=p; owner[p.id]=p; }
  });
  const cur = p => byId[sel[p.id]||p.id];
  const $ = id => document.getElementById(id);

  // config text
  if (C.nombreNegocio) { $("brand").innerHTML = C.nombreNegocio.replace(/(\S+)$/, "<span>$1</span>"); }
  $("notice").innerHTML = "<strong>Solo mayores de 18 años.</strong> " + (C.zonaEntrega ? "Entregas en " + C.zonaEntrega + ". " : "") + "Los precios pueden cambiar según disponibilidad; te confirmamos todo por WhatsApp antes de entregar.";

  // cart state (localStorage is optional)
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("fw-cart") || "{}") || {}; } catch(e) { cart = {}; }
  for (const k in cart) if (!byId[k]||byId[k].agotado) delete cart[k];
  const save = () => { try { localStorage.setItem("fw-cart", JSON.stringify(cart)); } catch(e){} };

  // filters
  let cat = "all";
  const chips = $("chips");
  const fbar = $("fbar");
  $("sBtn").onclick=()=>{fbar.classList.add("searching");$("q").focus();};
  $("sClose").onclick=()=>{fbar.classList.remove("searching");$("q").value="";render();};
  const chipDefs = [{id:"all",t:"Todo"}].concat(CATS.map(c=>({id:c.id,t:c.c})));
  chipDefs.forEach((c,i)=>{
    const b=document.createElement("button"); b.className="chip"; b.textContent=c.t; b.dataset.c=c.id;
    b.setAttribute("aria-pressed", c.id==="all"); b.onclick=()=>{cat=c.id; chips.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x.dataset.c===cat)); render(); const top=$("catalog").getBoundingClientRect().top+scrollY-130; if(scrollY>top) scrollTo({top,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});};
    chips.appendChild(b);
  });
  $("q").addEventListener("input", render);
  $("sort").addEventListener("change", render);

  function qtyCtl(id){
    const q = cart[id]||0;
    if(!q) return `<button class="add" data-add="${id}">Agregar</button>`;
    return `<div class="qty"><button data-dec="${id}" aria-label="Quitar uno">−</button><span>${q}</span><button data-inc="${id}" aria-label="Agregar uno">+</button></div>`;
  }
  function dyn(p){
    const c=cur(p);
    if(p.agotado) return `${p.variantes?"":`<div class="cont">${c.contenido}</div>`}<div class="row"><div class="price">${fmt(c.precio)}</div><span class="soldtag">Agotado</span></div>`;
    return `${p.variantes?"":`<div class="cont">${c.contenido}</div>`}<div class="row"><div class="price">${fmt(c.precio)}</div><div data-ctl="${c.id}">${qtyCtl(c.id)}</div></div>`;
  }
  // categorías visuales
  const TL={pequenos:"Pequeños","cajas-chicas":"8 a 19 tiros","cajas-medianas":"25 a 49 tiros","cajas-grandes":"Grandes y gigantes",show:"Shows completos"};
  $("tiles").innerHTML = CATS.map(c=>{
    const l=P.filter(p=>p.cat===c.id), f=l.find(p=>p.foto&&!p.agotado)||l.find(p=>p.foto), min=Math.min(...l.filter(p=>!p.agotado).map(p=>p.variantes?Math.min(...p.variantes.map(v=>v.precio)):p.precio));
    return `<button class="tile${isFinite(min)?"":" sold"}" data-tile="${c.id}">${isFinite(min)?"":`<span class="stamp" aria-hidden="true">Sold out</span>`}${f?`<img src="${f.foto}" alt="" width="400" height="400" loading="lazy" decoding="async">`:""}<span><b>${TL[c.id]}</b><small>${l.length} productos<br>${isFinite(min)?`desde <i>${fmt(min)}</i>`:"<i>Agotado</i>"}</small></span></button>`;
  }).join("");
  $("tiles").addEventListener("click",e=>{
    const t=e.target.closest("[data-tile]"); if(!t) return;
    chips.querySelector(`[data-c="${t.dataset.tile}"]`).click();
    const top=$("catalog").getBoundingClientRect().top+scrollY-128;
    scrollTo({top,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
  });
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();

  let imgN=0;
  function render(){
    imgN=0;
    const q = norm($("q").value.trim());
    const sort = $("sort").value;
    let html = "";
    CATS.forEach(c=>{
      if (cat!=="all" && cat!==c.id) return;
      let list = P.filter(p=>p.cat===c.id && (!q || norm(p.nombre+" "+(p.variantes?p.variantes.map(v=>v.contenido).join(" "):p.contenido)).includes(q)));
      if (sort==="asc") list.sort((a,b)=>cur(a).precio-cur(b).precio);
      if (sort==="desc") list.sort((a,b)=>cur(b).precio-cur(a).precio);
      list.sort((x,y)=>!!x.agotado-!!y.agotado);
      if (!list.length) return;
      html += `<section class="cat" id="${c.id}"><header><h2>${c.t}${list.every(p=>p.agotado)?` <span class="stamp inl">Sold out</span>`:""}</h2><span class="n">${list.length}</span></header><p class="sub">${c.s}</p><div class="grid">` +
        list.map((p,i)=>`<article class="card${p.agotado?" sold":""}" style="--i:${Math.min(i%8,7)}">
          <div class="ph">${p.agotado?`<span class="stamp" aria-hidden="true">Sold out</span>`:""}${/tiros/.test(p.contenido||"")?`<span class="badge">${p.contenido}</span>`:""}${p.foto?`<button class="zoom" data-zoom="${p.foto}" data-cap="${p.nombre}" aria-label="Ampliar foto de ${p.nombre}"><img src="${p.foto}" alt="${p.nombre}${p.variantes?"":" · "+p.contenido}" width="400" height="400" ${imgN++<4?(imgN===1?'fetchpriority="high"':""):'loading="lazy"'} decoding="async"></button>`:NOFOTO}</div>
          <div class="info"><h3>${p.nombre}</h3>
          ${p.variantes?`<div class="vars" role="radiogroup" aria-label="Presentación de ${p.nombre}">${p.variantes.map(v=>`<button role="radio" aria-checked="${v.id===sel[p.id]}" data-var="${p.id}|${v.id}">${v.etiqueta||v.contenido}</button>`).join("")}</div>`:""}
          <div class="dyn" data-card="${p.id}">${dyn(p)}</div></div>
        </article>`).join("") + `</div></section>`;
    });
    $("catalog").innerHTML = html || `<p class="empty">No encontramos productos con esa búsqueda.</p>`;
    updateCart();
    reveal();
  }

  const io = "IntersectionObserver" in window ? new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{rootMargin:"0px 0px -6% 0px"}) : null;
  function reveal(){document.querySelectorAll(".card:not(.in)").forEach(c=>io?io.observe(c):c.classList.add("in"));}

  function change(id, d){
    $("sent").hidden=true;
    cart[id] = Math.max(0,(cart[id]||0)+d);
    if(!cart[id]) delete cart[id];
    save();
    document.querySelectorAll(`[data-ctl="${id}"]`).forEach(el=>{el.innerHTML=qtyCtl(id); if(d>0){const b=el.querySelector(".qty,.add");if(b)b.classList.add("flash");}});
    updateCart();
    if(d>0){const c=$("count");c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop");}
  }
  document.addEventListener("click", e=>{
    const z=e.target.closest("[data-zoom]");
    if(z){const lb=$("lb");$("lbImg").src=z.dataset.zoom;$("lbImg").alt=z.dataset.cap;$("lbCap").textContent=z.dataset.cap;lb.showModal();return;}
    const v=e.target.closest("[data-var]");
    if(v){const [pid,vid]=v.dataset.var.split("|");sel[pid]=vid;const card=v.closest(".card");card.querySelectorAll("[data-var]").forEach(b=>b.setAttribute("aria-checked",b===v));card.querySelector(".dyn").innerHTML=dyn(owner[vid]);return;}
    const t=e.target.closest("[data-add],[data-inc],[data-dec],[data-del]"); if(!t) return;
    if(t.dataset.add&&byId[t.dataset.add].agotado) return;
    if(t.dataset.add) change(t.dataset.add,1);
    if(t.dataset.inc) change(t.dataset.inc,1);
    if(t.dataset.dec) change(t.dataset.dec,-1);
    if(t.dataset.del) change(t.dataset.del,-(cart[t.dataset.del]||0));
  });

  function totals(){
    let n=0,t=0; for(const k in cart){ n+=cart[k]; t+=cart[k]*byId[k].precio; } return {n,t};
  }
  function updateCart(){
    const {n,t}=totals();
    $("count").textContent=n; $("openCart").setAttribute("aria-label",n?"Ver pedido, "+n+(n===1?" producto":" productos"):"Ver pedido, vacío"); $("total").textContent=fmt(t); $("floatTot").textContent=fmt(t)+" ("+n+")";
    $("floatCart").classList.toggle("show", n>0);
    const keys=Object.keys(cart);
    $("items").innerHTML = keys.length ? keys.map(k=>{const p=byId[k];return `<div class="it">
      ${p.foto?`<img src="${p.foto}" alt="">`:`<div class="nf"></div>`}
      <div><h4>${p.nombre}</h4><small>${p.contenido} · ${fmt(p.precio)} c/u</small><b class="ls">${fmt(p.precio*cart[k])}</b></div>
      <div class="qty"><button data-dec="${k}" aria-label="Quitar uno">−</button><span>${cart[k]}</span><button data-inc="${k}" aria-label="Agregar uno">+</button></div>
    </div>`}).join("") : `<p class="empty">Todavía no has agregado nada.</p>`;
    $("send").disabled = !n;
  }

  const lb=$("lb");lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest("[data-lbclose]"))lb.close();});

  // drawer
  let opener=null;
  const bg=on=>["header.top","main","footer","#floatCart"].forEach(q=>{const el=document.querySelector(q);if(el)el.inert=on;});
  const open=e=>{opener=e&&e.currentTarget||null;const d=$("drawer");d.inert=false;bg(true);d.classList.add("on");$("scrim").classList.add("on");d.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("closeCart").focus();};
  const close=()=>{const d=$("drawer");d.classList.remove("on");$("scrim").classList.remove("on");d.setAttribute("aria-hidden","true");d.inert=true;bg(false);document.body.style.overflow="";if(opener)opener.focus();};
  $("openCart").onclick=open; $("floatCart").onclick=open; $("closeCart").onclick=close; $("scrim").onclick=close;
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});

  $("fEnt").addEventListener("change",()=>{$("lDir").textContent=$("fEnt").value==="Recoger"?"Dirección o sector (opcional)":"Dirección o sector";});
  if(C.whatsapp&&!/X/.test(C.whatsapp)){$("waLink").href="https://wa.me/"+C.whatsapp.replace(/\D/g,"");}else{$("waLink").hidden=true;}

  // visitas (Cloudflare Web Analytics, solo si hay token)
  if(C.cloudflareToken){
    const sc=document.createElement("script");sc.defer=true;sc.src="https://static.cloudflareinsights.com/beacon.min.js";
    sc.dataset.cfBeacon=JSON.stringify({token:C.cloudflareToken});document.head.appendChild(sc);$("privNote").hidden=false;
  }

  $("clearCart").onclick=()=>{cart={};save();$("sent").hidden=true;render();close();};
  const tt=$("toTop");
  addEventListener("scroll",()=>{tt.hidden=scrollY<1400;},{passive:true});
  tt.onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});

  // send order
  $("send").onclick=()=>{
    const name=$("fName").value.trim(), ent=$("fEnt").value, dir=$("fDir").value.trim();
    const err=$("err"); err.textContent="";
    if(!name){err.textContent="Escribe tu nombre.";return;}
    if(ent==="Delivery" && !dir){err.textContent="Escribe la dirección o sector para el delivery.";return;}
    if(!$("fAge").checked){err.textContent="Debes confirmar que eres mayor de 18 años.";return;}
    if(!C.whatsapp || /X/.test(C.whatsapp)){err.textContent="El número de WhatsApp de la tienda no está configurado.";return;}
    const {t}=totals();
    let m = `*Nuevo pedido* 🎆\n\n`;
    for(const k in cart){const p=byId[k]; m+=`• ${cart[k]} x ${p.nombre} (${p.contenido}) — ${fmt(p.precio*cart[k])}\n`;}
    m += `\n*Total estimado:* ${fmt(t)}\n\n*Nombre:* ${name}`;
    const tel=$("fTel").value.trim(); if(tel) m+=`\n*Teléfono:* ${tel}`;
    m += `\n*Entrega:* ${ent}`; if(dir) m+=`\n*Dirección:* ${dir}`;
    m += `\n*Pago:* ${$("fPago").value}`;
    const nota=$("fNota").value.trim(); if(nota) m+=`\n*Nota:* ${nota}`;
    m += `\n\nConfirmo que soy mayor de 18 años.`;
    const url="https://wa.me/"+C.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(m);
    window.open(url,"_blank","noopener");
    $("reopen").href=url; $("sent").hidden=false; $("sent").scrollIntoView({block:"nearest"});
  };

  render();


  // guía animada de uso seguro
  (function(){
    const g=$("guide"); if(!g) return;
    const S=[
      ["Base firme y plana","Colócalo sobre una superficie dura y nivelada. Si hay grama o arena, usa una tabla firme debajo. Si se inclina, no lo uses."],
      ["Distancia segura","Público y niños atrás. Guía común: 10 m para los de piso y 45 m para los que vuelan; sigue siempre lo que diga la etiqueta."],
      ["Enciende con el brazo estirado","Usa un encendedor largo, sin poner la cara ni el cuerpo encima, y jamás mires dentro del tubo."],
      ["Aléjate de inmediato","Prende la mecha y retrocede rápido. Si no prendió, no te acerques: espera al menos 20 minutos y mójalo con agua."]
    ];
    const tabs=[...g.querySelectorAll("[role=tab]")], pp=$("pp");
    const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
    let i=1, timer=null, playing=!reduce, visible=false;
    const ico={pause:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>'};
    function show(n){
      i=n; g.dataset.step=n; $("gt").textContent=n+". "+S[n-1][0]; $("gp").textContent=S[n-1][1];
      tabs.forEach(t=>{const on=+t.dataset.s===n;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;});
    }
    function tick(){show(i%4+1);}
    function sync(){clearInterval(timer);timer=null;pp.innerHTML=playing?ico.pause:ico.play;pp.setAttribute("aria-label",playing?"Pausar animación":"Reproducir animación");if(playing&&visible)timer=setInterval(tick,4200);}
    tabs.forEach(t=>t.onclick=()=>{show(+t.dataset.s);playing=false;sync();});
    pp.onclick=()=>{playing=!playing;sync();};
    g.querySelector("[role=tablist]").addEventListener("keydown",e=>{const m={ArrowRight:1,ArrowLeft:-1}[e.key];let n=m?(i-1+m+4)%4+1:e.key==="Home"?1:e.key==="End"?4:0;if(!n)return;e.preventDefault();show(n);playing=false;sync();tabs[n-1].focus();});
    new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync();},{threshold:.35}).observe(g);
    show(1); sync();
  })();

  // fuegos del hero (decorativo, se detiene fuera de pantalla y con "reducir movimiento")
  (function(){
    const cv=$("fx"); if(!cv||matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const g=cv.getContext("2d"), cols=["#ffc23d","#ff5a36","#ff6fa8","#6ec8ff","#b58cff","#ffffff"];
    let W=0,H=0,dpr=1,parts=[],rockets=[],last=0,next=0,on=true,raf=0;
    const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);};
    size(); addEventListener("resize",size);
    function burst(x,y){
      const c=cols[Math.random()*cols.length|0],n=W<600?26:44;
      for(let i=0;i<n;i++){const a=Math.PI*2*i/n,v=1.2+Math.random()*2.2;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,c});}
    }
    function frame(t){
      raf=requestAnimationFrame(frame);
      const dt=Math.min((t-last)/16.7,3);last=t;
      g.globalCompositeOperation="destination-out";g.fillStyle="rgba(0,0,0,.22)";g.fillRect(0,0,W,H);g.globalCompositeOperation="lighter";
      if(t>next){rockets.push({x:W*(.1+Math.random()*.8),y:H,ty:H*(.12+Math.random()*.4),vy:-4.2});next=t+1100+Math.random()*1500;}
      rockets=rockets.filter(r=>{r.y+=r.vy*dt;g.fillStyle="#ffd98a";g.globalAlpha=.9;g.fillRect(r.x,r.y,2,6);if(r.y<=r.ty){burst(r.x,r.y);return false;}return true;});
      parts=parts.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.035*dt;p.vx*=.992;p.life-=.012*dt;if(p.life<=0)return false;g.globalAlpha=Math.max(p.life,0)*.85;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,1.8,0,6.283);g.fill();return true;});
      g.globalAlpha=1;g.globalCompositeOperation="source-over";
    }
    const start=()=>{if(!raf&&on&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame);}};
    const stop=()=>{cancelAnimationFrame(raf);raf=0;};
    new IntersectionObserver(e=>{on=e[0].isIntersecting;on?start():stop();}).observe(cv);
    document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
    start();
  })();
})();
