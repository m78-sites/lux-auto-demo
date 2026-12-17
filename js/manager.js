(function(){
  var L=LUX.lots, lot=(location.search.match(/lot=(\w+)/)||[])[1]||'mhk', tab=location.hash.slice(1)||'cars';
  if(!L[lot]) lot='mhk';
  window.ME=lot; window.openBot=function(){ tab='bot'; render(); toLast(); };
  var PN={fb:'передний бампер',hd:'капот',rf:'крыша',tr:'крышка багажника',rb:'задний бампер',lf:'левое переднее крыло',ld:'левая передняя дверь',lr:'левая задняя дверь',lw:'левое заднее крыло',pf:'правое переднее крыло',pd:'правая передняя дверь',pr:'правая задняя дверь',pw:'правое заднее крыло'};
  var BOX={fb:[40,4,70,17,7],hd:[42,25,66,50,9],rf:[46,100,58,62,9],tr:[43,188,64,38,9],rb:[40,230,70,17,7],lf:[12,27,22,48,7],ld:[12,79,22,44,5],lr:[12,127,22,44,5],lw:[12,175,22,50,7],pf:[116,27,22,48,7],pd:[116,79,22,44,5],pr:[116,127,22,44,5],pw:[116,175,22,50,7]};
  function bodySvg(P){ return '<svg viewBox="0 0 150 252" role="img" aria-label="Схема кузова: нажмите на крашеные детали">'+Object.keys(BOX).map(function(k){ var p=BOX[k]; return '<rect class="'+(P.indexOf(k)>-1?'pt':'')+'" data-p="'+k+'" tabindex="0" role="button" aria-label="'+PN[k]+'" aria-pressed="'+(P.indexOf(k)>-1)+'" x="'+p[0]+'" y="'+p[1]+'" width="'+p[2]+'" height="'+p[3]+'" rx="'+p[4]+'"/>'; }).join('')+'<path d="M48 79h54l-4 17H52zM52 166h46l5 18H47z" class="gl"/></svg>'; }
  var OWN={own:'своя машина',com:'на комиссии',par:'машина партнёра'};
  function mine(){ return DB.live().filter(function(c){ return c.lot===lot; }); }
  function dz(d){ return '<span class="dz '+(d>=45?'r':d>=30?'y':'')+'">'+(d?d+' '+plural(d,'день','дня','дней'):'сегодня')+'</span>'; }
  function unread(){ return DB.tgFor(lot).filter(function(m){ return Date.now()-m.at<600000; }).length; }

  function render(){
    $('#ttl').textContent=L[lot].name; $('#adr').textContent=L[lot].addr;
    $('#lsw').innerHTML=Object.keys(L).map(function(k){ return '<button class="'+(k===lot?'on':'')+'" data-l="'+k+'">'+L[k].name+'</button>'; }).join('');
    var u=unread();
    $('#tabs').innerHTML=[['cars','Машины'],['sold','Продажи'],['bot','Telegram',u]].map(function(t){ return '<button class="'+(t[0]===tab?'on':'')+'" data-t="'+t[0]+'">'+t[1]+(t[2]?'<em>'+t[2]+'</em>':'')+'</button>'; }).join('');
    $('#body').innerHTML=(tab==='sold'?vSold:tab==='bot'?vBot:vCars)();
    $$('#tabs button').forEach(function(b){ if(b.classList.contains('on')) b.setAttribute('aria-current','page'); });
    $$('#lsw button').forEach(function(b){ b.setAttribute('aria-pressed',b.classList.contains('on')); });
  }
  function toLast(){ var l=$('.tgl'); if(l&&l.lastElementChild) l.lastElementChild.scrollIntoView({block:'center'}); }
  function vCars(){
    var a=mine().sort(function(x,y){ return y.days-x.days; }), wait=a.filter(function(c){ return c.ask; });
    return '<button class="addb" id="add"><span class="tile">'+ico('plus')+'</span><span><b>Добавить машину</b><span>Напишите одной строкой или скажите голосом. Фото, и машина на сайте</span></span>'+ico('right')+'</button>'+
      (wait.length?'<div class="pn"><div class="hd"><h2>Ждёт ответа Али</h2><span>ответ придёт в Telegram</span></div>'+wait.map(function(c){ return '<div class="rowc"><div class="im" style="background-image:url(\''+img(c)+'\')"></div><div><b>'+esc(c.name)+'</b><small>Вы просили '+rub(c.ask.p)+' вместо '+rub(c.price)+'</small></div></div>'; }).join('')+'</div>':'')+
      '<div class="pn"><div class="hd"><h2>На площадке</h2><span>'+a.length+' '+plural(a.length,'машина','машины','машин')+'</span></div><div class="rows">'+a.map(row).join('')+'</div></div>';
  }
  function row(c){
    return '<div class="rowc"><div class="im" style="background-image:url(\''+img(c)+'\')"></div><div><b>'+esc(c.name)+', '+c.year+'</b><div class="p">'+rub(c.price)+(c.save?'<s>'+rub(c.market)+'</s>':'')+'</div><small>'+dz(c.days)+' '+OWN[c.own]+(c.hold?', бронь':'')+(c.ask?', ждёт ответа Али':'')+'</small></div><div class="acts"><button class="r" data-a="sold" data-id="'+c.id+'">Продана</button><button data-a="price" data-id="'+c.id+'">Изменить цену</button><button data-a="more" data-id="'+c.id+'">Ещё</button></div></div>';
  }
  function vSold(){
    var s=DB.sales().filter(function(x){ return x.lot===lot&&x.d<31; }), sum=s.reduce(function(a,x){ return a+x.sold; },0);
    return '<div class="nums"><div class="n1 k"><span>Продано за месяц</span><b>'+s.length+' '+plural(s.length,'машина','машины','машин')+'</b></div><div class="n1"><span>На сумму</span><b>'+mln(sum)+'</b></div></div>'+
      '<div class="pn"><div class="hd"><h2>Продажи площадки</h2><span>за 30 дней</span></div><div class="twrap"><table class="tbl"><thead><tr><th>Машина</th><th>Продали</th><th>Когда</th></tr></thead><tbody>'+s.map(function(x){ return '<tr><td>'+esc(x.n)+'<small>'+esc(x.src)+'</small></td><td>'+rub(x.sold)+'</td><td>'+days(x.d)+'</td></tr>'; }).join('')+'</tbody></table></div></div>';
  }
  function vBot(){ return '<div class="pn"><div class="hd"><h2>Сообщения бота</h2><span>в личку, Telegram</span></div>'+botView(lot)+'</div>'; }

  /* разбор строки менеджера */
  var B=[[/(тойот\S*\s*)?камри\S*(\s*(70|xv70|50|40))?/i,'Toyota','Camry'],[/(прадо)\S*/i,'Toyota','Land Cruiser Prado'],[/(крузак|ленд\s*крузер)\S*\s*(200|300)?/i,'Toyota','Land Cruiser'],[/(мерс\S*\s*|мерседес\S*\s*)?(е|e)[\s-]*класс\S*/i,'Mercedes-Benz','E-класс'],[/(мерс\S*\s*|мерседес\S*\s*)?(с|s|эс)[\s-]*класс\S*/i,'Mercedes-Benz','S-класс'],[/гелик\S*|гелендваген\S*/i,'Mercedes-Benz','G-класс'],[/(бмв|bmw)\s*(x|х|икс)\s*5/i,'BMW','X5'],[/(бмв|bmw)\s*(x|х|икс)\s*7/i,'BMW','X7'],[/(бмв|bmw)\s*(5|пят\S*)/i,'BMW','5 серии'],[/(бмв|bmw)\s*(3|тр[её]\S*)/i,'BMW','3 серии'],[/(киа\s*)?рио(?![а-я])/i,'Kia','Rio'],[/(киа\s*)?оптим\S*/i,'Kia','Optima'],[/(киа\s*)?к5|k5/i,'Kia','K5'],[/(киа\s*)?спорт[еэ]?йдж\S*/i,'Kia','Sportage'],[/солярис\S*/i,'Hyundai','Solaris'],[/крет\S*/i,'Hyundai','Creta'],[/туссан|туксон/i,'Hyundai','Tucson'],[/элантр\S*/i,'Hyundai','Elantra'],[/сонат\S*/i,'Hyundai','Sonata'],[/приор\S*/i,'Lada','Priora'],[/грант\S*/i,'Lada','Granta'],[/вест\S*/i,'Lada','Vesta'],[/нив\S*/i,'Lada','Niva Legend'],[/(чанган\S*\s*)?(юни|uni)[\s-]*(з|z)/i,'Changan','UNI-Z'],[/чанган\S*/i,'Changan','CS55 Plus'],[/монжаро/i,'Geely','Monjaro'],[/атлас\S*/i,'Geely','Atlas'],[/(лексус\S*\s*)(лх|lx)?\s*570/i,'Lexus','LX 570'],[/каен\S*|кайен\S*/i,'Porsche','Cayenne'],[/макан\S*/i,'Porsche','Macan']];
  var PT=[[/капот/i,'hd'],[/крыш/i,'rf'],[/багажник/i,'tr'],[/передн\S*\s+бампер/i,'fb'],[/задн\S*\s+бампер/i,'rb'],[/лев\S*(\s+передн\S*)?\s+крыл/i,'lf'],[/прав\S*(\s+передн\S*)?\s+крыл/i,'pf'],[/лев\S*\s+задн\S*\s+крыл/i,'lw'],[/прав\S*\s+задн\S*\s+крыл/i,'pw'],[/лев\S*\s+задн\S*\s+двер/i,'lr'],[/прав\S*\s+задн\S*\s+двер/i,'pr'],[/лев\S*(\s+передн\S*)?\s+двер/i,'ld'],[/прав\S*(\s+передн\S*)?\s+двер/i,'pd']];
  window.parseCar=function(s){
    var r={paint:[]}, t=' '+s.toLowerCase().replace(/ё/g,'е')+' ', m;
    for(var i=0;i<B.length;i++) if(B[i][0].test(t)){ r.brand=B[i][1]; r.model=B[i][2]; break; }
    if(m=t.match(/\b(19[89]\d|20[0-2]\d)\b/)) r.year=+m[1];
    if(m=t.match(/пробег\D{0,6}([\d\s.,]*\d)\s*(тыс|т\b|км)?/)){ var k=+m[1].replace(/[\s.,]/g,''); r.km=k<1000?k*1000:k; }
    if(m=t.match(/(?:цена|за|прошу|просит)\D{0,4}(\d[\d\s.,]*)\s*(млн|миллион\S*|м\b|тыс\S*|т\b)?\s*(\d{2,3})?/)){
      var raw=m[1].trim().replace(/[.,\s]+$/,''), v;
      if(/млн|миллион|^м$/.test(m[2]||'')) v=parseFloat(raw.replace(',','.').replace(/\s/g,''))*1e6+(m[3]?+m[3]*1e3:0);
      else { v=+raw.replace(/[\s.,]/g,''); if(v<100000) v*=1000; if(/^\d[.,]\d$/.test(raw)) v=parseFloat(raw.replace(',','.'))*1e6; }
      r.price=Math.round(v);
    }
    r.own=/комисс/.test(t)?'com':/партнер|перекуп/.test(t)?'par':/сво[яю]|купил/.test(t)?'own':'';
    r.acc=/тпо/.test(t)?'tpo':/гтд/.test(t)?'gtd':/киргиз|кыргыз|бишкек/.test(t)?'kg':/учет\s*рф|рф\s*учет|на\s*учете/.test(t)?'rf':'';
    if(/краш|окраш|перекраш/.test(t)) PT.forEach(function(p){ if(p[0].test(t)&&r.paint.indexOf(p[1])<0) r.paint.push(p[1]); });
    if(!r.paint.length&&/крыло/.test(t)&&/краш/.test(t)) r.paint.push('lf');
    return r;
  };
  function refMarket(name,year){ var best=0; (LUX.ref||[]).forEach(function(x){ if(new RegExp(x.m,'i').test(name)&&year>=x.y[0]&&year<=x.y[1]) best=x.v; }); return best; }
  function shrink(file,cb){ var u=URL.createObjectURL(file), im=new Image(); im.onload=function(){ var k=Math.min(1,900/im.width), c=document.createElement('canvas'); c.width=im.width*k; c.height=im.height*k; c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); cb(c.toDataURL('image/jpeg',.72)); }; im.onerror=function(){ toast('Это фото не открылось, попробуйте другое'); }; im.src=u; }

  function addForm(){
    var P=[], photo='', D={}, SAMPLE='Мерседес Е класс 2021, пробег 62, цена 4 350, комиссия, крашен капот';
    var h=sheet('<h3>Новая машина</h3><label class="fld"><span>Напишите одной строкой, как в WhatsApp</span><textarea id="ln" placeholder="Камри 2020, пробег 88, цена 2 600, комиссия, крашено левое крыло"></textarea></label><div class="acts" style="margin-top:-4px"><button id="mic">Сказать голосом</button><button id="smp">Подставить пример</button></div><div class="phs" id="phs">'+['Спереди','Сбоку','Сзади','Салон'].map(function(x,i){ return '<label><input type="file" accept="image/*" data-i="'+i+'" aria-label="Фото: '+x+'"><span>'+ico('cam')+x+'</span></label>'; }).join('')+'</div><div class="two"><label class="fld"><span>Марка</span><input id="f-b"></label><label class="fld"><span>Модель</span><input id="f-m"></label></div><div class="two"><label class="fld"><span>Год</span><input id="f-y" inputmode="numeric"></label><label class="fld"><span>Пробег, км</span><input id="f-k" inputmode="numeric"></label></div><label class="fld"><span>Цена на сайте, ₽</span><input id="f-p" inputmode="numeric"></label><p id="mh" style="margin-top:-6px"></p><div class="two"><label class="fld"><span>Чья машина</span><select id="f-o"><option value="own">Своя</option><option value="com">Комиссия 2%</option><option value="par">Партнёра</option></select></label><label class="fld"><span>Учёт</span><select id="f-a"><option value="rf">РФ</option><option value="tpo">ТПО</option><option value="gtd">ГТД</option><option value="kg">Кыргызстан</option></select></label></div><label class="fld" id="buyw"><span>За сколько купили, ₽. Видит только Али</span><input id="f-buy" inputmode="numeric"></label><label class="fld"><span>Минусы. Без них машина не публикуется</span><input id="f-x" placeholder="Скол на лобовом, резина летняя"></label><div class="bodymap"><div id="bm"></div><p id="bmx">Нажмите на крашеные детали. Покупатель увидит такую же схему.</p></div><button class="btn red wide" id="pub">Выставить на сайт</button>','form');
    function bm(){ $('#bm',h).innerHTML=bodySvg(P); $('#bmx',h).textContent=P.length?'Крашено: '+P.map(function(k){ return PN[k]; }).join(', '):'Нажмите на крашеные детали. Покупатель увидит такую же схему.'; $$('[data-p]',h).forEach(function(r){ r.addEventListener('click',function(){ var i=P.indexOf(r.dataset.p); i<0?P.push(r.dataset.p):P.splice(i,1); bm(); var f=$('[data-p="'+r.dataset.p+'"]',h); if(f) f.focus(); }); r.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); r.dispatchEvent(new MouseEvent('click',{bubbles:true})); } }); }); }
    function hint(){
      var n=$('#f-b',h).value+' '+$('#f-m',h).value, y=+$('#f-y',h).value, p=+$('#f-p',h).value.replace(/\D/g,''), v=refMarket(n,y); D.market=v;
      $('#mh',h).innerHTML=v?'Средняя по рынку '+rub(v)+'. '+(p?(p<v*.985?'Ваша цена ниже на <b>'+rub(v-p)+'</b>, на сайте рынок будет зачёркнут.':p>v*1.015?'Ваша цена выше на '+rub(p-v)+'. Зачёркнутой цены не будет.':'Цена на уровне рынка.'):''):(p?'Среднюю цену по этой модели система посчитает по объявлениям.':'');
      $('#buyw',h).style.display=$('#f-o',h).value==='own'?'':'none';
    }
    function fill(){ var r=parseCar($('#ln',h).value), s=function(id,v){ if(v) $(id,h).value=v; }; s('#f-b',r.brand); s('#f-m',r.model); s('#f-y',r.year); s('#f-k',r.km&&num(r.km)); s('#f-p',r.price&&num(r.price)); if(r.own) $('#f-o',h).value=r.own; if(r.acc) $('#f-a',h).value=r.acc; if(r.paint.length) P=r.paint.slice(); bm(); hint(); }
    bm(); hint();
    $('#ln',h).oninput=fill; $$('#f-b,#f-m,#f-y,#f-p',h).forEach(function(i){ i.oninput=hint; }); $('#f-o',h).onchange=hint;
    $$('#f-p,#f-k,#f-buy',h).forEach(function(i){ i.addEventListener('input',function(){ var v=i.value.replace(/\D/g,''); var f=v?num(+v):''; if(i.value!==f) i.value=f; }); i.addEventListener('blur',function(){ var v=i.value.replace(/\D/g,''); i.value=v?num(+v):''; }); });
    $('#smp',h).onclick=function(){ $('#ln',h).value=SAMPLE; fill(); $('#f-x',h).value='Скол на лобовом стекле, второй ключ без чипа'; $('#f-buy',h).value=''; photo='img/cars/eclass.webp'; var b=$('#phs label',h); b.style.backgroundImage='url('+photo+')'; b.classList.add('ok'); $('span',b).textContent=''; };
    $('#mic',h).onclick=function(){ var R=window.SpeechRecognition||window.webkitSpeechRecognition; if(!R) return toast('Этот браузер не поддерживает голосовой ввод. Напишите строкой'); var r=new R(), b=this; r.lang='ru-RU'; r.interimResults=true; b.textContent='Слушаю, говорите'; r.onresult=function(e){ $('#ln',h).value=Array.prototype.map.call(e.results,function(x){ return x[0].transcript; }).join(' '); fill(); }; r.onend=r.onerror=function(){ b.textContent='Сказать голосом'; }; r.start(); };
    $$('input[type=file]',h).forEach(function(i){ i.onchange=function(){ if(!i.files[0]) return; shrink(i.files[0],function(d){ if(i.dataset.i==='0'||!photo) photo=d; var b=i.closest('label'); b.style.backgroundImage='url('+d+')'; b.classList.add('ok'); $('span',b).textContent=''; }); }; });
    $('#pub',h).onclick=function(){
      var g=function(id){ return $(id,h).value.trim(); }, n=function(id){ return +g(id).replace(/\D/g,''); };
      if(!g('#f-b')) return ferr($('#f-b',h),'Нужна марка'); if(!g('#f-m')) return ferr($('#f-m',h),'Нужна модель'); if(!n('#f-p')) return ferr($('#f-p',h),'Без цены не публикуем: о ней спрашивают чаще всего'); if(!g('#f-x')) return ferr($('#f-x',h),'Напишите хотя бы один минус'); if(!photo) return ferr($('#phs input',h),'Добавьте фото спереди');
      var c={id:'n'+Date.now(),brand:g('#f-b'),model:g('#f-m'),year:n('#f-y')||new Date().getFullYear(),km:n('#f-k'),eng:'уточняется',price:n('#f-p'),lot:lot,own:g('#f-o'),acc:g('#f-a'),days:0,leads:0,shows:0,body:'Седан',isNew:1,hot:1,photo:photo,market:D.market||0,paint:P,minus:g('#f-x').split(/[,;]\s*/).filter(Boolean)};
      if(c.own==='own'){ c.buy=n('#f-buy')||0; c.cost=0; }
      DB.add(c); DB.ev(lot,'add',c.brand+' '+c.model+' выставлена, '+rub(c.price));
      DB.tg('ali',L[lot].name+': выставлена '+c.brand+' '+c.model+', '+c.year+'\nЦена '+rub(c.price)+(c.own==='own'?(c.buy?'\nКупили за '+rub(c.buy):''):c.own==='com'?'\nНа комиссии 2%':'\nМашина партнёра'),[['Карточка','index.html#car='+c.id]]);
      done(DB.car(c.id));
    };
  }
  function post(c){ var l=L[c.lot]; return c.name+', '+c.year+'\n'+rub(c.price)+(c.save?'. Средняя по рынку '+rub(c.market):'')+'\n\nПробег '+num(c.km)+' км\nУчёт: '+LUX.acc[c.acc][0].replace('Учёт ','')+'\n'+(c.minus?'Минусы: '+c.minus.join(', ').toLowerCase()+'\n':'')+(c.paint&&c.paint.length?'Крашено: '+c.paint.map(function(k){ return PN[k]; }).join(', ')+'\n':'')+'\nСтоит: '+l.name+', '+l.addr+'\nWhatsApp '+l.telv; }
  function link(c){ return location.href.split(/manager\.html/)[0]+'index.html#car='+c.id; }
  function stick(c){ return '<div class="sticker">'+qr(link(c),110)+'<div><b>'+esc(c.name)+'</b><div class="sp">'+rub(c.price)+'</div><span>Наведите камеру: все фото, минусы и схема кузова</span></div></div>'; }
  function done(c){
    var w=DB.waiters(c.name);
    var h=sheet('<h3>Машина на сайте</h3><p>Али уже получил сообщение в Telegram.</p>'+(w?'<div class="ai"><small>Такую машину ждут</small>'+w+' '+plural(w,'человек','человека','человек')+' писали в WhatsApp, что ищут похожую. Отправить им фото и цену?</div><button class="btn ink wide" id="wsend">Отправить '+w+' '+plural(w,'человеку','людям','людям')+'</button>':'')+'<label class="fld"><span>Готовый текст для поста</span><textarea style="min-height:210px" id="pst">'+esc(post(c))+'</textarea></label><button class="btn ol wide" id="pcp">Скопировать текст</button><span class="lbl">Наклейка на лобовое стекло</span>'+stick(c)+'<div class="two noprint"><button class="btn ol" id="prn">Печать</button><a class="btn red" href="index.html#car='+c.id+'">Карточка</a></div>');
    var ws=$('#wsend',h); if(ws) ws.onclick=function(){ ws.textContent='Отправлено'; ws.disabled=true; DB.patch(c.id,{leads:Math.ceil(w/3)}); };
    $('#pcp',h).onclick=function(){ copy($('#pst',h).value); }; $('#prn',h).onclick=function(){ window.print(); };
  }
  function soldForm(c){
    var h=sheet('<h3>'+esc(c.name)+' продана</h3><label class="fld"><span>За сколько продали, ₽</span><input id="s-p" inputmode="numeric" value="'+num(c.price)+'"></label><label class="fld"><span>Откуда пришёл покупатель</span><select id="s-s"><option>Instagram</option><option>WhatsApp</option><option>Сайт</option><option>С улицы</option><option>Авито</option><option>Знакомые</option><option>Мойка «Блеск»</option></select></label><div class="phs" style="grid-template-columns:repeat(2,1fr)"><label style="aspect-ratio:2/1"><input type="file" accept="image/*" aria-label="Фото договора"><span>'+ico('cam')+'Фото договора</span></label><label style="aspect-ratio:2/1"><input type="file" accept="image/*" aria-label="Фото с покупателем"><span>'+ico('cam')+'Выдача, если покупатель не против</span></label></div><button class="btn red wide" id="s-o">Отметить проданной</button><p>Машина сразу уйдёт с сайта. Али получит в Telegram сумму, скидку и сколько заработали.</p>','form');
    $$('input[type=file]',h).forEach(function(i){ i.onchange=function(){ if(i.files[0]){ var b=i.closest('label'); b.classList.add('ok'); $('span',b).textContent='Добавлено'; } }; });
    $('#s-p',h).oninput=function(){ var v=this.value.replace(/\D/g,''); this.value=v?num(+v):''; };
    $('#s-o',h).onclick=function(){
      var p=+$('#s-p',h).value.replace(/\D/g,''); if(!p) return ferr($('#s-p',h),'Укажите сумму');
      var s=$('#s-s',h).value, d=c.price-p, earn=c.own==='own'?(c.buy?p-c.buy-(c.cost||0):null):Math.round(p*.02);
      DB.patch(c.id,{sold:p,soldAgo:0,src:s}); DB.sale({lot:c.lot,n:c.name+', '+c.year,list:c.price,sold:p,buy:c.own==='own'?(c.buy||0):0,cost:c.own==='own'?(c.cost||0):0,own:c.own==='own'?'own':'com',src:s,d:0});
      DB.ev(c.lot,'sold','Продана '+c.name+' за '+rub(p)+(d>0?', скидка '+rub(d):'')+'. Покупатель: '+s);
      DB.tg('ali',L[c.lot].name+': продана '+c.name+', '+c.year+'\nЗа '+rub(p)+(d>0?', скидка '+rub(d):', без скидки')+(earn!=null?'\nЗаработали: '+rub(earn)+(c.own==='own'?'':' (комиссия 2%)'):'')+'\nПокупатель пришёл: '+s,[['Деньги за сегодня','ali.html#money']]);
      sheet('<h3>Продано</h3><p>'+esc(c.name)+' ушла с сайта. Али получил сообщение. Через день покупателю придёт вопрос «Всё ли хорошо с машиной?» и ссылка на отзыв на картах.</p><a class="btn ink wide" href="ali.html#bot">Что пришло Али</a>');
    };
  }
  function priceForm(c){
    var h=sheet('<h3>Цена: '+esc(c.name)+'</h3><p>Сейчас '+rub(c.price)+(c.market?', рынок '+rub(c.market):'')+', стоит '+c.days+' '+plural(c.days,'день','дня','дней')+'.</p><label class="fld"><span>Новая цена, ₽</span><input id="p-p" inputmode="numeric" value="'+num(Math.round(c.price*.97/10000)*10000)+'"></label><label class="fld"><span>Почему</span><input id="p-w" value="Долго стоит, спрашивают дешевле"></label><button class="btn red wide" id="p-o">Отправить Али</button><p>Али получит сообщение в Telegram и нажмёт «Да» или «Нет», ответ придёт вам.</p>','form');
    $('#p-p',h).oninput=function(){ var v=this.value.replace(/\D/g,''); this.value=v?num(+v):''; };
    $('#p-o',h).onclick=function(){ var p=+$('#p-p',h).value.replace(/\D/g,''); if(!p) return ferr($('#p-p',h),'Укажите цену'); var w=$('#p-w',h).value; DB.patch(c.id,{ask:{p:p,w:w}}); DB.ev(c.lot,'price',c.name+': менеджер просит цену '+rub(p)); DB.tg('ali',L[c.lot].name+' просит изменить цену\n'+c.name+', '+c.year+': '+rub(c.price)+' → '+rub(p)+'\n'+w+'. Стоит '+c.days+' '+plural(c.days,'день','дня','дней'),[['Да','p:'+c.id+':y'],['Нет','p:'+c.id+':n'],['Подробнее','ali.html#dec']]); closeSheet(); toast('Ушло Али в Telegram'); };
  }
  function moreForm(c){
    var h=sheet('<h3>'+esc(c.name)+'</h3><div class="todo"><button data-m="post"><span>Готовый текст для поста</span>'+ico('copy')+'</button><button data-m="st"><span>Наклейка на стекло с QR</span>'+ico('qr')+'</button><button data-m="hold"><span>'+(c.hold?'Снять бронь':'Поставить бронь')+'</span>'+ico('check')+'</button></div>');
    $$('[data-m]',h).forEach(function(b){ b.onclick=function(){ var m=b.dataset.m;
      if(m==='post'){ var s=sheet('<h3>Готовый текст</h3><label class="fld"><textarea style="min-height:230px" id="pst">'+esc(post(c))+'</textarea></label><button class="btn ink wide" id="pcp">Скопировать</button>'); $('#pcp',s).onclick=function(){ copy($('#pst',s).value); }; }
      else if(m==='st'){ var q=sheet('<h3>Наклейка на стекло</h3>'+stick(c)+'<button class="btn ink wide noprint" id="prn">Печать</button>'); $('#prn',q).onclick=function(){ window.print(); }; }
      else { DB.patch(c.id,{hold:c.hold?0:1}); closeSheet(); toast(c.hold?'Бронь снята':'Забронирована, на сайте это видно'); } }; });
  }

  document.addEventListener('click',function(e){
    var b;
    if(b=e.target.closest('[data-l]')){ lot=b.dataset.l; window.ME=lot; return render(); }
    if(b=e.target.closest('[data-t]')){ tab=b.dataset.t; history.replaceState(null,'','#'+tab); render(); scrollTo(0,0); if(tab==='bot') toLast(); return; }
    if(e.target.closest('#add')) return addForm();
    if(!(b=e.target.closest('[data-a]'))) return;
    var a=b.dataset.a, c=DB.car(b.dataset.id);
    if(a==='sold') soldForm(c); if(a==='price') priceForm(c); if(a==='more') moreForm(c);
  });
  $('#rst').onclick=function(){ if(!confirm('Начать заново? Всё, что показали, сбросится.')) return; DB.reset(); location.reload(); };
  window.addEventListener('hashchange',function(){ var h=location.hash.slice(1); if(h&&h!==tab){ tab=h; render(); scrollTo(0,0); } });
  render(); DB.on(render); roles('man'); if(tab==='bot') setTimeout(toLast,60);
})();
