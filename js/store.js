/* Общая база демо: живёт в браузере, поэтому действие менеджера сразу видно в магазине, у Али и в «Telegram».
   В рабочей версии то же самое хранит сервер, а сообщения отправляет бот. */
(function(){
  var KEY='lux-demo-2', D=window.LUX;
  function fresh(){ return {patch:{},add:[],ev:[],leads:[],done:{},fav:[],tg:[],exp:null,sales:[]}; }
  var S=load();
  function load(){ try{ var s=JSON.parse(localStorage.getItem(KEY)); return s?Object.assign(fresh(),s):fresh(); }catch(e){ return fresh(); } }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast('Память браузера заполнена. Нажмите «Начать заново» внизу.'); } fire(); }
  var subs=[]; function fire(){ subs.forEach(function(f){ f(); }); }
  window.addEventListener('storage', function(e){ if(e.key===KEY){ var before=S.tg.length; S=load(); fire(); if(S.tg.length>before) S.tg.slice(0,S.tg.length-before).forEach(pop); } });
  function fuel(e){ e=String(e||''); return /дизель/.test(e)?'Дизель':/электро/.test(e)?'Электро':/гибрид/.test(e)?'Гибрид':'Бензин'; }
  function cars(){
    return S.add.concat(D.cars).map(function(c){
      var r=Object.assign({},c,S.patch[c.id]||{}); r.name=r.brand+' '+r.model;
      var mk=D.market[r.id]; if(r.market==null){ r.market=mk&&mk[1]?mk[0]:0; r.mn=mk?mk[1]:0; }
      r.save = r.acc!=='kg' && r.market && r.market>r.price*1.015 ? r.market-r.price : 0;
      r.kpp = r.kpp || D.kpp[r.id] || 'Автомат'; r.fuel = r.fuel || fuel(r.eng);
      var b=D.buyK[r.id]; if(r.own==='own' && r.buy==null && b){ r.buy=Math.round(r.price*b[0]/10000)*10000; r.cost=b[1]*1000; }
      return r;
    });
  }
  var ROLE={ali:'Али',kiz:'Менеджер, Кизилюрт',mhk:'Менеджер, Махачкала',has:'Менеджер, Хасавюрт'};
  function now(){ return Date.now(); }
  var api={
    get s(){ return S; }, on:function(f){ subs.push(f); }, cars:cars, role:ROLE,
    live:function(){ return cars().filter(function(c){ return !c.sold; }); },
    sold:function(){ return cars().filter(function(c){ return c.sold; }); },
    car:function(id){ return cars().filter(function(c){ return c.id===id; })[0]; },
    patch:function(id,p){ S.patch[id]=Object.assign({},S.patch[id]||{},p); save(); },
    add:function(c){ S.add.unshift(c); save(); },
    ev:function(lot,k,x){ S.ev.unshift({at:now(),lot:lot,k:k,x:x}); S.ev=S.ev.slice(0,40); save(); },
    events:function(){ return S.ev.map(function(e){ return {t:Math.round((now()-e.at)/60000),lot:e.lot,k:e.k,x:e.x,fresh:now()-e.at<180000}; }).concat(D.events); },
    lead:function(l){ l.id='u'+now(); l.at=now(); S.leads.unshift(l); save(); return l.id; },
    leads:function(){ return S.leads.map(function(l){ return Object.assign({},l,{min:Math.round((now()-l.at)/60000)}); }).filter(function(l){ return !S.done[l.id]; }); },
    offers:function(){ return D.offers.filter(function(o){ return !S.done[o.id]; }); },
    done:function(id,v){ S.done[id]=v===undefined?1:v; save(); },
    fav:function(id){ var i=S.fav.indexOf(id); i<0?S.fav.push(id):S.fav.splice(i,1); save(); return i<0; },
    reset:function(){ localStorage.removeItem(KEY); S=load(); fire(); },
    waiters:function(name){ return D.wait.filter(function(w){ return w.m.test(name); }).reduce(function(a,w){ return a+w.n; },0); },
    /* Telegram: бот пишет каждому в личку. btn: [[текст, действие]], act выполняет любая страница */
    tg:function(to,text,btn,ref){ var m={id:'t'+now()+Math.random().toString(36).slice(2,6),to:to,text:text,btn:btn||[],ref:ref||'',at:now()}; S.tg.unshift(m); S.tg=S.tg.slice(0,80); save(); pop(m); return m; },
    tgFor:function(to){ return S.tg.filter(function(m){ return m.to===to; }); },
    exp:function(){ return S.exp || JSON.parse(JSON.stringify(D.exp)); },
    setExp:function(e){ S.exp=e; save(); },
    sale:function(s){ S.sales.unshift(s); save(); },
    sales:function(){ return S.sales.concat(D.sales); }
  };
  window.DB=api;
  /* мелочи */
  window.$=function(s,r){ return (r||document).querySelector(s); };
  window.$$=function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  window.esc=function(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  window.num=function(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' '); };
  window.rub=function(n){ return (n<0?'−':'')+num(Math.abs(n))+' ₽'; };
  window.mln=function(n){ var v=Math.abs(n)/1e6; return (n<0?'−':'')+(v>=10?v.toFixed(1):v.toFixed(2)).replace(/\.?0+$/,'').replace('.',',')+' млн ₽'; };
  window.ago=function(m){ return m<1?'только что':m<60?m+' мин назад':m<1440?Math.round(m/60)+' ч назад':m<2880?'вчера':days(Math.round(m/1440)); };
  window.days=function(d){ return d<1?'сегодня':d<2?'вчера':d+' '+plural(d,'день','дня','дней')+' назад'; };
  window.plural=function(n,a,b,c){ var m=Math.abs(n)%100,k=m%10; return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c; };
  window.img=function(c,big){ return c.photo ? c.photo : 'img/cars/'+c.id+(big?'':'-s')+'.webp'; };
  window.toast=function(t){ var e=$('#toast'); if(!e){ e=document.createElement('div'); e.id='toast'; e.setAttribute('role','status'); document.body.appendChild(e); } e.textContent=t; e.className='on'; clearTimeout(e._t); e._t=setTimeout(function(){ e.className=''; },2800); };
  /* всплывашка «пришло в Telegram»: видно на той странице, чей это получатель */
  window.ME=null;
  function pop(m){ if(!window.ME||window.ME!==m.to) return; var e=$('#tgpop'); if(!e){ e=document.createElement('div'); e.id='tgpop'; e.setAttribute('role','status'); document.body.appendChild(e); e.onclick=function(){ if(window.openBot) window.openBot(); e.className=''; }; } e.innerHTML='<i>LUX</i><div><small>Telegram · LUX AUTO бот</small>'+esc(m.text.split('\n')[0])+'</div>'; e.className='on'; clearTimeout(e._t); e._t=setTimeout(function(){ e.className=''; },4200); }
  window.copy=function(t){ function ok(){ toast('Скопировано'); } function fb(){ var a=document.createElement('textarea'); a.value=t; a.style.cssText='position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try{document.execCommand('copy');ok();}catch(e){toast('Выделите текст и скопируйте');} a.remove(); } if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(t).then(ok,fb); else fb(); };
  window.qr=function(text,size){ var q=qrcode(0,'M'); q.addData(text); q.make(); var n=q.getModuleCount(),d=''; for(var y=0;y<n;y++)for(var x=0;x<n;x++) if(q.isDark(y,x)) d+='M'+x+' '+y+'h1v1h-1z'; return '<svg class="qr" viewBox="-2 -2 '+(n+4)+' '+(n+4)+'" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" role="img" aria-label="QR-код"><rect x="-2" y="-2" width="'+(n+4)+'" height="'+(n+4)+'" fill="#fff"/><path d="'+d+'" fill="#111"/></svg>'; };
  var I={
    wa:'<path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3Z"/><path d="M8.6 8.2c.2 3.6 3.4 6.8 7 7.2l1-1.7-2.1-1.2-1 .9a6 6 0 0 1-2.9-2.9l.9-1-1.1-2.1-1.8.8Z"/>',
    heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>', menu:'<path d="M4 8h16M4 16h16"/>', right:'<path d="M5 12h14M13 6l6 6-6 6"/>', left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', cam:'<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>', pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
    phone:'<path d="M6 4h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2Z"/>', share:'<path d="M12 15V4M8 7.5L12 4l4 3.5M5 12v7h14v-7"/>', qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM18 18h2v2h-2z"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    filter:'<path d="M4 6h16M7 12h10M10 18h4"/>', hand:'<path d="M7 12l3-3 3 2 4-4M4 20h16"/>', tg:'<path d="M21 4L3 11l6 2 2 6 3-4 4 3z"/><path d="M9 13l8-6"/>', users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5M16 5.2a3 3 0 0 1 0 5.6M17.5 14c1.8.5 3 2 3.3 4.5"/>'
  };
  window.ico=function(n){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>'; };
  /* окно снизу */
  /* окно снизу. Формы (cls 'form') не закрываются от касания фона, а при закрытии с введённым спрашивают.
     Каждое окно – шаг в истории: системная «Назад» закрывает окно, а не уводит со страницы. */
  var last, popSkip=0, sid=0;
  function isForm(w){ return /\bform\b/.test(w.className); }
  function dirty(w){ return $$('input:not([type=range]):not([type=checkbox]),textarea',w).some(function(i){ return i.type==='file'?!!(i.files&&i.files.length):i.value!==i.defaultValue; }); }
  function ask(w){ return !w||!isForm(w)||!dirty(w)||confirm('Закрыть? Введённое пропадёт'); }
  function drop(){ $$('.sheet').forEach(function(w){ var f=w._onclose; w._onclose=null; if(f) f(); w.parentNode.removeChild(w); }); }
  function shut(){ var w=document.querySelector('.sheet.on')||document.querySelector('.sheet'); if(!ask(w)) return; closeSheet(); }
  window.shutSheet=shut;
  window.sheet=function(html,cls){
    var had=!!document.querySelector('.sheet'); drop(); if(!had) last=document.activeElement;
    var id='sh'+(++sid), w=document.createElement('div'); w.className='sheet '+(cls||'');
    w.innerHTML='<div class="sh-bg"></div><div class="sh" role="dialog" aria-modal="true"><button class="sh-x" aria-label="Закрыть">'+ico('x')+'</button><div class="sh-in">'+html+'</div></div>';
    document.body.appendChild(w); document.documentElement.classList.add('lock');
    var h3=w.querySelector('.sh-in h3'); if(h3){ h3.id=id; w.querySelector('.sh').setAttribute('aria-labelledby',id); }
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ w.classList.add('on'); }); });
    if(!(history.state&&history.state.sh)) history.pushState({sh:1,prev:history.state},'');
    w.querySelector('.sh-bg').onclick=function(){ if(!isForm(w)) shut(); };
    w.querySelector('.sh-x').onclick=shut; w.querySelector('.sh-x').focus({preventScroll:true});
    return w.querySelector('.sh-in');
  };
  /* how: нет – закрыть и шаг истории назад; 'pop' – закрыли кнопкой «Назад»; 'nav' – сразу уходим по ссылке */
  window.closeSheet=function(now,how){
    var ws=$$('.sheet'); if(!ws.length) return;
    ws.forEach(function(w){ var f=w._onclose; w._onclose=null; if(f) f(); w.classList.remove('on'); if(now) w.parentNode.removeChild(w); else setTimeout(function(){ if(w.parentNode) w.parentNode.removeChild(w); },260); });
    if(!document.querySelector('.carpage.on')) document.documentElement.classList.remove('lock');
    if(!now&&last&&last.focus&&document.contains(last)) last.focus({preventScroll:true});
    if(history.state&&history.state.sh){ if(how==='nav') history.replaceState(history.state.prev||null,''); else if(how!=='pop'){ popSkip=1; history.back(); } }
  };
  window.addEventListener('popstate',function(e){
    if(popSkip){ popSkip=0; e.stopImmediatePropagation(); return; }
    var w=document.querySelector('.sheet'); if(!w) return;
    e.stopImmediatePropagation();
    if(!ask(w)){ history.pushState({sh:1,prev:history.state},''); return; }
    closeSheet(0,'pop');
  });
  document.addEventListener('keydown',function(e){
    var w=document.querySelector('.sheet.on'); if(!w) return;
    if(e.key==='Escape'){ e.preventDefault(); return shut(); }
    if(e.key!=='Tab') return;
    var f=$$('button,a[href],input,select,textarea,[tabindex="0"]',w).filter(function(x){ return !x.disabled&&x.offsetParent!==null; }); if(!f.length) return;
    var a=f[0], z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); }
  });
  /* ошибка у поля: подсветка, текст под полем, фокус */
  window.ferr=function(i,t){ var p=i.closest('.fld')||i.parentNode, e=p.querySelector('.er'); if(!e){ e=document.createElement('small'); e.className='er'; e.setAttribute('role','alert'); p.appendChild(e); } e.textContent=t; i.setAttribute('aria-invalid','true'); i.scrollIntoView({block:'center'}); try{ i.focus({preventScroll:true}); }catch(x){} if(!i._ferr){ i._ferr=1; i.addEventListener('input',function(){ i.removeAttribute('aria-invalid'); var q=p.querySelector('.er'); if(q) q.parentNode.removeChild(q); }); i.addEventListener('change',function(){ i.removeAttribute('aria-invalid'); var q=p.querySelector('.er'); if(q) q.parentNode.removeChild(q); }); } return false; };
  /* «Отменить» 5 секунд, потом действие уходит */
  var und=null;
  window.undo=function(t,go,back){
    if(und){ clearTimeout(und.t); var g=und.go; und=null; g(); }
    var e=$('#undo'); if(!e){ e=document.createElement('div'); e.id='undo'; e.setAttribute('role','status'); document.body.appendChild(e); }
    e.innerHTML='<span>'+esc(t)+'</span><button type="button">Отменить</button>'; e.className='on';
    und={go:go,t:setTimeout(function(){ und=null; e.className=''; go(); },5000)};
    e.querySelector('button').onclick=function(){ if(!und) return; clearTimeout(und.t); und=null; e.className=''; if(back) back(); toast('Отменили, ничего не ушло'); };
  };
  /* переключатель ролей */
  window.roles=function(cur){ var b=document.createElement('nav'); b.className='roles'; b.setAttribute('aria-label','Чей экран смотрим'); b.innerHTML=[['index.html','Покупатель','buy'],['manager.html','Менеджер','man'],['ali.html','Али','ali'],['partner.html','Партнёр','par']].map(function(r){ return '<a href="'+r[0]+'"'+(r[2]===cur?' class="on" aria-current="page"':'')+'>'+r[1]+'</a>'; }).join(''); document.body.appendChild(b); };
  /* при прокрутке вниз шапка и переключатель уходят, вверх – возвращаются */
  (function(){ var py=0,ac=0; window.addEventListener('scroll',function(){ var y=scrollY, d=y-py, t=$('.top'), r=$('.roles'); py=y; if(y<90){ ac=0; if(t) t.classList.remove('hide'); if(r) r.classList.remove('hide'); return; } ac=(d>0)===(ac>0)?ac+d:d; if(ac>160){ if(t) t.classList.add('hide'); if(r) r.classList.add('hide'); } if(ac<-24){ if(t) t.classList.remove('hide'); if(r) r.classList.remove('hide'); } },{passive:true}); })();
  /* окно чата с ботом: одно на все кабинеты */
  /* решено ли уже то, о чём кнопка: на сайте или в чате. Возвращает выбранное действие или true */
  function settled(a){ var p=a.split(':'); if(p[0]==='d') return S.done[p[1]]?'d:'+p[1]+':'+S.done[p[1]]:0; if(p[0]==='p'){ var c=api.car(p[1]); return c&&!c.ask?(S.done['p-'+p[1]]?'p:'+p[1]+':'+S.done['p-'+p[1]]:true):0; } return 0; }
  window.botView=function(to,onAct){
    var ms=api.tgFor(to);
    var h='<div class="tgph"><div class="tgh"><i>LUX</i><div><b>LUX AUTO бот</b><small>'+esc(ROLE[to]||'партнёр')+' · личные сообщения</small></div></div><div class="tgl">'+(ms.length?ms.slice().reverse().map(function(m){
      var t=new Date(m.at), hh=('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2), dn=S.done['tg-'+m.id]; if(!dn) m.btn.some(function(b){ var v=settled(b[1]); if(v){ dn=v; return true; } });
      return '<div class="tgm'+(Date.now()-m.at<120000?' fresh':'')+'">'+esc(m.text)+'<small>'+hh+'</small></div>'+(m.btn.length?'<div class="ib2">'+m.btn.map(function(b){ return b[1].indexOf('http')===0||b[1].indexOf('.html')>0?'<a href="'+esc(b[1])+'">'+esc(b[0])+'</a>':'<button class="'+(dn?'done':'')+'" data-tga="'+esc(b[1])+'" data-tgm="'+m.id+'"'+(dn?' aria-disabled="true"':'')+'>'+esc(dn&&dn===b[1]?'✓ '+b[0]:b[0])+'</button>'; }).join('')+'</div>':'');
    }).join(''):'<p class="tgempty">Пока сообщений нет.</p>')+'</div></div>';
    return h;
  };
  document.addEventListener('click',function(e){ var b=e.target.closest('[data-tga]'); if(!b) return; var m=b.dataset.tgm; if(S.done['tg-'+m]||settled(b.dataset.tga)) return toast('Уже решено, ответ ушёл менеджеру'); if(window.onTgAct&&window.onTgAct(b.dataset.tga)!==false){ S.done['tg-'+m]=b.dataset.tga; save(); } else toast('Уже решено, ответ ушёл менеджеру'); });
})();
