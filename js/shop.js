(function(){
  var L=LUX.lots, F={chip:'all',q:'',sort:'new',n:12}, open=null, TITLE=document.title;
  $('#favb').innerHTML=ico('heart')+'<em></em>'; $('#wab').innerHTML=ico('wa')+'<span>Написать</span>'; $('#menub').innerHTML=ico('menu'); $('#pv').innerHTML=ico('left'); $('#nx').innerHTML=ico('right');
  function price(c){ return '<span class="pr"><b>'+rub(c.price)+'</b>'+(c.save?'<s>'+rub(c.market)+'</s>':'')+'</span>'; }
  function spec(c){ return c.year+', '+num(c.km)+' км'; }

  /* ── WhatsApp: сначала показываем, что откроется ── */
  function wa(lot,text){
    var l=L[lot];
    return sheet('<h3>Сообщение на площадку</h3><p>'+l.name+', '+l.telv+'. Текст уже набран, остаётся отправить.</p><div class="msg">'+esc(text)+'</div><a class="btn ink wide" target="_blank" rel="noopener" href="https://wa.me/'+l.tel+'?text='+encodeURIComponent(text)+'">'+ico('wa')+'Открыть WhatsApp</a>');
  }
  $('#wab').onclick=function(){
    var h=sheet('<h3>Какая площадка ближе?</h3><div class="todo">'+Object.keys(L).map(function(k){ return '<button data-l="'+k+'"><span><b style="font-weight:500">'+L[k].name+'</b><br><span style="color:var(--inkm);font-size:14.5px">'+L[k].addr+'</span></span>'+ico('right')+'</button>'; }).join('')+'</div>');
    $$('[data-l]',h).forEach(function(b){ b.onclick=function(){ wa(b.dataset.l,'Ассаламу алейкум! Пишу с сайта LUX AUTO.'); }; });
  };
  $('#menub').onclick=function(){
    var h=sheet('<h3>LUX AUTO</h3><div class="todo">'+[['#cars','Машины в наличии'],['#sell','Продать свою машину'],['#order','Машина под заказ'],['#partners','Партнёрам: мойка, шиномонтаж, СТО'],['#lots','Площадки и телефоны']].map(function(a){ return '<button data-h="'+a[0]+'"><span>'+a[1]+'</span>'+ico('right')+'</button>'; }).join('')+'</div>');
    $$('[data-h]',h).forEach(function(b){ b.onclick=function(){ closeSheet(); setTimeout(function(){ $(b.dataset.h).scrollIntoView(); },60); }; });
  };

  /* ── свайп на главной ── */
  var reel=$('#reel');
  function hero(){
    var a=DB.live().filter(function(c){ return c.hot||c.isNew; }).slice(0,10);
    reel.innerHTML=a.map(function(c,i){
      return '<a class="slide" href="#car='+c.id+'"><span class="ph"><img src="'+img(c,1)+'" alt="'+esc(c.name)+', площадка '+L[c.lot].name+'" width="1200" height="800" '+(i>1?'loading="lazy"':'fetchpriority="high"')+'></span><span class="lotag">'+L[c.lot].name+'</span>'+(c.save?'<span class="off">−'+rub(c.save)+' к рынку'+c.star+'</span>':'')+'<span class="in"><span class="nm">'+esc(c.name)+'</span>'+price(c)+'<span class="sp">'+spec(c)+', '+esc(c.eng)+'</span></span></a>';
    }).join(''); prog();
  }
  function prog(){ var m=reel.scrollWidth-reel.clientWidth, v=m>0?reel.scrollLeft/m:0, n=reel.children.length||1, b=$('.prog i'); b.style.width=100/n+'%'; b.style.transform='translateX('+v*(n-1)*100+'%)'; }
  reel.addEventListener('scroll',prog,{passive:true});
  function step(d){ var s=reel.children[0]; if(s) reel.scrollBy({left:d*(s.offsetWidth+14),behavior:'smooth'}); }
  $('#pv').onclick=function(){ step(-1); }; $('#nx').onclick=function(){ step(1); };
  function facts(){
    var n=DB.live().length;
    $('#facts').innerHTML=[[n,plural(n,'машина','машины','машин')+' в наличии'],['13 лет','Али занимается машинами'],['2%','комиссия, если продаём вашу'],['3','площадки в Дагестане']].map(function(f){ return '<div><b>'+f[0]+'</b><span>'+f[1]+'</span></div>'; }).join('');
  }

  /* ── каталог ── */
  var C=[['all','Все'],['save','Ниже рынка'],['kiz','Кизилюрт'],['mhk','Махачкала'],['has','Хасавюрт'],['b2','До 2 млн'],['b5','2–5 млн'],['b9','От 5 млн'],['china','Китайские'],['suv','Внедорожники'],['rf','Учёт РФ']];
  $('#chips').innerHTML=C.map(function(c){ return '<button class="chip'+(c[0]==='all'?' on':'')+'" data-c="'+c[0]+'">'+c[1]+'</button>'; }).join('');
  $('#chips').onclick=function(e){ var b=e.target.closest('.chip'); if(!b) return; F.chip=b.dataset.c; F.n=12; $$('.chip').forEach(function(x){ x.classList.toggle('on',x===b); }); grid(); };
  $('#q').oninput=function(){ F.q=this.value.trim(); F.n=12; grid(); };
  $('#sort').onchange=function(){ F.sort=this.value; grid(); };
  var SYN=[['ленд крузер','land cruiser'],['ли авто','li auto'],['икс 7','x7'],['камри','camry'],['гелендваген','g 400'],['гелик','g 400'],['мерседес','mercedes'],['мерс','mercedes'],['бмв','bmw'],['тойота','toyota'],['лексус','lexus'],['чанган','changan'],['джили','geely'],['атлас','atlas'],['порше','porsche'],['порш','porsche'],['макан','macan'],['кайен','cayenne'],['каен','cayenne'],['киа','kia'],['оптима','optima'],['хендай','hyundai'],['хундай','hyundai'],['элантра','elantra'],['нива','niva'],['лада','lada'],['крузак','land cruiser'],['рендж','range'],['ровер','rover'],['сяоми','xiaomi'],['ксиоми','xiaomi'],['лисян','li auto'],['х7','x7'],['спортейдж','sportage']];
  function match(c){
    var h=F.chip;
    if(h==='save'&&!c.save) return 0; if(L[h]&&c.lot!==h) return 0; if(h==='b2'&&c.price>2e6) return 0; if(h==='b5'&&(c.price<2e6||c.price>5e6)) return 0; if(h==='b9'&&c.price<5e6) return 0;
    if(h==='china'&&!c.china) return 0; if(h==='suv'&&c.body!=='Внедорожник') return 0; if(h==='rf'&&c.acc!=='rf') return 0; if(h==='fav'&&DB.s.fav.indexOf(c.id)<0) return 0;
    var q=F.q.toLowerCase(); if(!q) return 1;
    var m=q.match(/до\s*([\d.,]+)\s*(млн|м|тыс|т)?/);
    if(m){ var v=parseFloat(m[1].replace(',','.'))*(/т/.test(m[2]||'')?1e3:1e6); if(c.price>v) return 0; q=q.replace(m[0],'').trim(); }
    SYN.forEach(function(s){ if(q.indexOf(s[0])>-1) q=q.replace(s[0],s[1]); });
    var hay=(c.name+' '+c.year+' '+c.body+' '+L[c.lot].name).toLowerCase();
    return !q || q.split(/\s+/).every(function(w){ return hay.indexOf(w)>-1; });
  }
  function grid(){
    var a=DB.live().filter(match);
    a.sort(function(x,y){ return F.sort==='up'?x.price-y.price:F.sort==='down'?y.price-x.price:F.sort==='save'?y.save/(y.market||1)-x.save/(x.market||1):x.days-y.days; });
    $('#cnt').textContent=a.length+' '+plural(a.length,'машина','машины','машин');
    $('#grid').innerHTML=a.slice(0,F.n).map(function(c){
      var f=DB.s.fav.indexOf(c.id)>-1;
      return '<article class="card'+(c.hold?' hold':'')+'"><a class="go" href="#car='+c.id+'"><span class="ph"><img loading="lazy" src="'+img(c)+'" alt="'+esc(c.name)+'" width="600" height="400">'+(c.save?'<span class="off">−'+rub(c.save)+'</span>':'')+'</span><span class="bd"><span class="price">'+rub(c.price)+'</span><span class="mk">'+(c.save?'<s>'+rub(c.market)+'</s> рынок'+c.star:c.acc==='kg'?'учёт РФ отдельно':c.market&&c.price<=c.market*1.03?'по рынку':'')+'</span><span class="nm">'+esc(c.name)+'</span><span class="sp">'+spec(c)+'</span><span class="ct">'+ico('pin')+L[c.lot].name+'</span></span></a><button class="lk'+(f?' on':'')+'" data-f="'+c.id+'" aria-pressed="'+f+'" aria-label="В избранное: '+esc(c.name)+'">'+ico('heart')+'</button></article>';
    }).join('') || '<div class="empty"><h3>Такой сейчас нет</h3><p style="color:var(--inkm)">Оставьте запрос. Менеджер любой из трёх площадок выставит похожую, и вам придёт сообщение.</p><button class="btn ink" id="waitb">Ждать такую машину</button></div>';
    var w=$('#waitb'); if(w) w.onclick=function(){ waitForm(F.q); };
    var left=a.length-F.n;
    $('#more').innerHTML=left>0?'<button class="btn ol wide">Показать ещё '+Math.min(12,left)+'</button>':'';
    var m=$('#more button'); if(m) m.onclick=function(){ F.n+=12; grid(); };
    $('#favb em').textContent=DB.s.fav.length||'';
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-f]'); if(!b) return; e.preventDefault();
    var on=DB.fav(b.dataset.f); toast(on?'Сохранили. Снизится цена, и мы напишем':'Убрали из избранного'); if(b.closest('#cp')) b.classList.toggle('on',on);
  });
  $('#favb').onclick=function(){ if(!DB.s.fav.length) return toast('Нажмите сердечко на машине, и она появится здесь'); F.chip='fav'; $$('.chip').forEach(function(x){ x.classList.remove('on'); }); grid(); $('#cars').scrollIntoView(); };
  function waitForm(q){
    var h=sheet('<h3>Какую машину ждёте?</h3><label class="fld"><span>Марка, год, до какой суммы</span><input id="wq" value="'+esc(q||'')+'" placeholder="Камри от 2019, до 2,8 млн"></label><label class="fld"><span>WhatsApp</span><input inputmode="tel" placeholder="+7"></label><button class="btn red wide" id="wo">Сообщите, когда появится</button>');
    $('#wo',h).onclick=function(){ var v=$('#wq',h).value.trim(); if(!v) return toast('Напишите, какую машину ждёте'); DB.lead({lot:'mhk',who:'Ждёт машину',via:'Сайт',t:'Ищет: '+v,ai:'Записал вас. Как только похожая приедет на любую из трёх площадок, сразу пришлю фото и цену.'}); closeSheet(); toast('Записали. В демо запрос ушёл менеджеру и Али'); };
  }

  /* ── карточка машины ── */
  var PARTS={fb:['Передний бампер',40,4,70,17,7],hd:['Капот',42,25,66,50,9],rf:['Крыша',46,100,58,62,9],tr:['Крышка багажника',43,188,64,38,9],rb:['Задний бампер',40,230,70,17,7],lf:['Левое переднее крыло',12,27,22,48,7],ld:['Левая передняя дверь',12,79,22,44,5],lr:['Левая задняя дверь',12,127,22,44,5],lw:['Левое заднее крыло',12,175,22,50,7],pf:['Правое переднее крыло',116,27,22,48,7],pd:['Правая передняя дверь',116,79,22,44,5],pr:['Правая задняя дверь',116,127,22,44,5],pw:['Правое заднее крыло',116,175,22,50,7]};
  window.PARTS=PARTS;
  window.bodySvg=function(P){ return '<svg viewBox="0 0 150 252" role="img" aria-label="Схема кузова">'+Object.keys(PARTS).map(function(k){ var p=PARTS[k]; return '<rect class="'+(P.indexOf(k)>-1?'pt':'')+'" data-p="'+k+'" x="'+p[1]+'" y="'+p[2]+'" width="'+p[3]+'" height="'+p[4]+'" rx="'+p[5]+'"/>'; }).join('')+'<path d="M48 79h54l-4 17H52zM52 166h46l5 18H47z" style="fill:#c9cdd3;stroke:none;pointer-events:none"/></svg>'; };
  var PK=Object.keys(PARTS), MIN=['Скол на лобовом стекле, 3 мм, справа внизу','Летняя резина, остаток 40%','Потёртость на водительском сиденье','Царапина на заднем бампере, 4 см','Скоро менять передние колодки','Второй ключ без чипа'];
  function seed(id){ var s=0; for(var i=0;i<id.length;i++) s=s*31+id.charCodeAt(i)|0; return Math.abs(s); }
  function painted(c){ if(c.paint) return c.paint; if(c.km<10000) return []; var s=seed(c.id); return [PK[s%PK.length],PK[(s>>4)%PK.length]].filter(function(v,i,a){ return a.indexOf(v)===i; }).slice(0,c.km>90000?2:1); }
  function minus(c){ if(c.minus&&c.minus.length) return c.minus; if(c.km<10000) return ['Машина почти новая, минусов менеджер не нашёл']; var s=seed(c.id); return [MIN[s%6],MIN[(s+2)%6]]; }
  function carPage(id){
    var c=DB.car(id), cp=$('#cp');
    if(!c||c.sold){ if(c) toast('Эту машину уже продали'); history.replaceState(null,'','#cars'); return; }
    open=id;
    var l=L[c.lot], P=painted(c), g=[img(c,1)].concat((c.more||[]).map(function(m){ return 'img/cars/'+m+'.webp'; }));
    var lo=Math.min(c.price,c.market||c.price)*.9, hi=Math.max(c.price,c.market||c.price)*1.12, at=function(v){ return Math.max(4,Math.min(96,(v-lo)/(hi-lo)*100)); };
    cp.innerHTML='<div class="cp-top"><button id="cpb">'+ico('left')+'Назад</button><span class="sp"></span><button class="lk'+(DB.s.fav.indexOf(id)>-1?' on':'')+'" data-f="'+id+'" aria-label="В избранное">'+ico('heart')+'</button><button id="cps" aria-label="Отправить другу">'+ico('share')+'</button></div><div class="cp"><div class="gal'+(g.length>1?' many':'')+'">'+g.map(function(s){ return '<img src="'+s+'" alt="'+esc(c.name)+'" width="1200" height="800">'; }).join('')+'</div>'+
      '<div class="stack side"><section class="bl"><h2>'+esc(c.name)+'</h2>'+price(c)+(c.market&&c.acc!=='kg'?'<div class="rng"><div class="ln"></div><em style="left:'+Math.min(80,Math.max(20,at(c.market)))+'%">рынок '+mln(c.market)+'</em><div class="md" style="left:'+at(c.market)+'%"></div><div class="me" style="left:'+at(c.price)+'%"></div></div><div class="rngx"><span>дешевле</span><span>дороже</span></div>'+(c.save?'<p>Ниже средней на <b style="color:var(--ink);font-weight:500">'+rub(c.save)+'</b>. '+(c.mn?'Средняя по '+c.mn+' '+plural(c.mn,'объявлению','объявлениям','объявлениям')+' на 17.12.2026, похожий год и мотор.':'Рыночная цена здесь для примера. В рабочей версии система сама считает её по объявлениям каждую ночь.')+'</p>':'<p>'+(c.price<=c.market*1.03?'Цена на уровне рынка.':'Чуть выше средней по объявлениям.')+'</p>'):c.acc==='kg'?'<p>С рынком не сравниваем: постановка на учёт в России оплачивается отдельно, и сравнение было бы нечестным.</p>':'')+'<div class="kv"><div><span>Год</span><b>'+c.year+'</b></div><div><span>Пробег</span><b>'+num(c.km)+' км</b></div><div><span>Мотор</span><b>'+esc(c.eng)+'</b></div><div><span>Площадка</span><b>'+l.name+'</b></div></div><div class="cp-act"><button class="btn ol" id="cpt">Записаться</button><button class="btn red" id="cpw">'+ico('wa')+'Написать</button></div></section>'+
      '<section class="bl"><h3>'+LUX.acc[c.acc][0]+'</h3><p>'+LUX.acc[c.acc][1]+'</p></section>'+'</div>'+
      '<div class="stack det"><section class="bl"><h3>Сначала минусы</h3><ul class="minus">'+minus(c).map(function(m){ return '<li>'+esc(m)+'</li>'; }).join('')+'</ul><p class="ex">'+(c.isNew?'Внёс менеджер при осмотре.':'Пример заполнения. Настоящие минусы менеджер вносит при осмотре, без них машину не выставить.')+'</p></section>'+
      '<section class="bl"><h3>Где крашено</h3><div class="bodymap">'+bodySvg(P)+'<div><p id="bmt">'+(P.length?'Нажмите на деталь':'Крашеных деталей нет')+'</p><div class="lgd"><span><i></i>заводская</span><span><i class="p"></i>крашена</span></div></div></div><p class="ex">'+(c.isNew?'Отметил менеджер при осмотре.':'Пример заполнения. Менеджер отмечает детали пальцем на такой же схеме.')+'</p></section>'+
      '<section class="bl"><h3>Обмен с доплатой</h3><label class="fld"><span>Ваша машина стоит <b id="exv" style="color:var(--ink);font-weight:500"></b></span><input type="range" id="ex" min="200000" max="'+Math.max(3e6,Math.round(c.price*1.2/1e5)*1e5)+'" step="50000" value="'+Math.round(c.price*.5/5e4)*5e4+'" aria-label="Стоимость вашей машины"></label><p id="exr" style="color:var(--ink);font-size:17px"></p><button class="btn ol wide sm" id="exb">Предложить обмен</button></section>'+
      '<section class="bl"><h3>'+l.name+'</h3><p>'+l.addr+'</p><div class="acts"><a class="btn ol sm" href="tel:+'+l.tel+'">'+ico('phone')+l.telv+'</a><a class="btn ol sm" target="_blank" rel="noopener" href="'+l.map+'">'+ico('pin')+'Маршрут</a></div></section></div></div>';
    cp.hidden=false; cp.scrollTop=0; document.documentElement.classList.add('lock');
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ cp.classList.add('on'); }); });
    document.title=c.name+' '+c.year+' – LUX AUTO';
    $('#cpb').onclick=function(){ if(history.state&&history.state.in) history.back(); else { history.replaceState(null,'','#cars'); route(); } };
    $('#cps').onclick=function(){ var u=location.href.split('#')[0]+'#car='+id; if(navigator.share) navigator.share({title:c.name,text:c.name+', '+rub(c.price),url:u}).catch(function(){}); else copy(u); };
    $('#cpw').onclick=function(){ wa(c.lot,'Ассаламу алейкум! '+c.name+' '+c.year+' за '+rub(c.price)+' ещё в продаже?'); };
    $$('.bodymap [data-p]',cp).forEach(function(r){ r.addEventListener('click',function(){ $$('.bodymap .sel',cp).forEach(function(x){ x.classList.remove('sel'); }); r.classList.add('sel'); $('#bmt').textContent=PARTS[r.dataset.p][0]+': '+(P.indexOf(r.dataset.p)>-1?'крашена, 210 мкм':'заводская краска, 110 мкм'); }); });
    var ex=$('#ex');
    function ed(){ var v=+ex.value, d=c.price-v; ex.style.setProperty('--v',(v-ex.min)/(ex.max-ex.min)*100+'%'); $('#exv').textContent=rub(v); $('#exr').innerHTML=d>0?'Ваша доплата: <b style="font-weight:600" class="nb">'+rub(d)+'</b>':d<0?'Доплатим вам: <b style="font-weight:600" class="nb">'+rub(-d)+'</b>':'Ключ в ключ'; }
    ex.oninput=ed; ed();
    $('#exb').onclick=function(){ wa(c.lot,'Ассаламу алейкум! Интересен обмен на '+c.name+'. Моя машина примерно за '+rub(+ex.value)+', пришлю фото.'); };
    $('#cpt').onclick=function(){ book(c); };
  }
  function book(c){
    var d='Сегодня',t='';
    var h=sheet('<h3>Приехать и посмотреть</h3><p>'+esc(c.name)+'. '+L[c.lot].name+', '+L[c.lot].addr+'</p><div class="seg" style="background:#e9ebee">'+['Сегодня','Завтра','Через день'].map(function(x,i){ return '<button class="'+(i?'':'on')+'" data-d="'+x+'">'+x+'</button>'; }).join('')+'</div><div class="times">'+['10:00','12:00','14:00','16:00','18:00','20:00'].map(function(x){ return '<button data-t="'+x+'">'+x+'</button>'; }).join('')+'</div><label class="fld"><span>Ваш телефон</span><input inputmode="tel" placeholder="+7"></label><button class="btn red wide" id="bo">Записаться</button>');
    $$('[data-d]',h).forEach(function(b){ b.onclick=function(){ d=b.dataset.d; $$('[data-d]',h).forEach(function(x){ x.classList.toggle('on',x===b); }); }; });
    $$('[data-t]',h).forEach(function(b){ b.onclick=function(){ t=b.dataset.t; $$('[data-t]',h).forEach(function(x){ x.classList.toggle('on',x===b); }); }; });
    $('#bo',h).onclick=function(){
      if(!t) return toast('Выберите время');
      DB.lead({lot:c.lot,who:'Покупатель с сайта',via:'Сайт',car:c.id,t:'Записался на осмотр: '+d.toLowerCase()+', '+t,ai:''});
      DB.patch(c.id,{shows:(c.shows||0)+1,leads:(c.leads||0)+1}); DB.ev(c.lot,'show','Запись на осмотр: '+c.name+', '+d.toLowerCase()+' в '+t);
      sheet('<h3>Ждём вас</h3><p>'+d+' в '+t+', '+L[c.lot].name+', '+L[c.lot].addr+'. Запись уже видят менеджер площадки и Али.</p><a class="btn ink wide" href="manager.html?lot='+c.lot+'#leads">Посмотреть глазами менеджера</a>');
    };
  }
  function closeCar(){ var cp=$('#cp'); if(!open) return; open=null; cp.classList.remove('on'); document.documentElement.classList.remove('lock'); setTimeout(function(){ if(!open){ cp.hidden=true; cp.innerHTML=''; } },260); document.title=TITLE; }
  function route(){ closeSheet(1); var m=location.hash.match(/^#car=(.+)/); if(m) carPage(decodeURIComponent(m[1])); else { closeCar(); if(/^#m=/.test(location.hash)) sellForm(decodeURIComponent(location.hash.slice(3))); } }
  document.addEventListener('click',function(e){ var a=e.target.closest('a[href^="#car="]'); if(!a||e.metaKey||e.ctrlKey||e.target.closest('[data-f]')) return; e.preventDefault(); history.pushState({in:1},'',a.getAttribute('href')); route(); });
  window.addEventListener('popstate',route);

  /* ── продать ── */
  var M={v:2000000,k:'com'};
  function calc(){
    var com=M.k==='com';
    $('#calc').innerHTML='<div class="seg"><button class="'+(com?'on':'')+'" data-k="com">Комиссия 2%</button><button class="'+(com?'':'on')+'" data-k="buy">Выкуп сразу</button></div><div class="hand"><small>'+(com?'Получите на руки':'Сколько хотите за машину')+'</small><b id="hv"></b></div><input type="range" id="mr" min="300000" max="12000000" step="50000" value="'+M.v+'" aria-label="Цена машины"><div class="lines" id="ml"></div>';
    function d(){
      var f=Math.round(M.v*.02); $('#hv').textContent=rub(com?M.v-f:M.v); $('#mr').style.setProperty('--v',(M.v-3e5)/(12e6-3e5)*100+'%');
      $('#ml').innerHTML=(com?[['Продаём за',rub(M.v)],['Комиссия 2%',rub(f)],['Когда деньги','в день продажи'],['Где стоит','на площадке LUX AUTO']]:[['Когда деньги','в день сделки'],['Цена','ниже рынка: простой и риск берём на себя'],['Что нужно','фото, пробег, документы']]).map(function(x){ return '<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'; }).join('');
    }
    $('#mr').oninput=function(){ M.v=+this.value; d(); };
    $$('[data-k]',$('#calc')).forEach(function(b){ b.onclick=function(){ M.k=b.dataset.k; calc(); }; }); d();
  }
  function sellForm(code){
    var h=sheet('<h3>'+(code?'Продать машину':'Отправить машину на оценку')+'</h3>'+(code?'<p>Вас направил партнёр, код '+esc(code)+'. Если LUX AUTO купит машину, он получит вознаграждение. Ваша цена от этого не меняется.</p>':'<p>Ответ приходит в WhatsApp.</p>')+'<div class="phs">'+['Спереди','Сбоку','Сзади','Салон'].map(function(x){ return '<label><input type="file" accept="image/*" aria-label="Фото: '+x+'"><span>'+ico('cam')+x+'</span></label>'; }).join('')+'</div><label class="fld"><span>Машина</span><input id="sn" placeholder="Toyota Camry, 2020"></label><div class="two"><label class="fld"><span>Пробег, км</span><input inputmode="numeric" placeholder="90 000"></label><label class="fld"><span>Цена, ₽</span><input id="sp" inputmode="numeric" placeholder="2 300 000"></label></div><label class="fld"><span>WhatsApp</span><input inputmode="tel" placeholder="+7"></label><button class="btn red wide" id="so">Отправить</button>');
    $$('input[type=file]',h).forEach(function(i){ i.onchange=function(){ if(i.files[0]){ var b=i.closest('label'); b.style.backgroundImage='url('+URL.createObjectURL(i.files[0])+')'; b.classList.add('ok'); $('span',b).textContent=''; } }; });
    $('#so',h).onclick=function(){
      var n=$('#sn',h).value.trim(); if(!n) return toast('Напишите марку и год');
      var p=+$('#sp',h).value.replace(/\D/g,'');
      DB.lead({lot:'kiz',who:code?'Продавец от партнёра '+code:'Продавец с сайта',via:'Сайт',t:'Продаёт: '+n+(p?', просит '+rub(p):''),sell:n,want:p,code:code||'',ai:''});
      DB.ev('kiz','add','Новая машина на выкуп: '+n+(p?', просит '+rub(p):'')+(code?', от партнёра '+code:''));
      sheet('<h3>Заявка у Али</h3><p>Он видит её в телефоне и выбирает: берём, на комиссию или нет. Вы получите ответ в WhatsApp.</p><a class="btn ink wide" href="ali.html#dec">Посмотреть глазами Али</a>');
    };
  }
  $('#sellb').onclick=function(){ sellForm(); };
  $('#ownb').onclick=function(){
    var c=DB.car('lx570');
    sheet('<h3>Кабинет хозяина машины</h3><p>Такую ссылку получает каждый, кто оставил машину на комиссию.</p><img src="'+img(c,1)+'" alt="'+esc(c.name)+'" style="border-radius:16px;width:100%"><h3 style="font-size:19px;padding:0">'+esc(c.name)+', '+rub(c.price)+'</h3><div class="kv"><div><span>Стоит на площадке</span><b>'+c.days+' дней</b></div><div><span>Открыли на сайте</span><b>412 раз</b></div><div><span>Написали и позвонили</span><b>'+c.leads+'</b></div><div><span>Приехали смотреть</span><b>'+c.shows+'</b></div></div><div class="ai"><small>Подсказка</small>Две недели без показов. Похожие LX 570 просят в среднем 4 250 000 ₽. Снизить до 4 300 000 ₽?</div><button class="btn red wide" id="agr">Согласен на 4 300 000 ₽</button><p class="ex">Цифры для примера.</p>');
    $('#agr').onclick=function(){ DB.patch('lx570',{price:4300000}); DB.ev('has','price','Хозяин Lexus LX 570 сам снизил цену до 4 300 000 ₽'); closeSheet(); toast('Цена изменилась на сайте, Али видит это в ленте'); };
  };

  /* ── под заказ, партнёры, площадки, проданные ── */
  var ORD=[['Найти в России','Ищем по трём площадкам, партнёрам и объявлениям. Осматриваем до вашего приезда.','Найти машину'],['Из Кыргызстана и Казахстана','Сразу считаем полную сумму: цена, дорога, доплата пошлины, утильсбор и постановка на учёт.','Посчитать'],['Из Китая и Кореи','Новые и с небольшим пробегом. Сначала расчёт и договор, потом предоплата.','Посчитать']];
  $('#orderc').innerHTML=ORD.map(function(o,i){ return '<div class="box" style="display:grid;gap:10px;align-content:space-between"><div><h3>'+o[0]+'</h3><p style="color:var(--inkm);margin-top:8px">'+o[1]+'</p></div><button class="btn ol sm" data-o="'+i+'" style="justify-self:start;margin-top:8px">'+o[2]+'</button></div>'; }).join('');
  $('#orderc').onclick=function(e){ if(e.target.closest('[data-o]')) waitForm(''); };
  var PR=[['Наклейка с QR на вашей стене','Клиент говорит «хочу продать машину», вы показываете на наклейку. Если LUX AUTO купит, вам вознаграждение: от 5 000 ₽, зависит от цены машины.'],['Готовите наши машины','Готовите машины LUX AUTO к продаже: мойка, химчистка, полировка. В карточке стоит строка «Подготовлено» с вашим именем. Работа идёт постоянным потоком, оплата раз в неделю.'],['Подарок к купленной машине','Покупателю дают карту: первая мойка или проверка колёс у вас. Приходит человек, который только что купил машину и ищет, где её обслуживать.']];
  $('#prt').innerHTML=PR.map(function(p,i){ return '<div class="who">'+(i===0?'<div class="qrw">'+qr(location.href.split('#')[0]+'#m=BL-01',88)+'<div><b>Продать машину?</b><span>Наведите камеру. Ответ от LUX AUTO в WhatsApp</span></div></div>':'')+'<h3>'+p[0]+'</h3><p>'+p[1]+'</p></div>'; }).join('');
  $('#qrb').onclick=function(){ sellForm('BL-01'); };
  $('#prtb').onclick=function(){
    var h=sheet('<h3>Стать партнёром</h3><p>Привезём наклейку, визитки и договоримся о подарке покупателям.</p><label class="fld"><span>Чем занимаетесь</span><select id="pk"><option>Мойка</option><option>Шиномонтаж</option><option>Детейлинг</option><option>СТО</option><option>Другое</option></select></label><label class="fld"><span>Название и город</span><input id="pn" placeholder="Мойка на Ленина, Кизилюрт"></label><label class="fld"><span>WhatsApp</span><input inputmode="tel" placeholder="+7"></label><button class="btn red wide" id="po">Отправить</button>');
    $('#po',h).onclick=function(){ var n=$('#pn',h).value.trim(); if(!n) return toast('Напишите название и город'); DB.ev('mhk','add','Хочет в партнёры: '+$('#pk',h).value.toLowerCase()+', '+n); closeSheet(); toast('Заявка ушла Али'); };
  };
  function rest(){
    $('#lotc').innerHTML=Object.keys(L).map(function(k){ var l=L[k], n=DB.live().filter(function(c){ return c.lot===k; }).length; return '<div class="lot"><div class="ph"><img loading="lazy" src="img/'+l.photo+'.webp" alt="Площадка LUX AUTO, '+l.name+'" width="1000" height="800"></div><div class="bd"><h3>'+l.name+'</h3><p>'+l.addr+'<br>'+n+' '+plural(n,'машина','машины','машин')+' сейчас</p><div class="acts"><a class="btn ol sm" target="_blank" rel="noopener" href="'+l.map+'">'+ico('pin')+'Маршрут</a><a class="btn ol sm" href="tel:+'+l.tel+'">'+ico('phone')+'Позвонить</a></div></div></div>'; }).join('');
    $('#soldr').innerHTML=DB.sold().map(function(c){ return '<div class="sd"><div class="ph"><img loading="lazy" src="'+img(c)+'" alt="'+esc(c.name)+'" width="600" height="400"><span class="st">Продана</span></div><div class="bd"><b style="font-weight:500">'+esc(c.name)+'</b><br><span>'+c.year+', '+L[c.lot].name+', '+(c.days<1?'в день приезда':'за '+c.days+' '+plural(c.days,'день','дня','дней'))+'</span></div></div>'; }).join('');
  }
  $('#reset').onclick=function(){ DB.reset(); toast('Демо вернулось к началу'); };

  function all(){ hero(); facts(); grid(); rest(); }
  all(); calc(); route(); DB.on(all); roles('buy');
  var py=0,ac=0;
  window.addEventListener('scroll',function(){ var y=scrollY, d=y-py, t=$('.top'); py=y; if(y<90){ ac=0; t.classList.remove('hide'); return; } ac=(d>0)===(ac>0)?ac+d:d; if(ac>260) t.classList.add('hide'); if(ac<-24) t.classList.remove('hide'); },{passive:true});
})();
