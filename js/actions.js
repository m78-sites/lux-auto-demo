/* Действия, которые можно сделать и в кабинете, и кнопкой прямо в Telegram. После каждого бот пишет тем, кого это касается. */
(function(){
  var L=LUX.lots, A=LUX.agents;
  function agent(code){ return A.filter(function(a){ return a.code===code; })[0]; }
  function fee(p){ return p<=1e6?5000:p<=2.5e6?10000:20000; }
  function offer(id){
    var o=LUX.offers.filter(function(x){ return x.id===id; })[0];
    if(o) return {id:o.id,name:o.title,want:o.want,lot:o.lot,code:o.code,from:o.from};
    var l=DB.s.leads.filter(function(x){ return x.id===id; })[0];
    return l?{id:l.id,name:l.sell,want:l.want,lot:l.lot,code:l.code,from:l.who,tel:l.tel}:null;
  }
  window.ACT={
    fee:fee, agent:agent, offer:offer,
    /* Али: берём / на комиссию / нет */
    decide:function(id,k){
      var o=offer(id); if(!o||DB.s.done[id]) return false;
      DB.done(id,k);
      var w={buy:'берём',com:'на комиссию 2%',no:'не берём'}[k];
      DB.ev(o.lot,k==='no'?'price':'add','Али решил: '+o.name+', '+w);
      DB.tg(o.lot,'Решение Али: '+o.name+' – '+w+'.\n'+(k==='buy'?'Свяжитесь с продавцом и заберите машину. Цена: '+(o.want?rub(o.want):'по договорённости')+'.':k==='com'?'Предложите продавцу оставить машину у нас на комиссию 2%.':'Вежливо откажите продавцу, бот уже подготовил текст.')+(o.tel?'\nWhatsApp продавца: '+o.tel:''),[['Открыть кабинет','manager.html?lot='+o.lot]]);
      if(o.code){ var a=agent(o.code); if(a) DB.tg(o.code,o.name+': '+(k==='buy'?'LUX AUTO покупает машину. Как только сделка пройдёт, выплатим вам '+rub(fee(o.want||0))+'.':k==='com'?'машину взяли на комиссию. Продадим, и вы получите своё.':'машина не подошла. Спасибо, присылайте следующих.')); }
      toast(k==='buy'?'Менеджер '+L[o.lot].name+' получил задание забрать машину':k==='com'?'Менеджеру ушло: предложить комиссию 2%':'Менеджеру ушло: вежливо отказать');
      return true;
    },
    /* Али: снизить цену или нет */
    price:function(carId,yes){
      var c=DB.car(carId); if(!c||!c.ask) return false;
      DB.s.done['p-'+c.id]=yes?'y':'n';
      if(yes){ DB.patch(c.id,{price:c.ask.p,ask:null}); DB.ev(c.lot,'price','Али разрешил: '+c.name+' теперь '+rub(c.ask.p)); }
      else DB.patch(c.id,{ask:null});
      DB.tg(c.lot,'Решение Али по цене: '+c.name+' – '+(yes?'снизить до '+rub(c.ask.p)+'. На сайте цена уже новая.':'оставить '+rub(c.price)+'.'));
      toast(yes?'Цена на сайте уже новая, менеджер получил ответ':'Менеджер получил ответ: цена прежняя');
      return true;
    },
    pay:function(code){ var a=agent(code); if(!a||DB.s.done['pay-'+code]) return false; DB.done('pay-'+code); DB.tg(code,'Выплачено '+rub(a.due)+'. Спасибо за машины!'); toast('Партнёр получил сообщение о выплате'); return true; },
    summary:function(){
      var ss=DB.sales().filter(function(s){ return s.d<1; }), lv=DB.live();
      var t='Итог дня, 21:30\n\n'+Object.keys(L).map(function(k){ var a=ss.filter(function(s){ return s.lot===k; }); return L[k].name+': продано '+a.length+(a.length?' на '+rub(a.reduce(function(x,s){ return x+s.sold; },0)):'')+', в наличии '+lv.filter(function(c){ return c.lot===k; }).length; }).join('\n')+'\n\nВсего за день: '+rub(ss.reduce(function(x,s){ return x+s.sold; },0))+'\nЖдут вашего решения: '+(DB.offers().length+DB.leads().filter(function(l){ return l.sell; }).length+lv.filter(function(c){ return c.ask; }).length);
      DB.tg('ali',t,[['Открыть деньги','ali.html#money']]);
    }
  };
  /* кнопки в «Telegram» */
  window.onTgAct=function(a){
    var p=a.split(':');
    if(p[0]==='d') return ACT.decide(p[1],p[2]);
    if(p[0]==='p') return ACT.price(p[1],p[2]==='y');
    return false;
  };
  /* первые сообщения, чтобы чаты не были пустыми */
  if(!DB.s.done.seed){
    var t0=Date.now();
    DB.s.done.seed=1;
    DB.s.patch.lx570=Object.assign({},DB.s.patch.lx570||{},{ask:{p:4300000,w:'Стоит 38 дней, спрашивают дешевле'}});
    var M=[
      ['ali','Итог вчерашнего дня, 21:30\n\nКизилюрт: продано 1 на 4 100 000 ₽\nМахачкала: продано 0\nХасавюрт: продано 0\n\nЖдут вашего решения: 4',[['Открыть деньги','ali.html#money']],900],
      ['ali','Хасавюрт просит снизить цену\nLexus LX 570, 2013: 4 430 000 ₽ → 4 300 000 ₽\nСтоит 38 дней, спрашивают дешевле',[['Да, снизить','p:lx570:y'],['Нет','p:lx570:n'],['Подробнее','ali.html#dec']],120],
      ['ali','Предлагают купить машину\nToyota Camry, 2021, 76 000 км\nПросит 2 350 000 ₽, рынок около 2 850 000 ₽\nПрислал: шиномонтаж «Пит-стоп», Кизилюрт',[['Берём','d:o1:buy'],['На комиссию','d:o1:com'],['Нет','d:o1:no'],['Подробнее','ali.html#dec']],95],
      ['ali','Предлагают купить машину\nKia Optima, 2018, 141 000 км\nПросит 1 350 000 ₽, рынок около 1 640 000 ₽\nПришло с сайта, форма «Продать»',[['Берём','d:o2:buy'],['На комиссию','d:o2:com'],['Нет','d:o2:no'],['Подробнее','ali.html#dec']],60],
      ['ali','Предлагают купить машину\nBMW 5 серии, 2021, 90 000 км\nПросит 3 700 000 ₽, рынок около 3 900 000 ₽\nПрислал: детейлинг «Глянец», Махачкала',[['Берём','d:o3:buy'],['На комиссию','d:o3:com'],['Нет','d:o3:no'],['Подробнее','ali.html#dec']],30],
      ['ali','Хасавюрт: выставлена Changan UNI-Z, 2026\nЦена 1 400 000 ₽, закупка 1 300 000 ₽',[['Карточка','index.html#car=uniz']],8],
      ['kiz','Доброе утро! Сегодня на площадке 12 машин.\nДольше всех стоит BMW X7 M50d: 63 дня. Али может попросить про неё ролик.',[],180],
      ['mhk','Доброе утро! Сегодня на площадке 7 машин.\nДольше всех стоит Porsche Cayenne: 41 день.',[],175],
      ['has','Ваш запрос отправлен Али: Lexus LX 570, цена 4 300 000 ₽. Ответ придёт сюда.',[],119],
      ['BL-01','Машину по вашему коду BL-01 купили: Kia Sportage, 2024. Выплата 5 000 ₽ в день сделки.',[],2880]
    ];
    var y=new Date(t0); y.setDate(y.getDate()-1); y.setHours(21,30,0,0);
    M.forEach(function(m){ DB.s.tg.push({id:'s'+m[3],to:m[0],text:m[1],btn:m[2],ref:'',at:m[3]===900?+y:t0-m[3]*60000}); });
    DB.s.tg.sort(function(a,b){ return b.at-a.at; });
    try{ localStorage.setItem('lux-demo-2',JSON.stringify(DB.s)); }catch(e){}
  }
})();
