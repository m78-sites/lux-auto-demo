(function(){
  var L=LUX.lots, K=Object.keys(L), tab=location.hash.slice(1)||'now', fl='all', ans='';
  var MON=LUX.month;
  function live(){ return DB.live(); }
  function sum(a,f){ return a.reduce(function(s,x){ return s+(f(x)||0); },0); }
  function own(a){ return a.filter(function(c){ return c.own==='own'; }); }
  function money(a){ return sum(own(a),function(c){ return (c.buy||0)+(c.cost||0); }); }
  function profit(c){ return c.own==='own'?c.sold-(c.buy||0)-(c.cost||0):c.own==='com'?Math.round(c.sold*.02):0; }
  function avg(a){ return a.length?Math.round(sum(a,function(c){ return c.days; })/a.length):0; }
  function dz(d){ return '<span class="dz '+(d>=45?'r':d>=30?'y':'')+'">'+(d?d+' '+plural(d,'день','дня','дней'):'сегодня')+'</span>'; }
  function newSold(){ return DB.sold().filter(function(c){ return c.soldAgo===0; }); }
  function asks(){ return live().filter(function(c){ return c.ask; }); }
  function sells(){ return DB.leads().filter(function(l){ return l.sell; }); }
  function decN(){ return DB.offers().length+asks().length+sells().length; }
  function im(c){ return '<div class="im" style="background-image:url(\''+img(c)+'\')"></div>'; }

  function render(){
    var d=new Date(), n=decN();
    $('#dt').textContent=d.toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});
    $('#tabs').innerHTML=[['now','Сейчас'],['dec','Решения',n],['stock','Склад'],['cash','Деньги'],['ppl','Люди'],['sum','Сводка']].map(function(t){ return '<button class="'+(t[0]===tab?'on':'')+'" data-t="'+t[0]+'">'+t[1]+(t[2]?'<em>'+t[2]+'</em>':'')+'</button>'; }).join('');
    $('#body').innerHTML=({now:vNow,dec:vDec,stock:vStock,cash:vCash,ppl:vPpl,sum:vSum}[tab]||vNow)();
  }

  function vNow(){
    var a=live(), st=a.filter(function(c){ return c.days>=45; }), ns=newSold(), n=decN();
    var h='<div class="nums"><div class="n1 k"><span>Денег стоит в своих машинах</span><b>'+mln(money(a))+'</b><small>'+own(a).length+' своих из '+a.length+'</small></div><div class="n1"><span>Продано сегодня</span><b>'+ns.length+'</b><small>'+(ns.length?rub(sum(ns,function(c){ return c.sold; })):'вчера: 1')+'</small></div><div class="n1"><span>Обращений ждут ответа</span><b>'+DB.leads().length+'</b><small>'+LUX.today.leads+' за сегодня</small></div><div class="n1"><span>Стоят дольше 45 дней</span><b'+(st.length?' style="color:#b51417"':'')+'>'+st.length+'</b><small>'+(st.length?mln(sum(st,function(c){ return c.price; }))+' по ценам':'всё движется')+'</small></div></div>';
    if(n) h+='<button class="addb" data-t="dec" style="background:var(--ink);grid-template-columns:1fr auto"><span><b>'+n+' '+plural(n,'вопрос ждёт','вопроса ждут','вопросов ждут')+' вас</b><span style="color:#b5b9c0">Выкуп и снижение цены. Ответ одним нажатием</span></span>'+ico('right')+'</button>';
    var mx=Math.max.apply(0,K.map(function(k){ return MON[k].sold+ns.filter(function(c){ return c.lot===k; }).length; }));
    h+='<div class="two-c"><div><div class="pn"><div class="hd"><h2>Три площадки</h2><span>за месяц</span></div><div class="cmpl">'+K.map(function(k){ var m=a.filter(function(c){ return c.lot===k; }), s=MON[k].sold+ns.filter(function(c){ return c.lot===k; }).length; return '<div class="l"><div><b>'+L[k].name+'</b><span>продано '+s+'</span></div><div class="br"><i style="width:'+s/mx*100+'%"></i></div><span>'+m.length+' '+plural(m.length,'машина','машины','машин')+', стоят в среднем '+avg(m)+' '+plural(avg(m),'день','дня','дней')+', отвечают за '+MON[k].resp+' мин</span></div>'; }).join('')+'</div></div>'+
      '<div class="pn"><h2>Спросить</h2><p>В рабочей версии можно голосом. В демо нажмите на вопрос.</p><div class="acts" style="margin:0">'+['Что стоит дольше месяца?','Какая точка продаёт лучше?','Кто приводит машины?','Что приносит комиссия?'].map(function(q,i){ return '<button data-q="'+i+'">'+q+'</button>'; }).join('')+'</div>'+(ans?'<div class="ai"><small>Ответ по вашей базе</small>'+ans+'</div>':'')+'</div></div>'+
      '<div><div class="pn"><div class="hd"><h2>Лента</h2><span>обновляется сама</span></div><ul class="feed">'+DB.events().slice(0,9).map(function(e){ return '<li class="'+e.k+(e.fresh?' fresh':'')+'"><div>'+esc(e.x)+'<small>'+L[e.lot].name+', '+ago(e.t)+'</small></div></li>'; }).join('')+'</ul></div>'+
      '<div class="pn"><div class="hd"><h2>Камеры</h2><span>если поставите</span></div><div class="cams">'+K.map(function(k){ return '<div><img src="img/'+L[k].photo+'.webp" alt="Площадка '+L[k].name+'"><span>'+L[k].name+'</span></div>'; }).join('')+'</div><p>Здесь фото. Подключим камеры площадок, и будет живая картинка.</p></div></div></div>';
    return h;
  }
  function answer(i){
    var a=live(), ns=newSold();
    if(i==0){ var o=a.filter(function(c){ return c.days>=30; }).sort(function(x,y){ return y.days-x.days; }); return o.length+' '+plural(o.length,'машина','машины','машин')+': '+o.map(function(c){ return esc(c.name)+' ('+c.days+' дн., '+L[c.lot].name+')'; }).join(', ')+'. Вместе они стоят '+mln(sum(o,function(c){ return c.price; }))+'.'; }
    if(i==1){ var b=K.slice().sort(function(x,y){ return MON[y].sold-MON[x].sold; })[0]; return L[b].name+': '+MON[b].sold+' продаж за месяц, отвечает за '+MON[b].resp+' мин. Быстрее всех там уходят машины до 2 млн.'; }
    if(i==2){ var g=LUX.agents.slice().sort(function(x,y){ return y.buy-x.buy; }); return g.map(function(x){ return x.n+': прислали '+x.sent+', купили '+x.buy; }).join('. ')+'.'; }
    var cm=a.filter(function(c){ return c.own==='com'; }); return 'На комиссии '+cm.length+' '+plural(cm.length,'машина','машины','машин')+' на '+mln(sum(cm,function(c){ return c.price; }))+'. Если продать все, 2% дадут '+rub(sum(cm,function(c){ return c.price*.02; }))+'. Своих денег в них нет.';
  }

  function vDec(){
    var o=DB.offers(), q=asks(), s=sells();
    if(!o.length&&!q.length&&!s.length) return '<div class="pn"><h2>Всё решено</h2><p>Новый вопрос появится здесь и придёт в Telegram с кнопками.</p></div>';
    var h='';
    if(o.length||s.length) h+='<div class="pn"><div class="hd"><h2>Предлагают купить</h2><span>'+(o.length+s.length)+'</span></div>'+s.map(function(l){ return '<div class="ofr"><div><b style="font-weight:500;font-size:17px">'+esc(l.sell)+'</b><div style="color:var(--inkm);font-size:14.5px">'+esc(l.who)+', '+ago(l.min)+'</div></div><div class="kv"><div><span>Просит</span><b>'+(l.want?rub(l.want):'не указал')+'</b></div><div><span>Фото</span><b>смотрит менеджер</b></div></div>'+btns(l.id)+'</div>'; }).join('')+o.map(function(x){ return '<div class="ofr"><div class="rowc"><div class="im" style="background-image:url(img/cars/'+x.img+'-s.webp)"></div><div><b>'+x.title+'</b><small>'+x.km+'<br>'+x.from+(x.code?', код '+x.code:'')+'</small></div></div><div class="kv"><div><span>Просит</span><b>'+rub(x.want)+'</b></div><div><span>Рынок</span><b>'+rub(x.market)+'</b></div></div><p>Разница с рынком <b style="color:var(--ink);font-weight:500">'+rub(x.market-x.want)+'</b>. Ближе всего площадка '+L[x.lot].name+'.</p>'+btns(x.id)+'</div>'; }).join('')+'</div>';
    if(q.length) h+='<div class="pn"><div class="hd"><h2>Просят снизить цену</h2><span>'+q.length+'</span></div>'+q.map(function(c){ return '<div class="ofr"><div class="rowc">'+im(c)+'<div><b>'+esc(c.name)+'</b><div class="p">'+rub(c.ask.p)+'<s>'+rub(c.price)+'</s></div><small>'+dz(c.days)+' '+L[c.lot].name+'. '+esc(c.ask.w)+'</small></div></div><div class="acts" style="margin:0"><button class="r" data-y="'+c.id+'">Да, снизить</button><button data-n="'+c.id+'">Нет</button></div></div>'; }).join('')+'</div>';
    return h;
  }
  function btns(id){ return '<div class="acts" style="margin:0"><button class="r" data-d="buy" data-id="'+id+'">Берём</button><button data-d="com" data-id="'+id+'">На комиссию</button><button data-d="no" data-id="'+id+'">Нет</button></div>'; }

  function vStock(){
    var a=live().filter(function(c){ return fl==='all'||c.lot===fl; }).sort(function(x,y){ return y.days-x.days; });
    var g=[a.filter(function(c){ return c.days<30; }).length,a.filter(function(c){ return c.days>=30&&c.days<45; }).length,a.filter(function(c){ return c.days>=45; }).length], t=a.length||1;
    return '<div class="pn"><div class="hd"><h2>Сколько стоят</h2><span>'+a.length+' '+plural(a.length,'машина','машины','машин')+'</span></div><div class="br" style="height:14px"><i style="width:'+g[0]/t*100+'%;background:var(--ok)"></i><i class="y" style="width:'+g[1]/t*100+'%"></i><i class="r" style="width:'+g[2]/t*100+'%"></i></div><div class="lgd"><span><i style="background:var(--ok);border:0"></i>до 30 дней: '+g[0]+'</span><span><i style="background:#e0a02f;border:0"></i>30–44: '+g[1]+'</span><span><i style="background:var(--redb);border:0"></i>от 45: '+g[2]+'</span></div><button class="btn red wide" id="week">Собрать «Машины недели» для ролика</button></div>'+
      '<div class="pn"><div class="acts" style="margin:0">'+[['all','Все']].concat(K.map(function(k){ return [k,L[k].name]; })).map(function(x){ return '<button class="'+(fl===x[0]?'d':'')+'" data-fl="'+x[0]+'">'+x[1]+'</button>'; }).join('')+'</div><div>'+a.map(function(c){ var in1=(c.buy||0)+(c.cost||0); return '<div class="rowc">'+im(c)+'<div><b>'+esc(c.name)+', '+c.year+'</b><div class="p">'+rub(c.price)+(c.save?'<s>'+rub(c.market)+'</s>':'')+'</div><small>'+dz(c.days)+' '+L[c.lot].name+', '+c.leads+' обр., '+c.shows+' '+plural(c.shows,'показ','показа','показов')+'<br>'+(c.own==='own'&&in1?'Вложено '+rub(in1)+', останется '+rub(c.price-in1):c.own==='com'?'Комиссия 2%: '+rub(c.price*.02):c.own==='par'?'Машина партнёра':'Закупку не внесли')+'</small>'+(c.days>=30?'<div class="acts"><button data-cut="'+c.id+'">Снизить на 3%</button><button data-mv="'+c.id+'">Перевезти</button></div>':'')+'</div></div>'; }).join('')+'</div></div>';
  }
  function week(){
    var a=live().sort(function(x,y){ return y.days-x.days; }).slice(0,4);
    var t='Ролик «Машины недели»\n\nПервая фраза: «Эти четыре машины стоят у меня дольше всех. Сейчас скажу почему, и по какой цене отдам».\n\n'+a.map(function(c,i){ return (i+1)+'. '+c.name+', '+c.year+', '+L[c.lot].name+'. '+rub(c.price)+'. Стоит '+c.days+' дней.'; }).join('\n')+'\n\nПо каждой: один честный минус, один плюс, цена.\nВ конце: «Напишите под видео номер машины, скину фото и адрес».';
    var h=sheet('<h3>Машины недели</h3><p>Система взяла 4 машины, которые стоят дольше всех на трёх площадках. Вы снимаете один ролик, и ваше лицо продаёт то, что застряло.</p><label class="fld"><textarea id="wk" style="min-height:330px">'+esc(t)+'</textarea></label><button class="btn ink wide" id="wkc">Скопировать план ролика</button>');
    $('#wkc',h).onclick=function(){ copy($('#wk',h).value); };
  }

  function vCash(){
    var a=live(), o=own(a), in1=money(a), pot=sum(o,function(c){ return c.price; })-in1, s=DB.sold();
    return '<div class="nums"><div class="n1 k"><span>Вложено в свои машины</span><b>'+mln(in1)+'</b><small>'+o.length+' '+plural(o.length,'машина','машины','машин')+'</small></div><div class="n1"><span>Останется, если продать по цене</span><b>'+mln(pot)+'</b><small>до вычета расходов точек</small></div><div class="n1"><span>Чужих машин на комиссии</span><b>'+a.filter(function(c){ return c.own==='com'; }).length+'</b><small>без ваших денег</small></div><div class="n1"><span>2% с них</span><b>'+mln(sum(a.filter(function(c){ return c.own==='com'; }),function(c){ return c.price*.02; }))+'</b><small>когда продадутся</small></div></div>'+
      '<div class="pn"><div class="hd"><h2>Последние продажи</h2><span>цена, скидка, остаток</span></div><table class="tbl"><thead><tr><th>Машина</th><th>Продали</th><th>Осталось вам</th></tr></thead><tbody>'+s.map(function(c){ var d=c.price-c.sold; return '<tr><td>'+esc(c.name)+'<br><small style="color:var(--inkm)">'+L[c.lot].name+', '+esc(c.src||'')+'</small></td><td><span class="nb">'+rub(c.sold)+'</span><br><small style="color:var(--inkm)">'+(d>0?'скидка '+rub(d):'без скидки')+'</small></td><td>'+(c.own==='own'&&!c.buy?'нет закупки':rub(profit(c)))+'</td></tr>'; }).join('')+'</tbody></table><p>Менеджер отметил продажу и приложил фото договора. Скидка видна сразу, без звонка.</p></div>'+
      '<div class="pn"><div class="hd"><h2>Где застряли деньги</h2><span>свои машины</span></div><div class="cmpl">'+K.map(function(k){ var m=money(a.filter(function(c){ return c.lot===k; })), z=money(a.filter(function(c){ return c.lot===k&&c.days>=30; })); return '<div class="l"><div><b>'+L[k].name+'</b><span>'+mln(m)+'</span></div><div class="br"><i style="width:'+(in1?(m-z)/in1*100:0)+'%"></i><i class="r" style="width:'+(in1?z/in1*100:0)+'%"></i></div><span>'+(z?mln(z)+' стоит дольше месяца':'ничего не застряло')+'</span></div>'; }).join('')+'</div></div>';
  }

  function vPpl(){
    var due=LUX.agents.filter(function(x){ return x.due&&!DB.s.done['pay-'+x.code]; });
    return '<div class="pn"><div class="hd"><h2>Партнёры приводят машины</h2><span>'+(due.length?'к выплате '+rub(sum(due,function(x){ return x.due; })):'всё выплачено')+'</span></div>'+LUX.agents.map(function(x){ var p=DB.s.done['pay-'+x.code]; return '<div class="ofr"><div style="display:flex;justify-content:space-between;gap:12px"><div><b style="font-weight:500;font-size:16.5px">'+x.n+'</b><div style="color:var(--inkm);font-size:14.5px">'+x.c+', код '+x.code+'</div></div><div style="text-align:right;font-size:15px;white-space:nowrap">прислали '+x.sent+'<br>купили '+x.buy+'</div></div>'+(x.due?'<div class="acts" style="margin:0"><button class="'+(p?'':'d')+'" data-pay="'+x.code+'"'+(p?' disabled':'')+'>'+(p?'Выплачено '+rub(x.due):'Отметить выплату '+rub(x.due))+'</button></div>':'')+'</div>'; }).join('')+'<p>Мастер видит тот же статус у себя: «смотрим, купили, выплатили».</p></div>'+
      '<div class="pn"><div class="hd"><h2>Площадки за месяц</h2><span>ответы и показы</span></div><table class="tbl"><thead><tr><th>Точка</th><th>Обращений</th><th>Ответ</th><th>Показов</th><th>Продано</th></tr></thead><tbody>'+K.map(function(k){ return '<tr><td>'+L[k].name+'</td><td>'+MON[k].leads+'</td><td class="nb">'+MON[k].resp+' мин</td><td>'+MON[k].shows+'</td><td>'+MON[k].sold+'</td></tr>'; }).join('')+'</tbody></table></div>';
  }

  function vSum(){
    var a=live(), ns=newSold(), old=a.filter(function(c){ return c.days>=45; }), add=DB.s.add.length+1, n=decN();
    var t='LUX AUTO, итог дня\n\nПродано: '+ns.length+(ns.length?' на '+rub(sum(ns,function(c){ return c.sold; })):'')+'\nНовых машин: '+add+'\nОбращений: '+LUX.today.leads+', без ответа '+DB.leads().length+'\nПоказов: '+(LUX.today.shows+DB.s.ev.filter(function(e){ return e.k==='show'; }).length)+'\n\n'+K.map(function(k){ return L[k].name+': '+a.filter(function(c){ return c.lot===k; }).length+' на площадке, обход '+(DB.s.done['walk-'+k]||k!=='has'?'сделан':'не сделан'); }).join('\n')+'\n\nСтоят дольше 45 дней: '+old.length+(old.length?'\n'+old.map(function(c){ return c.name+', '+c.days+' дн.'; }).join('\n'):'')+(n?'\n\nЖдут вашего решения: '+n:'');
    return '<div class="pn"><div class="hd"><h2>Вечерняя сводка</h2><span>каждый день в 21:30</span></div><p>Приходит сама в Telegram или WhatsApp. Открывать ничего не нужно.</p><div class="tg"><div>'+esc(t)+'<small>21:30</small></div></div></div>'+
      '<div class="pn"><h2>Сразу, не дожидаясь вечера</h2><div class="todo">'+['Продана машина: сумма и скидка','Предлагают выкуп ниже рынка','Обращение без ответа дольше 15 минут','Машина не прошла утренний обход','Плохой отзыв на картах'].map(function(x){ return '<button class="ok" type="button" style="cursor:default"><span>'+x+'</span>'+ico('check')+'</button>'; }).join('')+'</div></div>';
  }

  document.addEventListener('click',function(e){
    var b;
    if(b=e.target.closest('[data-t]')){ tab=b.dataset.t; history.replaceState(null,'','#'+tab); render(); scrollTo(0,Math.min(scrollY,$('.tabs').offsetTop)); return; }
    if(b=e.target.closest('[data-q]')){ ans=answer(b.dataset.q); return render(); }
    if(b=e.target.closest('[data-fl]')){ fl=b.dataset.fl; return render(); }
    if(e.target.closest('#week')) return week();
    if(b=e.target.closest('[data-d]')){
      var id=b.dataset.id, o=LUX.offers.filter(function(x){ return x.id===id; })[0], l=DB.leads().filter(function(x){ return x.id===id; })[0], nm=o?o.title:l?l.sell:'', k=b.dataset.d, lt=o?o.lot:l?l.lot:'kiz';
      DB.done(id,k); DB.ev(lt,k==='no'?'price':'add','Али решил: '+nm+', '+(k==='buy'?'берём':k==='com'?'на комиссию':'не берём')); toast(k==='buy'?'Менеджер '+L[lt].name+' получил задание забрать машину':k==='com'?'Продавцу ушло предложение: комиссия 2%':'Продавцу ушёл вежливый отказ'); return;
    }
    if(b=e.target.closest('[data-y]')){ var c=DB.car(b.dataset.y), p=c.ask.p; DB.patch(c.id,{price:p,ask:null}); DB.ev(c.lot,'price','Али разрешил: '+c.name+' теперь '+rub(p)); return toast('Цена уже изменилась на сайте'); }
    if(b=e.target.closest('[data-n]')){ var c2=DB.car(b.dataset.n); DB.patch(c2.id,{ask:null}); return toast('Цена остаётся прежней'); }
    if(b=e.target.closest('[data-cut]')){ var c3=DB.car(b.dataset.cut), np=Math.round(c3.price*.97/10000)*10000; DB.patch(c3.id,{price:np}); DB.ev(c3.lot,'price','Али снизил цену: '+c3.name+', '+rub(np)); return toast('Новая цена на сайте: '+rub(np)); }
    if(b=e.target.closest('[data-mv]')){ var c4=DB.car(b.dataset.mv), h=sheet('<h3>Перевезти '+esc(c4.name)+'</h3><p>Сейчас стоит: '+L[c4.lot].name+', '+c4.days+' дней.</p><div class="todo">'+K.filter(function(k){ return k!==c4.lot; }).map(function(k){ return '<button data-to="'+k+'"><span>'+L[k].name+'</span>'+ico('right')+'</button>'; }).join('')+'</div>'); $$('[data-to]',h).forEach(function(x){ x.onclick=function(){ DB.patch(c4.id,{lot:x.dataset.to}); DB.ev(x.dataset.to,'show',c4.name+' переезжает: '+L[c4.lot].name+' → '+L[x.dataset.to].name); closeSheet(); toast('Обе площадки получили задание'); }; }); return; }
    if(b=e.target.closest('[data-pay]')){ DB.done('pay-'+b.dataset.pay); toast('Партнёр видит: выплачено'); }
  });
  $('#rst').onclick=function(){ DB.reset(); ans=''; toast('Демо вернулось к началу'); };
  if(!DB.car('lx570').ask && !DB.s.done.seedask && DB.car('lx570').price===4430000){ DB.s.patch.lx570=Object.assign({},DB.s.patch.lx570||{},{ask:{p:4300000,w:'Стоит 38 дней, спрашивают дешевле'}}); DB.done('seedask'); }
  render(); DB.on(render); roles('ali');
  setInterval(function(){ if(tab==='now'&&!$('.sheet')) render(); },60000);
})();
