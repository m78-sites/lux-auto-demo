/* Общая база демо: живёт в браузере, поэтому действие менеджера сразу видно в магазине и у Али. */
(function(){
  var KEY='lux-demo-1', D=window.LUX, S=load();
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {patch:{},add:[],ev:[],leads:[],done:{},fav:[]}; }catch(e){ return {patch:{},add:[],ev:[],leads:[],done:{},fav:[]}; } }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast('Память браузера заполнена. Нажмите «Сбросить демо» внизу.'); } fire(); }
  var subs=[]; function fire(){ subs.forEach(function(f){ f(); }); }
  window.addEventListener('storage', function(e){ if(e.key===KEY){ S=load(); fire(); } });
  function cars(){
    return S.add.concat(D.cars).map(function(c){
      var r=Object.assign({},c,S.patch[c.id]||{}); r.name=r.brand+' '+r.model;
      var mk=D.market[r.id]; if(r.market==null){ r.market=mk?mk[0]:0; r.mn=mk?mk[1]:0; }
      r.save = r.acc!=='kg' && r.market && r.market>r.price*1.015 ? r.market-r.price : 0;
      r.star = r.save && !r.mn && !r.isNew ? '*' : '';
      var b=D.buyK[r.id]; if(r.own==='own' && !r.buy && b){ r.buy=Math.round(r.price*b[0]/10000)*10000; r.cost=b[1]*1000; }
      return r;
    });
  }
  function now(){ return Date.now(); }
  var api={
    get s(){ return S; }, on:function(f){ subs.push(f); }, cars:cars,
    live:function(){ return cars().filter(function(c){ return !c.sold; }); },
    sold:function(){ return cars().filter(function(c){ return c.sold; }); },
    car:function(id){ return cars().filter(function(c){ return c.id===id; })[0]; },
    patch:function(id,p){ S.patch[id]=Object.assign({},S.patch[id]||{},p); save(); },
    add:function(c){ S.add.unshift(c); save(); },
    ev:function(lot,k,x){ S.ev.unshift({at:now(),lot:lot,k:k,x:x}); S.ev=S.ev.slice(0,40); save(); },
    events:function(){ return S.ev.map(function(e){ return {t:Math.round((now()-e.at)/60000),lot:e.lot,k:e.k,x:e.x,fresh:now()-e.at<180000}; }).concat(D.events); },
    lead:function(l){ l.id='u'+now(); l.at=now(); S.leads.unshift(l); save(); },
    leads:function(){ return S.leads.map(function(l){ return Object.assign({},l,{min:Math.round((now()-l.at)/60000),fresh:1}); }).concat(D.leads).filter(function(l){ return !S.done[l.id]; }); },
    offers:function(){ return D.offers.concat([]).filter(function(o){ return !S.done[o.id]; }).concat(); },
    done:function(id,v){ S.done[id]=v||1; save(); },
    fav:function(id){ var i=S.fav.indexOf(id); i<0?S.fav.push(id):S.fav.splice(i,1); save(); return i<0; },
    reset:function(){ localStorage.removeItem(KEY); S=load(); fire(); },
    waiters:function(name){ return D.wait.filter(function(w){ return w.m.test(name); }).reduce(function(a,w){ return a+w.n; },0); }
  };
  window.DB=api;
  /* мелочи */
  window.$=function(s,r){ return (r||document).querySelector(s); };
  window.$$=function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  window.esc=function(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  window.num=function(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'); };
  window.rub=function(n){ return num(n)+'\u00a0₽'; };
  window.mln=function(n){ return (n/1e6).toFixed(n>=1e8?0:1).replace('.',',').replace(',0','')+'\u00a0млн\u00a0₽'; };
  window.ago=function(m){ return m<1?'только что':m<60?m+'\u00a0мин назад':m<1440?Math.round(m/60)+'\u00a0ч назад':m<2880?'вчера':Math.round(m/1440)+'\u00a0дн. назад'; };
  window.plural=function(n,a,b,c){ var m=n%100,k=n%10; return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c; };
  window.img=function(c,big){ return c.photo ? c.photo : 'img/cars/'+c.id+(big?'':'-s')+'.webp'; };
  window.toast=function(t){ var e=$('#toast'); if(!e){ e=document.createElement('div'); e.id='toast'; e.setAttribute('role','status'); document.body.appendChild(e); } e.textContent=t; e.className='on'; clearTimeout(e._t); e._t=setTimeout(function(){ e.className=''; },2800); };
  window.copy=function(t){ function ok(){ toast('Скопировано'); } if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(t).then(ok,fb); else fb(); function fb(){ var a=document.createElement('textarea'); a.value=t; a.style.cssText='position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try{document.execCommand('copy');ok();}catch(e){toast('Выделите текст и скопируйте');} a.remove(); } };
  window.qr=function(text,size){ var q=qrcode(0,'M'); q.addData(text); q.make(); var n=q.getModuleCount(),d=''; for(var y=0;y<n;y++)for(var x=0;x<n;x++) if(q.isDark(y,x)) d+='M'+x+' '+y+'h1v1h-1z'; return '<svg class="qr" viewBox="-2 -2 '+(n+4)+' '+(n+4)+'" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" role="img" aria-label="QR-код"><rect x="-2" y="-2" width="'+(n+4)+'" height="'+(n+4)+'" fill="#fff"/><path d="'+d+'" fill="#111"/></svg>'; };
  var I={
    wa:'<path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3Z"/><path d="M8.6 8.2c.2 3.6 3.4 6.8 7 7.2l1-1.7-2.1-1.2-1 .9a6 6 0 0 1-2.9-2.9l.9-1-1.1-2.1-1.8.8Z"/>',
    heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.500 15.400 12 20 12 20Z"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>', menu:'<path d="M4 8h16M4 16h16"/>', right:'<path d="M5 12h14M13 6l6 6-6 6"/>', left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>', cam:'<path d="M4 8h3l1.500-2.500h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.400"/>', pin:'<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11Z"/><circle cx="12" cy="10" r="2.300"/>',
    phone:'<path d="M6 4h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2Z"/>', share:'<path d="M12 15V4M8 7.500L12 4l4 3.500M5 12v7h14v-7"/>', mic:'<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', print:'<path d="M7 8V4h10v4M7 17H4V9h16v8h-3M7 14h10v6H7z"/>', search:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>', eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="2.800"/>', qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM18 18h2v2h-2z"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>'
  };
  window.ico=function(n){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'; };
  /* окно снизу */
  var last;
  window.sheet=function(html,cls){ closeSheet(1); last=document.activeElement; var w=document.createElement('div'); w.className='sheet '+(cls||''); w.innerHTML='<div class="sh-bg"></div><div class="sh" role="dialog" aria-modal="true"><button class="sh-x" aria-label="Закрыть">'+ico('x')+'</button><div class="sh-in">'+html+'</div></div>'; document.body.appendChild(w); document.documentElement.classList.add('lock'); requestAnimationFrame(function(){ requestAnimationFrame(function(){ w.classList.add('on'); }); }); w.querySelector('.sh-bg').onclick=w.querySelector('.sh-x').onclick=function(){ closeSheet(); }; w.querySelector('.sh-x').focus({preventScroll:true}); return w.querySelector('.sh-in'); };
  window.closeSheet=function(now){ $$('.sheet').forEach(function(w){ w.classList.remove('on'); now?w.remove():setTimeout(function(){ w.remove(); },260); }); if(!document.querySelector('.carpage.on')) document.documentElement.classList.remove('lock'); if(!now&&last&&last.focus) last.focus({preventScroll:true}); };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeSheet(); });
  /* переключатель ролей */
  window.roles=function(cur){ var b=document.createElement('nav'); b.className='roles'; b.setAttribute('aria-label','Чей экран смотрим'); b.innerHTML=[['index.html','Покупатель','buy'],['manager.html','Менеджер','man'],['ali.html','Али','ali'],['partner.html','Партнёр','par']].map(function(r){ return '<a href="'+r[0]+'"'+(r[2]===cur?' class="on" aria-current="page"':'')+'>'+r[1]+'</a>'; }).join(''); document.body.appendChild(b); };
})();
