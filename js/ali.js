(function(){
  var L=LUX.lots, K=Object.keys(L), tab=location.hash.slice(1)||'main', per='month', fl='all';
  window.ME='ali'; window.openBot=function(){ go('bot'); };
  function sum(a,f){ return a.reduce(function(s,x){ return s+(f(x)||0); },0); }
  function dz(d){ return '<span class="dz '+(d>=45?'r':d>=30?'y':'')+'">'+(d?d+' '+plural(d,'день','дня','дней'):'сегодня')+'</span>'; }
  function earn(s){ return s.own==='own'?s.sold-s.buy-s.cost:Math.round(s.sold*.02); }
  function inPer(s){ return per==='day'?s.d<1:per==='week'?s.d<7:s.d<31; }
  function sells(){ return DB.leads().filter(function(l){ return l.sell; }); }
  function asks(){ return DB.live().filter(function(c){ return c.ask; }); }
  function decN(){ return DB.offers().length+sells().length+asks().length; }
  function im(c){ return '<div class="im" style="background-image:url(\''+img(c)+'\')"></div>'; }
  function unread(){ return DB.tgFor('ali').filter(function(m){ return Date.now()-m.at<600000; }).length; }

  function render(){
    $('#dt').textContent=new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});
    var n=decN(), u=unread();
    $('#tabs').innerHTML=[['main','Главное'],['money','Деньги'],['dec','Решения',n],['stock','Машины'],['ppl','Партнёры'],['bot','Telegram',u]].map(function(t){ return '<button class="'+(t[0]===tab?'on':'')+'" data-t="'+t[0]+'">'+t[1]+(t[2]?'<em>'+t[2]+'</em>':'')+'</button>'; }).join('');
    $('#body').innerHTML=({main:vMain,money:vMoney,dec:vDec,stock:vStock,ppl:vPpl,bot:vBot}[tab]||vMain)();
  }
  function go(t){ tab=t; history.replaceState(null,'','#'+t); render(); scrollTo(0,0); }

  /* ГЛАВНОЕ: сегодня по каждой точке, что ждёт Али, камеры, лента */
  function vMain(){
    var lv=DB.live(), S=DB.sales(), n=decN();
    var h='<div class="lots3">'+K.map(function(k){ var td=S.filter(function(s){ return s.lot===k&&s.d<1; }), mo=S.filter(function(s){ return s.lot===k&&s.d<31; }), m=lv.filter(function(c){ return c.lot===k; }), old=m.filter(function(c){ return c.days>=45; }).length;
      return '<div class="lc"><h3>'+L[k].name+'</h3><div class="kv2"><span>Продано сегодня</span><b>'+(td.length?td.length+' на '+mln(sum(td,function(s){ return s.sold; })):'0')+'</b><span>За месяц</span><b>'+mo.length+' на '+mln(sum(mo,function(s){ return s.sold; }))+'</b><span>Машин на площадке</span><b>'+m.length+'</b><span>Стоят дольше 45 дней</span><b'+(old?' style="color:#a01215"':'')+'>'+old+'</b></div></div>'; }).join('')+'</div>';
    if(n) h+='<button class="addb" data-t="dec" style="grid-template-columns:1fr auto"><span><b>'+n+' '+plural(n,'вопрос ждёт','вопроса ждут','вопросов ждут')+' вашего решения</b><span>Выкуп машины и цены. Ответить можно здесь или кнопкой в Telegram</span></span>'+ico('right')+'</button>';
    h+='<div class="two-c"><div><div class="pn"><div class="hd"><h2>Камеры на площадках</h2><span>если поставите</span></div><div class="cams">'+K.map(function(k){ return '<div><img src="img/'+L[k].photo+'.webp" alt="Площадка '+L[k].name+'"><i></i><span>'+L[k].name+'</span></div>'; }).join('')+'</div><p>Сейчас здесь фото. Подключим камеры площадок, и вы в любой момент увидите, что там происходит.</p></div></div>'+
      '<div><div class="pn"><div class="hd"><h2>Что происходит</h2><span>обновляется само</span></div><ul class="feed">'+DB.events().slice(0,8).map(function(e){ return '<li class="'+e.k+(e.fresh?' fresh':'')+'"><div>'+esc(e.x)+'<small>'+L[e.lot].name+', '+ago(e.t)+'</small></div></li>'; }).join('')+'</ul></div></div></div>';
    return h;
  }

  /* ДЕНЬГИ: по каждой точке, понятными словами */
  function vMoney(){
    var S=DB.sales().filter(inPer), E=DB.exp(), mo=per==='month';
    var rev=sum(S,function(s){ return s.sold; }), er=sum(S,earn), ex=mo?sum(K,function(k){ var e=E[k]; return e.rent+e.staff+e.ads+e.other; }):0, disc=sum(S,function(s){ return s.list-s.sold; });
    var pl={day:'сегодня',week:'за 7 дней',month:'за месяц'}[per];
    var h='<div class="seg" style="max-width:420px">'+[['day','Сегодня'],['week','7 дней'],['month','Месяц']].map(function(p){ return '<button class="'+(per===p[0]?'on':'')+'" data-per="'+p[0]+'">'+p[1]+'</button>'; }).join('')+'</div>'+
      '<div class="nums"><div class="n1 k"><span>Выручка '+pl+'</span><b>'+mln(rev)+'</b><small>все деньги за проданные машины</small></div><div class="n1"><span>Продано машин</span><b>'+S.length+'</b><small>скидки покупателям: '+rub(disc)+'</small></div><div class="n1"><span>Заработали на машинах</span><b>'+mln(er)+'</b><small>продажа минус закупка и ремонт, плюс 2% с комиссии</small></div><div class="n1'+(mo?'':' ')+'"><span>'+(mo?'Чистая прибыль':'Расходы точек')+'</span><b'+(mo&&er-ex<0?' style="color:#a01215"':'')+'>'+(mo?mln(er-ex):'за месяц')+'</b><small>'+(mo?'заработали минус аренда, зарплаты, реклама':'смотрите во вкладке «Месяц»')+'</small></div></div>'+
      '<div class="lots3">'+K.map(function(k){ var a=S.filter(function(s){ return s.lot===k; }), e=E[k], x=e.rent+e.staff+e.ads+e.other, g=sum(a,earn); return '<div class="lc"><h3>'+L[k].name+'</h3><div class="kv2"><span>Выручка</span><b>'+mln(sum(a,function(s){ return s.sold; }))+'</b><span>Продано машин</span><b>'+a.length+'</b><span>Заработали на машинах</span><b>'+mln(g)+'</b>'+(mo?'<span>Расходы точки</span><b>'+mln(x)+'</b><span>Чистая прибыль</span><b'+(g-x<0?' style="color:#a01215"':' style="color:#1f6b44"')+'>'+mln(g-x)+'</b>':'')+'</div></div>'; }).join('')+'</div>'+
      '<div class="pn"><div class="hd"><h2>Каждая продажа</h2><span>'+pl+'</span></div>'+(S.length?S.map(function(s){ var d=s.list-s.sold; return '<div class="rowc" style="grid-template-columns:1fr auto"><div><b>'+esc(s.n)+'</b><small>'+L[s.lot].name+', '+(s.d<1?'сегодня':s.d+' дн. назад')+', покупатель: '+esc(s.src)+'</small><small>Цена '+rub(s.list)+(d>0?', скидка '+rub(d):', без скидки')+(s.own==='own'?(s.buy?', купили за '+rub(s.buy)+(s.cost?', ремонт '+rub(s.cost):''):''):', машина на комиссии')+'</small></div><div style="text-align:right"><div class="p">'+rub(s.sold)+'</div><small style="color:var(--ok)">заработали '+rub(earn(s))+'</small></div></div>'; }).join(''):'<p>За этот период продаж нет.</p>')+'</div>'+
      '<div class="pn"><div class="hd"><h2>Расходы точек за месяц</h2><span>вносите раз в месяц</span></div><p>Нужны, чтобы видеть чистую прибыль каждой точки.</p>'+K.map(function(k){ var e=E[k]; return '<div style="display:grid;gap:6px;padding:10px 0;border-top:1px solid #e6e6ea"><b style="font-weight:400">'+L[k].name+'</b>'+[['rent','Аренда'],['staff','Зарплаты'],['ads','Реклама'],['other','Прочее']].map(function(f){ return '<label class="ein"><span>'+f[1]+'</span><input data-ek="'+k+'" data-ef="'+f[0]+'" inputmode="numeric" value="'+num(e[f[0]])+'" aria-label="'+L[k].name+', '+f[1]+'"></label>'; }).join('')+'</div>'; }).join('')+'</div>';
    return h;
  }

  /* РЕШЕНИЯ */
  function vDec(){
    var o=DB.offers(), s=sells(), q=asks();
    if(!o.length&&!s.length&&!q.length) return '<div class="pn"><h2>Всё решено</h2><p>Новый вопрос придёт в Telegram с кнопками и появится здесь.</p></div>';
    var h='<p class="hint" style="color:var(--l-muted)">Ответить можно здесь или кнопкой прямо в Telegram. Ответ сразу уходит менеджеру нужной точки.</p>';
    if(o.length||s.length) h+='<div class="pn"><div class="hd"><h2>Предлагают купить</h2><span>'+(o.length+s.length)+'</span></div>'+s.map(function(l){ return '<div class="ofr"><div><b style="font-weight:400;font-size:17px">'+esc(l.sell)+'</b><div style="color:var(--l-muted);font-size:14px">'+esc(l.who)+', '+ago(l.min)+'</div></div><div class="kv"><div><span>Просит</span><b>'+(l.want?rub(l.want):'не указал')+'</b></div><div><span>Ближе всего</span><b>'+L[l.lot].name+'</b></div></div>'+btns(l.id)+'</div>'; }).join('')+o.map(function(x){ return '<div class="ofr"><div class="rowc"><div class="im" style="background-image:url(img/cars/'+x.img+'-s.webp)"></div><div><b>'+x.title+'</b><small>'+x.km+'<br>'+x.from+'</small></div></div><div class="kv"><div><span>Просит</span><b>'+rub(x.want)+'</b></div><div><span>Похожие на рынке</span><b>'+rub(x.market)+'</b></div></div><p style="font-size:14.5px;color:var(--l-soft)">Дешевле рынка на <b>'+rub(x.market-x.want)+'</b>. Ближе всего площадка '+L[x.lot].name+'.</p>'+btns(x.id)+'</div>'; }).join('')+'</div>';
    if(q.length) h+='<div class="pn"><div class="hd"><h2>Просят изменить цену</h2><span>'+q.length+'</span></div>'+q.map(function(c){ return '<div class="ofr"><div class="rowc">'+im(c)+'<div><b>'+esc(c.name)+'</b><div class="p">'+rub(c.ask.p)+'<s>'+rub(c.price)+'</s></div><small>'+dz(c.days)+' '+L[c.lot].name+'. '+esc(c.ask.w)+'</small></div></div><div class="acts" style="margin:0"><button class="r" data-y="'+c.id+'">Да, изменить</button><button data-n="'+c.id+'">Нет</button></div></div>'; }).join('')+'</div>';
    return h;
  }
  function btns(id){ return '<div class="acts" style="margin:0"><button class="r" data-d="buy" data-id="'+id+'">Берём</button><button data-d="com" data-id="'+id+'">На комиссию</button><button data-d="no" data-id="'+id+'">Нет</button></div>'; }

  /* МАШИНЫ */
  function vStock(){
    var a=DB.live().filter(function(c){ return fl==='all'||c.lot===fl; }).sort(function(x,y){ return y.days-x.days; });
    var g=[a.filter(function(c){ return c.days<30; }).length,a.filter(function(c){ return c.days>=30&&c.days<45; }).length,a.filter(function(c){ return c.days>=45; }).length], t=a.length||1;
    var own=a.filter(function(c){ return c.own==='own'; }), inv=sum(own,function(c){ return (c.buy||0)+(c.cost||0); });
    return '<div class="nums"><div class="n1 k"><span>Машин на площадках</span><b>'+a.length+'</b><small>на '+mln(sum(a,function(c){ return c.price; }))+' по ценам на сайте</small></div><div class="n1"><span>Ваших денег в машинах</span><b>'+mln(inv)+'</b><small>столько вы заплатили за свои машины, которые ещё не продали</small></div></div>'+
      '<div class="pn"><div class="hd"><h2>Сколько стоят</h2><span>чем дольше стоит, тем больше дешевеет</span></div><div class="br" style="height:12px"><i class="g" style="width:'+g[0]/t*100+'%"></i><i class="y" style="width:'+g[1]/t*100+'%"></i><i class="r" style="width:'+g[2]/t*100+'%"></i></div><p>До 30 дней: '+g[0]+'. От 30 до 44: '+g[1]+'. От 45 дней: '+g[2]+'.</p><button class="btn red wide" id="week">Собрать ролик из машин, которые стоят дольше всех</button></div>'+
      '<div class="pn"><div class="acts" style="margin:0">'+[['all','Все']].concat(K.map(function(k){ return [k,L[k].name]; })).map(function(x){ return '<button class="'+(fl===x[0]?'d':'')+'" data-fl="'+x[0]+'">'+x[1]+'</button>'; }).join('')+'</div><div>'+a.map(function(c){ var in1=(c.buy||0)+(c.cost||0); return '<div class="rowc">'+im(c)+'<div><b>'+esc(c.name)+', '+c.year+'</b><div class="p">'+rub(c.price)+(c.save?'<s>'+rub(c.market)+'</s>':'')+'</div><small>'+dz(c.days)+' '+L[c.lot].name+'</small><small>'+(c.own==='own'?(in1?'Купили за '+rub(in1)+'. Продадите по цене, заработаете '+rub(c.price-in1):'Своя машина'):c.own==='com'?'На комиссии, с продажи вам '+rub(c.price*.02):'Машина партнёра')+'</small>'+(c.days>=30?'<div class="acts"><button data-cut="'+c.id+'">Снизить на 3%</button></div>':'')+'</div></div>'; }).join('')+'</div></div>';
  }
  function week(){
    var a=DB.live().sort(function(x,y){ return y.days-x.days; }).slice(0,4);
    var t='Ролик «Машины недели»\n\nПервая фраза: «Эти четыре машины стоят у меня дольше всех. Сейчас скажу почему, и по какой цене отдам».\n\n'+a.map(function(c,i){ return (i+1)+'. '+c.name+', '+c.year+', '+L[c.lot].name+'. '+rub(c.price)+'. Стоит '+c.days+' '+plural(c.days,'день','дня','дней')+'.'; }).join('\n')+'\n\nПо каждой: один честный минус, один плюс, цена.\nВ конце: «Напишите номер машины, скину фото и адрес».';
    var h=sheet('<h3>Ролик из машин, которые стоят</h3><p>Система взяла 4 машины, которые стоят дольше всех на трёх площадках. Вы снимаете один ролик, и ваши подписчики видят именно их.</p><label class="fld"><textarea id="wk" style="min-height:320px">'+esc(t)+'</textarea></label><button class="btn ink wide" id="wkc">Скопировать план ролика</button>');
    $('#wkc',h).onclick=function(){ copy($('#wk',h).value); };
  }

  /* ПАРТНЁРЫ */
  function vPpl(){
    var due=LUX.agents.filter(function(x){ return x.due&&!DB.s.done['pay-'+x.code]; });
    return '<div class="pn"><div class="hd"><h2>Кто приводит машины</h2><span>'+(due.length?'к выплате '+rub(sum(due,function(x){ return x.due; })):'всё выплачено')+'</span></div><p>Мойки, шиномонтажи и СТО с вашей наклейкой. Платим только за машину, которую купили.</p>'+LUX.agents.map(function(x){ var p=DB.s.done['pay-'+x.code]; return '<div class="ofr"><div style="display:flex;justify-content:space-between;gap:12px"><div><b style="font-weight:400;font-size:16px">'+x.n+'</b><div style="color:var(--l-muted);font-size:14px">'+x.c+', код '+x.code+'</div></div><div style="text-align:right;font-size:14.5px;white-space:nowrap">прислали '+x.sent+'<br>купили '+x.buy+'</div></div>'+(x.due?'<div class="acts" style="margin:0"><button class="'+(p?'':'d')+'" data-pay="'+x.code+'"'+(p?' disabled':'')+'>'+(p?'Выплачено '+rub(x.due):'Отметить выплату '+rub(x.due))+'</button></div>':'')+'</div>'; }).join('')+'<p>Партнёр получает статус в Telegram: «смотрим, купили, выплатили».</p></div>';
  }

  /* TELEGRAM */
  function vBot(){ return '<div class="pn"><div class="hd"><h2>Ваш Telegram</h2><span>бот пишет вам в личку</span></div><p>Сюда приходит всё, что делают менеджеры и партнёры: выставили машину, продали, просят цену, предлагают выкуп. Кнопки работают прямо в чате.</p>'+botView('ali')+'<button class="btn ol" id="sumb">Прислать вечернюю сводку сейчас</button><p class="hint">В рабочей версии сводка приходит сама каждый день в 21:30.</p></div>'; }

  document.addEventListener('click',function(e){
    var b;
    if(b=e.target.closest('[data-t]')) return go(b.dataset.t);
    if(b=e.target.closest('[data-per]')){ per=b.dataset.per; return render(); }
    if(b=e.target.closest('[data-fl]')){ fl=b.dataset.fl; return render(); }
    if(e.target.closest('#week')) return week();
    if(e.target.closest('#sumb')){ ACT.summary(); return; }
    if(b=e.target.closest('[data-d]')) return ACT.decide(b.dataset.id,b.dataset.d);
    if(b=e.target.closest('[data-y]')) return ACT.price(b.dataset.y,true);
    if(b=e.target.closest('[data-n]')) return ACT.price(b.dataset.n,false);
    if(b=e.target.closest('[data-cut]')){ var c=DB.car(b.dataset.cut), np=Math.round(c.price*.97/10000)*10000; DB.patch(c.id,{price:np}); DB.ev(c.lot,'price','Али снизил цену: '+c.name+', '+rub(np)); DB.tg(c.lot,'Али снизил цену: '+c.name+', теперь '+rub(np)+'. На сайте цена уже новая.'); return toast('Новая цена на сайте, менеджер получил сообщение'); }
    if(b=e.target.closest('[data-pay]')) return ACT.pay(b.dataset.pay);
  });
  document.addEventListener('change',function(e){ var i=e.target.closest('[data-ek]'); if(!i) return; var E=DB.exp(); E[i.dataset.ek][i.dataset.ef]=+i.value.replace(/\D/g,'')||0; DB.setExp(E); toast('Сохранено'); });
  $('#rst').onclick=function(){ DB.reset(); location.reload(); };
  window.addEventListener('hashchange',function(){ var h=location.hash.slice(1); if(h&&h!==tab){ tab=h; render(); scrollTo(0,0); } });
  render(); DB.on(render); roles('ali');
  setInterval(function(){ if(tab==='main'&&!$('.sheet')) render(); },60000);
})();
