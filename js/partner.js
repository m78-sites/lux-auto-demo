(function(){
  var A=LUX.agents, cur=0; window.ME=A[0].code; window.openBot=function(){ var b=document.getElementById('pbot'); if(b) b.scrollIntoView(); };
  var ST=[['Toyota Camry, 2021','сегодня','Смотрят',''],['Lada Vesta, 2019','вчера','Купили',5000],['Hyundai Solaris, 2017','4 дня назад','Не подошла',''],['Kia Rio, 2020','неделю назад','Выплатили',10000]];
  function url(a){ return location.href.split(/partner\.html/)[0]+'index.html#m='+a.code; }
  function render(){
    var a=A[cur], paid=DB.s.done['pay-'+a.code], due=paid?0:a.due;
    $('#ttl').textContent=a.n; $('#adr').textContent=a.c+', код '+a.code;
    $('#lsw').innerHTML=A.map(function(x,i){ return '<button class="'+(i===cur?'on':'')+'" data-i="'+i+'" aria-pressed="'+(i===cur)+'">'+x.n.replace(/ «.*/,'')+'</button>'; }).join('');
    $('#body').innerHTML='<div class="nums"><div class="n1 k"><span>К выплате</span><b>'+rub(due)+'</b><small>'+(due?'придёт в день сделки':'всё выплачено')+'</small></div><div class="n1"><span>Уже получили</span><b>'+rub(a.paid+(paid?a.due:0))+'</b><small>за всё время</small></div><div class="n1"><span>Прислали машин</span><b>'+a.sent+'</b><small>по вашему коду</small></div><div class="n1"><span>LUX AUTO купила</span><b>'+a.buy+'</b><small>'+a.buy+' из '+a.sent+'</small></div></div>'+
      '<div class="two-c"><div><div class="pn"><div class="hd"><h2>Машины от вас</h2></div><div>'+ST.map(function(s,i){ var g=s[2]==='Купили'||s[2]==='Выплатили'; return '<div class="ag"><div><b>'+s[0]+'</b><small>'+s[1]+'</small></div><div class="agn"><span class="dz'+(g?'':s[2]==='Смотрят'?' y':s[2]==='Не подошла'?' n':'')+'">'+s[2]+'</span>'+(s[3]?'<div>'+rub(s[3])+'</div>':'')+'</div></div>'; }).join('')+'</div><p>Телефон и фото хозяин машины отправляет сам. Вы чужие номера не собираете.</p></div>'+
      '<div class="pn"><h2>Сколько платят</h2><table class="tbl"><thead><tr><th>Машина за</th><th>Вам</th></tr></thead><tbody><tr><td>до 1 млн ₽</td><td>5 000 ₽</td></tr><tr><td>до 2,5 млн ₽</td><td>10 000 ₽</td></tr><tr><td>дороже</td><td>20 000 ₽</td></tr></tbody></table><p>Только за купленную машину, в день сделки. Суммы предложены, решает Али.</p></div></div>'+
      '<div><div class="pn"><div class="hd"><h2>Наклейка на стену</h2><span>100 × 100 мм</span></div><div class="stick1"><img src="img/lux-light.svg" alt="LUX AUTO" width="120" height="45"><b>Продать машину?</b>'+qr(url(a),150)+'<span>Наведите камеру и пришлите фото</span><small>код '+a.code+'</small></div><button class="btn ink wide" id="prn">Напечатать наклейку</button></div>'+
      '<div class="pn"><div class="hd"><h2>Визитка мастера</h2><span>90 × 50 мм</span></div><div class="vis"><div><img src="img/lux-dark.svg" alt="LUX AUTO" width="130" height="49"><b>Выкуп и комиссия 2%</b><span>Скажите код '+a.code+'</span></div>'+qr(url(a),92)+'</div><p>Мастер отдаёт её клиенту, который думает продавать.</p></div>'+
      '<div class="pn" id="pbot"><div class="hd"><h2>Сообщения в Telegram</h2><span>бот пишет вам</span></div>'+botView(a.code)+'</div><div class="pn"><h2>Что вы получаете кроме денег</h2><ul class="chk">'+['Покупатели LUX AUTO получают карту на первую услугу у вас','Машины площадок на мойку и подготовку, если договоримся об объёме','Имя вашей мастерской в строке «Подготовлено»'].map(function(x){ return '<li>'+ico('check')+'<span>'+x+'</span></li>'; }).join('')+'</ul></div></div></div>';
    $('#prn').onclick=function(){ sheet('<h3 class="noprint">Наклейка</h3><div class="stick1">'+$('.stick1').innerHTML+'</div><button class="btn ink wide noprint" onclick="window.print()">Печать</button>'); };
  }
  document.addEventListener('click',function(e){ var b=e.target.closest('[data-i]'); if(b){ cur=+b.dataset.i; window.ME=A[cur].code; render(); } });
  render(); DB.on(render); roles('par');
})();
