(function(){
  var L=LUX.lots, TITLE=document.title, open=null;
  /* фильтр как у Авито: всё кнопками, цена кнопками или своими цифрами */
  var F={lot:[],p:'',pf:'',pt:'',y:'',km:'',body:[],kpp:[],fuel:[],acc:[],save:0,q:'',sort:'new',n:12};
  var PR=[['','Любая'],['0-1','до 1 млн'],['1-2','1–2 млн'],['2-3','2–3 млн'],['3-5','3–5 млн'],['5-8','5–8 млн'],['8-12','8–12 млн'],['12-','от 12 млн']];
  var YR=[['','Любой'],['2024','от 2024'],['2022','от 2022'],['2020','от 2020'],['2017','от 2017']];
  var KM=[['','Любой'],['30000','до 30 тыс.'],['70000','до 70 тыс.'],['120000','до 120 тыс.'],['200000','до 200 тыс.']];
  var BODY=['Седан','Кроссовер','Внедорожник'], KPP=['Автомат','Робот','Механика'], FUEL=['Бензин','Дизель','Гибрид','Электро'], ACC=[['rf','Учёт РФ'],['tpo','ТПО'],['gtd','ГТД'],['kg','Кыргызстан']];
  $('#favb').innerHTML=ico('heart')+'<em></em>'; $('#wab').innerHTML=ico('wa')+'<span>Написать</span>'; $('#menub').innerHTML=ico('menu'); $('#pv').innerHTML=ico('left'); $('#nx').innerHTML=ico('right');
  function price(c){ return '<span class="pr"><b>'+rub(c.price)+'</b>'+(c.save?'<s>'+rub(c.market)+'</s>':'')+'</span>'; }
  function spec(c){ return c.year+', '+num(c.km)+' км'; }

  /* WhatsApp: кнопка сразу открывает чат с набранным текстом */
  function waUrl(lot,text){ return 'https://wa.me/'+L[lot].tel+'?text='+encodeURIComponent(text); }
  function pickLot(title,text){ var h=sheet('<h3>'+title+'</h3><div class="todo">'+Object.keys(L).map(function(k){ return '<a data-l="'+k+'" target="_blank" rel="noopener" href="'+waUrl(k,text)+'"><span><b class="nm">'+L[k].name+'</b><span class="sub">'+L[k].addr+'</span></span>'+ico('wa')+'</a>'; }).join('')+'</div>'); $$('[data-l]',h).forEach(function(b){ b.addEventListener('click',function(){ setTimeout(function(){ closeSheet(); },300); }); }); }
  $('#wab').onclick=function(){ pickLot('Какая площадка ближе?','Ассаламу алейкум! Пишу с сайта LUX AUTO.'); };
  $('#menub').onclick=function(){ var h=sheet('<h3>LUX AUTO</h3><div class="todo">'+[['#cars','Машины в наличии'],['#sell','Продать свою машину'],['#lots','Площадки и телефоны'],['partners.html','Сотрудничество: мойка, шиномонтаж, СТО']].map(function(a){ return '<a href="'+a[0]+'" data-h><span>'+a[1]+'</span>'+ico('right')+'</a>'; }).join('')+'</div>'); $$('[data-h]',h).forEach(function(a){ a.addEventListener('click',function(){ closeSheet(1,'nav'); }); }); };

  /* свайп */
  var reel=$('#reel');
  function hero(){
    var a=DB.live().filter(function(c){ return c.save||c.hot||c.isNew; }).sort(function(x,y){ return y.save-x.save; }).slice(0,10), top=a[0]&&a[0].save||0;
    if(top>=3e5) $('#hk').textContent='Машины дешевле рынка до '+String(Math.floor(top/1e5)/10).replace('.',',')+' млн ₽';
    reel.innerHTML=a.map(function(c,i){ return '<a class="slide" href="#car='+c.id+'"><span class="ph"><img src="'+img(c,1)+'" alt="'+esc(c.name)+', '+L[c.lot].name+'" width="1200" height="800" '+(i>1?'loading="lazy"':'fetchpriority="high"')+'></span><span class="lotag">'+L[c.lot].name+'</span>'+(c.save?'<span class="off">−'+rub(c.save)+'</span>':'')+'<span class="in"><span class="nm">'+esc(c.name)+'</span>'+price(c)+'<span class="sp">'+spec(c)+', '+esc(c.eng)+'</span></span></a>'; }).join('');
    prog();
  }
  function prog(){ var m=reel.scrollWidth-reel.clientWidth, v=m>0?reel.scrollLeft/m:0, n=reel.children.length||1, b=$('.prog i'); b.style.width=100/n+'%'; b.style.transform='translateX('+v*(n-1)*100+'%)'; }
  reel.addEventListener('scroll',prog,{passive:true});
  function step(d){ var s=reel.children[0]; if(s) reel.scrollBy({left:d*(s.offsetWidth+12),behavior:'smooth'}); }
  $('#pv').onclick=function(){ step(-1); }; $('#nx').onclick=function(){ step(1); };
  function facts(){ var n=DB.live().length; $('#facts').innerHTML=[[n,plural(n,'машина','машины','машин')+' в наличии'],['13 лет','Али занимается машинами'],['2%','комиссия, если продаём вашу'],['3','площадки в Дагестане']].map(function(f){ return '<div><b>'+f[0]+'</b><span>'+f[1]+'</span></div>'; }).join(''); }

  /* каталог */
  var SYN=[['ленд крузер','land cruiser'],['ли авто','li auto'],['икс 7','x7'],['камри','camry'],['гелендваген','g 400'],['гелик','g 400'],['мерседес','mercedes'],['мерс','mercedes'],['бмв','bmw'],['тойота','toyota'],['лексус','lexus'],['чанган','changan'],['джили','geely'],['атлас','atlas'],['порше','porsche'],['порш','porsche'],['макан','macan'],['кайен','cayenne'],['каен','cayenne'],['киа','kia'],['оптима','optima'],['хендай','hyundai'],['хундай','hyundai'],['элантра','elantra'],['нива','niva'],['лада','lada'],['крузак','land cruiser'],['рендж','range'],['ровер','rover'],['сяоми','xiaomi'],['ксиоми','xiaomi'],['лисян','li auto'],['х7','x7'],['спортейдж','sportage']];
  function range(){ var lo=0,hi=Infinity; if(F.p){ var a=F.p.split('-'); lo=+a[0]*1e6; hi=a[1]?+a[1]*1e6:Infinity; } var f=+String(F.pf).replace(/\D/g,''), t=+String(F.pt).replace(/\D/g,''); if(f) lo=Math.max(lo,f); if(t) hi=Math.min(hi,t); return [lo,hi]; }
  function match(c){
    if(F.lot.length&&F.lot.indexOf(c.lot)<0) return 0;
    var r=range(); if(c.price<r[0]||c.price>r[1]) return 0;
    if(F.y&&c.year<+F.y) return 0; if(F.km&&c.km>+F.km) return 0;
    if(F.body.length&&F.body.indexOf(c.body)<0) return 0; if(F.kpp.length&&F.kpp.indexOf(c.kpp)<0) return 0; if(F.fuel.length&&F.fuel.indexOf(c.fuel)<0) return 0; if(F.acc.length&&F.acc.indexOf(c.acc)<0) return 0;
    if(F.save&&!c.save) return 0; if(F.fav&&DB.s.fav.indexOf(c.id)<0) return 0;
    var q=F.q.toLowerCase(); if(!q) return 1;
    var m=q.match(/до\s*([\d.,]+)\s*(млн|м|тыс|т)?/); if(m){ var v=parseFloat(m[1].replace(',','.'))*(/т/.test(m[2]||'')?1e3:1e6); if(c.price>v) return 0; q=q.replace(m[0],'').trim(); }
    SYN.forEach(function(s){ if(q.indexOf(s[0])>-1) q=q.replace(s[0],s[1]); });
    var hay=(c.name+' '+c.year+' '+c.body+' '+L[c.lot].name).toLowerCase();
    return !q || q.split(/\s+/).every(function(w){ return hay.indexOf(w)>-1; });
  }
  function count(){ return F.lot.length+(F.p||F.pf||F.pt?1:0)+(F.y?1:0)+(F.km?1:0)+F.body.length+F.kpp.length+F.fuel.length+F.acc.length+(F.save?1:0); }
  function applied(){
    var a=[];
    Object.keys(L).forEach(function(k){ a.push(['lot:'+k,L[k].name,F.lot.indexOf(k)>-1]); });
    if(F.p||F.pf||F.pt){ var r=range(); a.push(['price',F.p?PR.filter(function(x){ return x[0]===F.p; })[0][1]:(r[0]?'от '+mln(r[0]):'')+(r[1]<Infinity?' до '+mln(r[1]):''),1]); }
    if(F.y) a.push(['y','от '+F.y+' г.',1]); if(F.km) a.push(['km','пробег до '+num(+F.km/1000)+' тыс.',1]);
    F.body.concat(F.kpp,F.fuel).forEach(function(v){ a.push(['v:'+v,v,1]); }); F.acc.forEach(function(v){ a.push(['acc:'+v,ACC.filter(function(x){ return x[0]===v; })[0][1],1]); });
    if(F.save) a.push(['save','Ниже рынка',1]); if(F.fav) a.push(['fav','Избранное',1]);
    $('#chips').innerHTML=a.map(function(x){ var isLot=x[0].indexOf('lot:')===0; return '<button class="chip'+(x[2]?' on':'')+'" data-ch="'+x[0]+'"'+(isLot?' aria-pressed="'+!!x[2]+'"':' aria-label="Убрать фильтр: '+esc(x[1])+'"')+'>'+esc(x[1])+(x[2]&&!isLot?'<span class="x" aria-hidden="true">×</span>':'')+'</button>'; }).join('');
    $('#fcnt').textContent=count()||'';
  }
  $('#chips').onclick=function(e){ var b=e.target.closest('[data-ch]'); if(!b) return; var k=b.dataset.ch, v=k.split(':');
    if(v[0]==='lot'){ var i=F.lot.indexOf(v[1]); i<0?F.lot.push(v[1]):F.lot.splice(i,1); }
    else if(k==='price'){ F.p=F.pf=F.pt=''; } else if(k==='y') F.y=''; else if(k==='km') F.km=''; else if(k==='save') F.save=0; else if(k==='fav') F.fav=0;
    else if(v[0]==='acc') F.acc.splice(F.acc.indexOf(v[1]),1); else ['body','kpp','fuel'].forEach(function(g){ var i=F[g].indexOf(v[1]); if(i>-1) F[g].splice(i,1); });
    F.n=12; grid(); };
  function opts(g,list,multi){ return '<div class="fopts">'+list.map(function(o){ var val=Array.isArray(o)?o[0]:o, lab=Array.isArray(o)?o[1]:o, on=multi?F[g].indexOf(val)>-1:F[g]===val; return '<button class="fopt'+(on?' on':'')+'" data-g="'+g+'" data-v="'+esc(val)+'"'+(multi?' data-m="1"':'')+' aria-pressed="'+on+'">'+lab+'</button>'; }).join('')+'</div>'; }
  function filters(){
    var h=sheet('<h3>Фильтры</h3>'+
      '<div class="fsec"><b>Город</b>'+opts('lot',Object.keys(L).map(function(k){ return [k,L[k].name]; }),1)+'</div>'+
      '<div class="fsec"><b>Цена</b>'+opts('p',PR)+'<div class="ft"><input id="pf" inputmode="numeric" placeholder="Цена от, ₽" aria-label="Цена от, рублей" value="'+esc(F.pf)+'"><input id="pt" inputmode="numeric" placeholder="до, ₽" aria-label="Цена до, рублей" value="'+esc(F.pt)+'"></div></div>'+
      '<div class="fsec"><b>Год выпуска</b>'+opts('y',YR)+'</div>'+
      '<div class="fsec"><b>Пробег</b>'+opts('km',KM)+'</div>'+
      '<div class="fsec"><b>Кузов</b>'+opts('body',BODY,1)+'</div>'+
      '<div class="fsec"><b>Коробка</b>'+opts('kpp',KPP,1)+'</div>'+
      '<div class="fsec"><b>Двигатель</b>'+opts('fuel',FUEL,1)+'</div>'+
      '<div class="fsec"><b>Учёт</b>'+opts('acc',ACC,1)+'</div>'+
      '<div class="fsec"><label class="fsw"><span><b class="nm">Только ниже рынка</b><span class="sub">Где наша цена меньше средней по объявлениям</span></span><input type="checkbox" id="fsave"'+(F.save?' checked':'')+'></label></div>'+
      '<div class="ffoot"><button class="btn ol" id="frs">Сбросить</button><button class="btn red" id="fgo"></button></div>');
    h.parentNode.parentNode._onclose=function(){ F.n=12; grid(); };
    function upd(){ $('#fgo',h).textContent='Показать '+DB.live().filter(match).length+' '+plural(DB.live().filter(match).length,'машину','машины','машин'); }
    h.addEventListener('click',function(e){ var b=e.target.closest('.fopt'); if(!b) return; var g=b.dataset.g, v=b.dataset.v;
      if(b.dataset.m){ var i=F[g].indexOf(v); i<0?F[g].push(v):F[g].splice(i,1); b.classList.toggle('on'); b.setAttribute('aria-pressed',i<0); }
      else { F[g]=v; if(g==='p'){ F.pf=F.pt=''; $('#pf',h).value=$('#pt',h).value=''; } $$('.fopt[data-g="'+g+'"]',h).forEach(function(x){ var on=x===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); }); }
      upd(); });
    $$('#pf,#pt',h).forEach(function(i){ i.oninput=function(){ var v=i.value.replace(/\D/g,''); i.value=v?num(+v):''; F[i.id]=i.value; if(F.pf||F.pt){ F.p=''; $$('.fopt[data-g="p"]',h).forEach(function(x){ x.classList.toggle('on',x.dataset.v===''); }); } upd(); }; });
    $('#fsave',h).onchange=function(){ F.save=this.checked?1:0; upd(); };
    $('#frs',h).onclick=function(){ F.lot=[];F.p=F.pf=F.pt=F.y=F.km='';F.body=[];F.kpp=[];F.fuel=[];F.acc=[];F.save=0; filters(); };
    $('#fgo',h).onclick=function(){ closeSheet(); $('#cars').scrollIntoView(); };
    upd();
  }
  $('#fopen').onclick=filters;
  $('#q').oninput=function(){ F.q=this.value.trim(); F.n=12; grid(); };
  $('#q').onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); this.blur(); } };
  $('#sort').onchange=function(){ F.sort=this.value; grid(); };
  function grid(){
    applied();
    var a=DB.live().filter(match);
    a.sort(function(x,y){ return F.sort==='up'?x.price-y.price:F.sort==='down'?y.price-x.price:F.sort==='save'?y.save/(y.market||1)-x.save/(x.market||1):x.days-y.days; });
    $('#cnt').textContent=a.length+' '+plural(a.length,'машина','машины','машин');
    $('#grid').innerHTML=a.slice(0,F.n).map(function(c){ var f=DB.s.fav.indexOf(c.id)>-1;
      return '<article class="card'+(c.hold?' hold':'')+'"><a class="go" href="#car='+c.id+'"><span class="ph"><img loading="lazy" src="'+img(c)+'" alt="'+esc(c.name)+'" width="600" height="400">'+(c.save?'<span class="off">−'+rub(c.save)+'</span>':'')+'</span><span class="bd"><span class="price">'+rub(c.price)+'</span><span class="mk">'+(c.save?'<s>'+rub(c.market)+'</s>':c.acc==='kg'?'учёт РФ отдельно':'')+'</span><span class="nm">'+esc(c.name)+'</span><span class="sp">'+spec(c)+'</span><span class="ct">'+ico('pin')+L[c.lot].name+'</span></span></a><button class="lk'+(f?' on':'')+'" data-f="'+c.id+'" aria-pressed="'+f+'" aria-label="В избранное: '+esc(c.name)+'">'+ico('heart')+'</button></article>'; }).join('')
      || '<div class="empty"><h3>Такой сейчас нет</h3><p class="mut">Напишите, какую машину ищете. Как только похожая приедет на любую из трёх площадок, вам пришлют фото и цену.</p><button class="btn ink" id="waitb">'+ico('wa')+'Написать, какую ищу</button></div>';
    var w=$('#waitb'); if(w) w.onclick=function(){ pickLot('Куда написать?','Ассаламу алейкум! Ищу машину: '+(F.q||'')+'. Сообщите, когда появится похожая.'); };
    var left=a.length-F.n; $('#more').innerHTML=left>0?'<button class="btn ol wide">Показать ещё '+Math.min(12,left)+'</button>':'';
    var m=$('#more button'); if(m) m.onclick=function(){ F.n+=12; grid(); };
    $('#favb em').textContent=DB.s.fav.length||'';
  }
  document.addEventListener('click',function(e){ var b=e.target.closest('[data-f]'); if(!b) return; e.preventDefault(); var on=DB.fav(b.dataset.f); toast(on?'Сохранили в избранное':'Убрали из избранного'); if(b.closest('#cp')) b.classList.toggle('on',on); });
  $('#favb').onclick=function(){ if(!DB.s.fav.length) return toast('Нажмите сердечко на машине, и она появится здесь'); F.fav=1; grid(); $('#cars').scrollIntoView(); };

  /* карточка машины */
  var PARTS={fb:['Передний бампер',40,4,70,17,7],hd:['Капот',42,25,66,50,9],rf:['Крыша',46,100,58,62,9],tr:['Крышка багажника',43,188,64,38,9],rb:['Задний бампер',40,230,70,17,7],lf:['Левое переднее крыло',12,27,22,48,7],ld:['Левая передняя дверь',12,79,22,44,5],lr:['Левая задняя дверь',12,127,22,44,5],lw:['Левое заднее крыло',12,175,22,50,7],pf:['Правое переднее крыло',116,27,22,48,7],pd:['Правая передняя дверь',116,79,22,44,5],pr:['Правая задняя дверь',116,127,22,44,5],pw:['Правое заднее крыло',116,175,22,50,7]};
  function bodySvg(P){ return '<svg viewBox="0 0 150 252" role="img" aria-label="Схема кузова">'+Object.keys(PARTS).map(function(k){ var p=PARTS[k]; return '<rect class="'+(P.indexOf(k)>-1?'pt':'')+'" data-p="'+k+'" tabindex="0" role="button" aria-label="'+p[0]+'" x="'+p[1]+'" y="'+p[2]+'" width="'+p[3]+'" height="'+p[4]+'" rx="'+p[5]+'"/>'; }).join('')+'<path d="M48 79h54l-4 17H52zM52 166h46l5 18H47z" class="gl"/></svg>'; }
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
    var mkt=c.market&&c.acc!=='kg'?'<div class="rng"><div class="ln"></div><em style="left:'+Math.min(80,Math.max(20,at(c.market)))+'%">'+mln(c.market)+'</em><div class="md" style="left:'+at(c.market)+'%"></div><div class="me" style="left:'+at(c.price)+'%"></div></div><div class="rngx"><span>дешевле</span><span>дороже</span></div>'+(c.save?'<p>Ниже средней на <b>'+rub(c.save)+'</b>. '+(c.mn?'Средняя по '+c.mn+' '+plural(c.mn,'объявлению','объявлениям','объявлениям')+' на 17.12.2026, похожий год и мотор.':'')+'</p>':'<p>'+(c.price<=c.market*1.03?'Цена на уровне средней по объявлениям.':'Чуть выше средней по объявлениям.')+'</p>'):c.acc==='kg'?'<p>Постановка на учёт в России оплачивается отдельно.</p>':'';
    cp.innerHTML='<div class="cp-top"><button id="cpb">'+ico('left')+'Назад</button><span class="sp"></span><button class="lk'+(DB.s.fav.indexOf(id)>-1?' on':'')+'" data-f="'+id+'" aria-label="В избранное">'+ico('heart')+'</button><button id="cps" aria-label="Отправить другу">'+ico('share')+'</button></div><div class="cp"><div class="gal'+(g.length>1?' many':'')+'">'+g.map(function(s){ return '<img src="'+s+'" alt="'+esc(c.name)+'" width="1200" height="800">'; }).join('')+'</div>'+
      '<div class="stack side"><section class="bl"><h2>'+esc(c.name)+'</h2>'+price(c)+mkt+'<div class="kv"><div><span>Год</span><b>'+c.year+'</b></div><div><span>Пробег</span><b>'+num(c.km)+' км</b></div><div><span>Мотор</span><b>'+esc(c.eng)+'</b></div><div><span>Коробка</span><b>'+c.kpp+'</b></div></div><div class="cp-act"><a class="btn ol" id="cpt" target="_blank" rel="noopener" href="'+waUrl(c.lot,'Ассаламу алейкум! Хочу приехать посмотреть '+c.name+' '+c.year+'. Когда удобно?')+'">Приехать посмотреть</a><a class="btn red" id="cpw" target="_blank" rel="noopener" href="'+waUrl(c.lot,'Ассаламу алейкум! '+c.name+' '+c.year+' за '+rub(c.price)+' ещё в продаже?')+'">'+ico('wa')+'Написать</a></div></section>'+
      '<section class="bl"><h3>'+LUX.acc[c.acc][0]+'</h3><p>'+LUX.acc[c.acc][1]+'</p></section>'+
      '<section class="bl"><h3>'+l.name+'</h3><p>'+l.addr+'</p><div class="acts"><a class="btn ol sm" href="tel:+'+l.tel+'">'+ico('phone')+l.telv+'</a><a class="btn ol sm" target="_blank" rel="noopener" href="'+l.map+'">'+ico('pin')+'Маршрут</a></div></section></div>'+
      '<div class="stack det"><section class="bl"><h3>Сначала минусы</h3><ul class="minus">'+minus(c).map(function(m){ return '<li>'+esc(m)+'</li>'; }).join('')+'</ul><p class="ex">'+(c.isNew?'Внёс менеджер при осмотре.':'Внёс менеджер при осмотре.')+'</p></section>'+
      '<section class="bl"><h3>Где крашено</h3><div class="bodymap">'+bodySvg(P)+'<div><p id="bmt">'+(P.length?'Нажмите на деталь':'Крашеных деталей нет')+'</p><div class="lgd"><span><i></i>заводская</span><span><i class="p"></i>крашена</span></div></div></div><p class="ex">'+(c.isNew?'Отметил менеджер при осмотре.':'Отметил менеджер при осмотре.')+'</p></section>'+
      '<section class="bl"><h3>Обмен с доплатой</h3><label class="fld"><span>Ваша машина стоит <b id="exv"></b></span><input type="range" id="ex" min="200000" max="'+Math.max(3e6,Math.round(c.price*1.2/1e5)*1e5)+'" step="50000" value="'+Math.round(c.price*.5/5e4)*5e4+'" aria-label="Стоимость вашей машины"></label><p id="exr" class="exr"></p><a class="btn ol wide sm" id="exb" target="_blank" rel="noopener" href="#">Предложить обмен в WhatsApp</a></section></div></div>';
    cp.hidden=false; cp.scrollTop=0; cp.setAttribute('aria-label',c.name+', '+c.year); document.documentElement.classList.add('lock');
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ cp.classList.add('on'); var b=$('#cpb'); if(b) b.focus({preventScroll:true}); }); });
    document.title=c.name+' '+c.year+' – LUX AUTO';
    $('#cpb').onclick=function(){ if(history.state&&history.state.in) history.back(); else { history.replaceState(null,'','#cars'); route(); $('#cars').scrollIntoView(); } };
    $('#cps').onclick=function(){ var u=location.href.split('#')[0]+'#car='+id; if(navigator.share) navigator.share({title:c.name,text:c.name+', '+rub(c.price),url:u}).catch(function(){}); else copy(u); };
    $$('.bodymap [data-p]',cp).forEach(function(r){ r.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); r.dispatchEvent(new MouseEvent('click',{bubbles:true})); } }); r.addEventListener('click',function(){ $$('.bodymap .sel',cp).forEach(function(x){ x.classList.remove('sel'); }); r.classList.add('sel'); $('#bmt').textContent=PARTS[r.dataset.p][0]+': '+(P.indexOf(r.dataset.p)>-1?'крашена':'заводская краска'); }); });
    var ex=$('#ex');
    function ed(){ var v=+ex.value, d=c.price-v; ex.style.setProperty('--v',(v-ex.min)/(ex.max-ex.min)*100+'%'); $('#exv').textContent=rub(v); $('#exb').href=waUrl(c.lot,'Ассаламу алейкум! Интересен обмен на '+c.name+'. Моя машина примерно за '+rub(v)+', пришлю фото.'); $('#exr').innerHTML=d>0?'Ваша доплата: <b class="nb">'+rub(d)+'</b>':d<0?'Доплатим вам: <b class="nb">'+rub(-d)+'</b>':'Ключ в ключ'; }
    ex.oninput=ed; ed();
  }
  function closeCar(){ var cp=$('#cp'); if(!open) return; open=null; cp.classList.remove('on'); document.documentElement.classList.remove('lock'); setTimeout(function(){ if(!open){ cp.hidden=true; cp.innerHTML=''; } },260); document.title=TITLE; }
  var hashNow=location.hash;
  function route(){ hashNow=location.hash; closeSheet(1,'pop'); var m=location.hash.match(/^#car=(.+)/); if(m) carPage(decodeURIComponent(m[1])); else { closeCar(); if(/^#m=/.test(location.hash)) sellForm(decodeURIComponent(location.hash.slice(3))); } }
  document.addEventListener('click',function(e){ var a=e.target.closest('a[href^="#car="]'); if(!a||e.metaKey||e.ctrlKey||e.target.closest('[data-f]')) return; e.preventDefault(); history.pushState({in:1},'',a.getAttribute('href')); route(); });
  window.addEventListener('popstate',function(){ if(location.hash!==hashNow) route(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&open&&!document.querySelector('.sheet')) $('#cpb').click(); });

  /* продать: единственная форма на сайте */
  var M={v:2000000,k:'com'};
  function calc(){
    var com=M.k==='com';
    $('#calc').innerHTML='<div class="seg"><button class="'+(com?'on':'')+'" data-k="com">Комиссия 2%</button><button class="'+(com?'':'on')+'" data-k="buy">Выкуп сразу</button></div><div class="hand"><small>'+(com?'Получите на руки':'Сколько хотите за машину')+'</small><b id="hv"></b></div><input type="range" id="mr" min="300000" max="12000000" step="50000" value="'+M.v+'" aria-label="Цена машины"><div class="lines" id="ml"></div>';
    function d(){ var f=Math.round(M.v*.02); $('#hv').textContent=rub(com?M.v-f:M.v); $('#mr').style.setProperty('--v',(M.v-3e5)/(12e6-3e5)*100+'%'); $('#ml').innerHTML=(com?[['Продаём за',rub(M.v)],['Комиссия 2%',rub(f)],['Когда деньги','в день продажи'],['Где стоит','на площадке LUX AUTO']]:[['Когда деньги','в день сделки'],['Цена','ниже рынка: простой и риск на нас'],['Что нужно','фото, пробег, документы']]).map(function(x){ return '<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'; }).join(''); }
    $('#mr').oninput=function(){ M.v=+this.value; d(); }; $$('[data-k]',$('#calc')).forEach(function(b){ b.onclick=function(){ M.k=b.dataset.k; calc(); }; }); d();
  }
  function thumb(file,cb){ var u=URL.createObjectURL(file), im=new Image(); im.onload=function(){ var k=Math.min(1,360/im.width), c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); cb(c.toDataURL('image/jpeg',.7)); }; im.onerror=function(){ URL.revokeObjectURL(u); cb(''); }; im.src=u; }
  function sellForm(code){
    var ag=code&&ACT.agent(code), PH=[], lot=ag?({'Кизилюрт':'kiz','Махачкала':'mhk','Хасавюрт':'has'}[ag.c]||''):'';
    var h=sheet('<h3>'+(code?'Продать машину':'Отправить машину на оценку')+'</h3>'+(ag?'<p>Вас направил партнёр: '+esc(ag.n)+'. Ваша цена от этого не меняется.</p>':'<p>Ответ придёт в WhatsApp.</p>')+
      '<div class="phs">'+['Спереди','Сбоку','Сзади','Салон'].map(function(x,i){ return '<label><input type="file" accept="image/*" data-i="'+i+'" aria-label="Фото: '+x+'"><span>'+ico('cam')+x+'</span></label>'; }).join('')+'</div>'+
      '<label class="fld"><span>Машина и год</span><input id="sn" placeholder="Toyota Camry, 2020" autocomplete="off"></label>'+
      '<div class="two"><label class="fld"><span>Пробег, км</span><input id="sk" inputmode="numeric" placeholder="90 000"></label><label class="fld"><span>Цена, ₽</span><input id="sp" inputmode="numeric" placeholder="2 300 000"></label></div>'+
      '<div class="fld" id="slw"><span>Где удобнее показать машину</span><div class="seg" role="group" aria-label="Площадка">'+Object.keys(L).map(function(k){ return '<button type="button" data-sl="'+k+'" class="'+(k===lot?'on':'')+'" aria-pressed="'+(k===lot)+'">'+L[k].name+'</button>'; }).join('')+'</div></div>'+
      '<label class="fld"><span>WhatsApp для ответа</span><input id="swa" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 9XX XXX-XX-XX"></label>'+
      '<button class="btn red wide" id="so">Отправить</button>','form');
    $$('input[type=file]',h).forEach(function(i){ i.onchange=function(){ var f=i.files[0]; if(!f) return; var b=i.closest('label'); b.style.backgroundImage='url('+URL.createObjectURL(f)+')'; b.classList.add('ok'); $('span',b).textContent=''; thumb(f,function(d){ PH[+i.dataset.i]=d; }); }; });
    $$('#sk,#sp',h).forEach(function(i){ i.oninput=function(){ var v=i.value.replace(/\D/g,''); i.value=v?num(+v):''; }; });
    $$('[data-sl]',h).forEach(function(b){ b.onclick=function(){ lot=b.dataset.sl; $$('[data-sl]',h).forEach(function(x){ var on=x===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); x.removeAttribute('aria-invalid'); }); var e=$('#slw .er',h); if(e) e.parentNode.removeChild(e); }; });
    $('#so',h).onclick=function(){
      var n=$('#sn',h).value.trim(), k=+$('#sk',h).value.replace(/\D/g,''), p=+$('#sp',h).value.replace(/\D/g,''), t=$('#swa',h).value.replace(/\D/g,'');
      if(t.length===10) t='7'+t; if(t[0]==='8') t='7'+t.slice(1);
      if(!n) return ferr($('#sn',h),'Напишите марку и год');
      if(!lot) return ferr($('[data-sl]',h),'Выберите площадку');
      if(!/^79\d{9}$/.test(t)) return ferr($('#swa',h),'Нужен номер WhatsApp: на него придёт ответ');
      var tv='+7 '+t.slice(1,4)+' '+t.slice(4,7)+'-'+t.slice(7,9)+'-'+t.slice(9);
      var id=DB.lead({lot:lot,who:ag?'Партнёр: '+ag.n:'Сайт, форма «Продать»',via:'Сайт',sell:n,want:p,km:k,tel:tv,ph:PH.filter(Boolean),code:code||''});
      DB.ev(lot,'add','Предлагают купить: '+n+(p?', просит '+rub(p):''));
      DB.tg('ali','Предлагают купить машину\n'+n+(k?', '+num(k)+' км':'')+'\nПросит '+(p?rub(p):'не указал')+'\nWhatsApp продавца: '+tv+'\n'+(ag?'Прислал: '+ag.n+', '+ag.c:'Пришло с сайта, форма «Продать»')+'\nПоказать: '+L[lot].name,[['Берём','d:'+id+':buy'],['На комиссию','d:'+id+':com'],['Нет','d:'+id+':no'],['Подробнее','ali.html#dec']]);
      if(ag) DB.tg(code,'Пришла машина по вашему коду '+code+': '+n+'. Статус: смотрим.');
      sheet('<h3>Заявка отправлена</h3><p>Ответ придёт в WhatsApp на номер '+tv+'.</p><a class="btn ink wide" href="ali.html#bot">Посмотреть, что пришло Али</a>');
    };
  }
  $('#sellb').onclick=function(){ sellForm(); };
  $('#ownb').onclick=function(){
    var c=DB.car('lx570');
    var h=sheet('<h3>Кабинет хозяина машины</h3><p>Такую ссылку получает каждый, кто оставил машину на комиссию. Звонить и спрашивать не нужно.</p><img src="'+img(c,1)+'" alt="'+esc(c.name)+'" class="ownimg"><h3 class="h3s">'+esc(c.name)+', '+rub(c.price)+'</h3><div class="kv"><div><span>Стоит на площадке</span><b>'+c.days+' дней</b></div><div><span>Открыли на сайте</span><b>412 раз</b></div><div><span>Написали и позвонили</span><b>'+c.leads+'</b></div><div><span>Приезжали смотреть</span><b>'+c.shows+'</b></div></div><div class="ai"><small>Подсказка</small>Похожие LX 570 продают в среднем за 4 250 000 ₽. Снизить до 4 300 000 ₽?</div><button class="btn red wide" id="agr">Согласен на 4 300 000 ₽</button>');
    $('#agr',h).onclick=function(){ DB.patch('lx570',{price:4300000,ask:null}); DB.ev('has','price','Хозяин Lexus LX 570 сам снизил цену до 4 300 000 ₽'); DB.tg('ali','Хасавюрт: хозяин Lexus LX 570 сам снизил цену до 4 300 000 ₽ (машина на комиссии).'); DB.tg('has','Хозяин Lexus LX 570 согласился на 4 300 000 ₽. На сайте цена уже новая.'); closeSheet(); toast('Цена на сайте новая, Али и менеджер получили сообщение'); };
  };

  function rest(){
    $('#lotc').innerHTML=Object.keys(L).map(function(k){ var l=L[k], n=DB.live().filter(function(c){ return c.lot===k; }).length; return '<div class="lot"><div class="ph"><img loading="lazy" src="img/'+l.photo+'.webp" alt="Площадка LUX AUTO, '+l.name+'" width="1000" height="800"></div><div class="bd"><h3>'+l.name+'</h3><p>'+l.addr+'<br>'+n+' '+plural(n,'машина','машины','машин')+' сейчас</p><div class="acts"><a class="btn ol sm" target="_blank" rel="noopener" href="'+l.map+'">'+ico('pin')+'Маршрут</a><a class="btn ol sm" href="tel:+'+l.tel+'">'+ico('phone')+'Позвонить</a></div></div></div>'; }).join('');
    $('#soldr').innerHTML=DB.sold().map(function(c){ return '<div class="sd"><div class="ph"><img loading="lazy" src="'+img(c)+'" alt="'+esc(c.name)+'" width="600" height="400"><span class="st">Продана</span></div><div class="bd"><b>'+esc(c.name)+'</b><br><span>'+c.year+', '+L[c.lot].name+', '+(c.days<1?'в день приезда':'за '+c.days+' '+plural(c.days,'день','дня','дней'))+'</span></div></div>'; }).join('');
  }
  $('#reset').onclick=function(){ if(!confirm('Начать заново? Всё, что показали, сбросится.')) return; DB.reset(); location.reload(); };

  function all(){ hero(); facts(); grid(); rest(); }
  all(); calc(); route(); DB.on(all); roles('buy');
})();
