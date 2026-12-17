/* Демо LUX AUTO. Фото – из роликов площадок. Цены с rp:1 взяты с обложек роликов, остальное заполнено для примера. */
window.LUX = {
  lots: {
    kiz: {name:'Кизилюрт', addr:'Нижний Чирюрт, трасса Р-217', tel:'79286811137', telv:'+7 928 681-11-37', photo:'lot-kiz', map:'https://yandex.ru/maps/?text=' + encodeURIComponent('Lux Avto Нижний Чирюрт')},
    mhk: {name:'Махачкала', addr:'ул. Коркмасова, 108', tel:'79882950777', telv:'+7 988 295-07-77', photo:'lot-mhk', map:'https://yandex.ru/maps/?text=' + encodeURIComponent('Махачкала, улица Коркмасова, 108')},
    has: {name:'Хасавюрт', addr:'Махачкалинское шоссе, 110', tel:'79342222242', telv:'+7 934 222-22-42', photo:'lot-has', map:'https://yandex.ru/maps/?text=' + encodeURIComponent('Хасавюрт, Махачкалинское шоссе, 110')}
  },
  acc: {
    rf:  ['Учёт РФ', 'Машина стоит на учёте в России. Переоформляете в ГАИ по обычному договору.'],
    tpo: ['ТПО', 'Машину ввёз частник и оплатил таможню как физлицо. До сделки показываем дату ТПО и сумму утильсбора. Если сбор льготный, скажем, с какого числа машину можно переоформить без доплаты.'],
    gtd: ['ГТД', 'Машину растаможила компания. До сделки показываем декларацию, сумму утильсбора и действующий электронный ПТС.'],
    kg:  ['Номера Кыргызстана', 'Машина пока стоит на учёте в Кыргызстане. Постановка на учёт в России оплачивается отдельно. Сумму и срок называем до сделки, не после.']
  },
  cars: [
    {id:'g400', brand:'Mercedes-Benz', model:'G 400 d', year:2021, km:15000, eng:'3.0 дизель, 330 л.с.', price:12700000, rp:1, lot:'kiz', own:'own', days:6, leads:31, shows:4, acc:'rf', body:'Внедорожник', hot:1},
    {id:'x7r', brand:'BMW', model:'X7 рестайлинг', year:2024, km:21000, eng:'3.0 дизель, 340 л.с.', price:12000000, rp:1, lot:'kiz', own:'com', days:11, leads:18, shows:2, acc:'rf', body:'Внедорожник', hot:1},
    {id:'rr', brand:'Land Rover', model:'Range Rover 5.0', year:2019, km:35000, eng:'5.0 бензин, 510 л.с.', price:7950000, rp:1, lot:'kiz', own:'own', days:9, leads:22, shows:3, acc:'rf', body:'Внедорожник', hot:1},
    {id:'s450', brand:'Mercedes-Benz', model:'S 450 Long W223', year:2020, km:120000, eng:'3.0 бензин, 367 л.с.', price:6800000, rp:1, lot:'mhk', own:'own', days:14, leads:27, shows:5, acc:'rf', body:'Седан', hot:1},
    {id:'glc', brand:'Mercedes-Benz', model:'GLC 250 Coupe', year:2017, km:98000, eng:'2.0 бензин, 211 л.с.', price:2650000, rp:1, lot:'kiz', own:'own', days:3, leads:24, shows:3, acc:'rf', body:'Кроссовер', hot:1, more:['glc-2','glc-3']},
    {id:'yu7', brand:'Xiaomi', model:'YU7', year:2025, km:4000, eng:'электро, 690 л.с.', price:4200000, rp:1, lot:'kiz', own:'par', days:8, leads:35, shows:4, acc:'kg', body:'Кроссовер', china:1, hot:1},
    {id:'l6', brand:'Li Auto', model:'L6 Pro', year:2025, km:46000, eng:'гибрид, 408 л.с.', price:2950000, rp:1, lot:'kiz', own:'own', days:12, leads:29, shows:4, acc:'kg', body:'Кроссовер', china:1, hot:1},
    {id:'bmw5', brand:'BMW', model:'5 серии', year:2022, km:64000, eng:'2.0 бензин, 184 л.с.', price:3850000, rp:1, lot:'kiz', own:'com', days:19, leads:16, shows:2, acc:'rf', body:'Седан'},
    {id:'w212', brand:'Mercedes-Benz', model:'E-класс W212', year:2013, km:176000, eng:'2.0 бензин, 211 л.с.', price:1950000, rp:1, lot:'kiz', own:'own', days:34, leads:12, shows:2, acc:'rf', body:'Седан'},
    {id:'macan', brand:'Porsche', model:'Macan', year:2017, km:112000, eng:'2.0 бензин, 252 л.с.', price:2400000, rp:1, lot:'kiz', own:'own', days:27, leads:14, shows:1, acc:'rf', body:'Кроссовер'},
    {id:'atlas', brand:'Geely', model:'Atlas', year:2026, km:900, eng:'2.0 бензин, 238 л.с.', price:1960000, rp:1, lot:'kiz', own:'par', days:5, leads:21, shows:2, acc:'kg', body:'Кроссовер', china:1},
    {id:'optima', brand:'Kia', model:'Optima', year:2019, km:134000, eng:'2.0 бензин, 150 л.с.', price:1700000, rp:1, lot:'kiz', own:'own', days:47, leads:7, shows:1, acc:'rf', body:'Седан'},
    {id:'x7m50', brand:'BMW', model:'X7 M50d', year:2020, km:118000, eng:'3.0 дизель, 400 л.с.', price:4950000, rp:1, lot:'kiz', own:'own', days:63, leads:9, shows:2, acc:'rf', body:'Внедорожник'},
    {id:'camry', brand:'Toyota', model:'Camry XV70', year:2020, km:88000, eng:'2.5 бензин, 181 л.с.', price:2800000, rp:1, lot:'has', own:'own', days:10, leads:26, shows:4, acc:'rf', body:'Седан'},
    {id:'uniz', brand:'Changan', model:'UNI-Z', year:2026, km:600, eng:'1.5 бензин, 188 л.с.', price:1400000, rp:1, lot:'has', own:'own', days:4, leads:38, shows:6, acc:'kg', body:'Кроссовер', china:1, hot:1, more:['uniz-2']},
    {id:'aion', brand:'GAC', model:'Aion i60 Max', year:2025, km:2000, eng:'гибрид', price:1950000, rp:1, lot:'has', own:'par', days:16, leads:17, shows:2, acc:'tpo', body:'Кроссовер', china:1},
    {id:'lx570', brand:'Lexus', model:'LX 570', year:2013, km:189000, eng:'5.7 бензин, 367 л.с.', price:4430000, rp:1, lot:'has', own:'com', days:38, leads:11, shows:2, acc:'rf', body:'Внедорожник'},
    {id:'s580', brand:'Mercedes-Benz', model:'S 580 Long', year:2022, km:39000, eng:'4.0 бензин, 503 л.с.', price:11890000, rp:1, lot:'has', own:'com', days:52, leads:8, shows:1, acc:'rf', body:'Седан'},
    {id:'niva', brand:'Lada', model:'Niva Legend', year:2023, km:31000, eng:'1.7 бензин, 83 л.с.', price:720000, lot:'has', own:'own', days:7, leads:19, shows:3, acc:'rf', body:'Внедорожник'},
    {id:'gls', brand:'Mercedes-Benz', model:'GLS 63 AMG', year:2019, km:74000, eng:'4.0 бензин, 612 л.с.', price:10900000, lot:'mhk', own:'com', days:21, leads:13, shows:1, acc:'rf', body:'Внедорожник'},
    {id:'lc300', brand:'Toyota', model:'Land Cruiser 300', year:2021, km:68000, eng:'3.5 бензин, 415 л.с.', price:7200000, lot:'mhk', own:'own', days:13, leads:23, shows:3, acc:'rf', body:'Внедорожник'},
    {id:'bmw3', brand:'BMW', model:'3 серии', year:2023, km:42000, eng:'2.0 бензин, 184 л.с.', price:2790000, lot:'mhk', own:'own', days:18, leads:15, shows:2, acc:'rf', body:'Седан'},
    {id:'cayenne', brand:'Porsche', model:'Cayenne', year:2016, km:139000, eng:'3.6 бензин, 300 л.с.', price:2950000, lot:'mhk', own:'own', days:41, leads:10, shows:1, acc:'rf', body:'Внедорожник'},
    {id:'elantra', brand:'Hyundai', model:'Elantra', year:2024, km:17000, eng:'1.5 бензин, 115 л.с.', price:1420000, lot:'mhk', own:'par', days:9, leads:20, shows:3, acc:'tpo', body:'Седан'},
    {id:'amg', brand:'Mercedes-Benz', model:'AMG GT 4-door', year:2019, km:51000, eng:'4.0 бензин, 639 л.с.', price:9900000, lot:'mhk', own:'com', days:29, leads:17, shows:2, acc:'rf', body:'Седан'},
    {id:'w222', brand:'Mercedes-Benz', model:'S 500 W222', year:2014, km:148000, eng:'4.7 бензин, 455 л.с.', price:4200000, rp:1, lot:'kiz', own:'own', sold:4100000, soldAgo:1, days:17, leads:14, shows:3, acc:'rf', body:'Седан', src:'Instagram'},
    {id:'cs75', brand:'Changan', model:'CS75 Plus Max', year:2025, km:8000, eng:'2.0 бензин, 233 л.с.', price:1470000, rp:1, lot:'has', own:'own', sold:1470000, soldAgo:2, days:3, leads:33, shows:5, acc:'kg', body:'Кроссовер', china:1, src:'WhatsApp'},
    {id:'sportage', brand:'Kia', model:'Sportage', year:2024, km:24000, eng:'2.0 бензин, 150 л.с.', price:2590000, rp:1, lot:'has', own:'com', sold:2560000, soldAgo:4, days:9, leads:18, shows:2, acc:'rf', body:'Кроссовер', src:'Мойка «Блеск»'}
  ],
  /* средняя цена по объявлениям; заполняет скрипт */
  market: {"glc": [3020000, 23], "g400": [14000000, 7], "x7r": [13000000, 3], "x7m50": [7990000, 3], "optima": [1850000, 9], "macan": [2725000, 4], "niva": [810000, 9], "bmw3": [3000000, 3], "camry": [2740000, 4], "lx570": [4250000, 3], "rr": [7200000, 3], "s450": [7500000, 0], "bmw5": [4200000, 0], "s580": [13000000, 0], "gls": [12000000, 0], "lc300": [7600000, 0], "cayenne": [3890000, 20], "elantra": [1810000, 20], "amg": [10800000, 0], "w212": [2115000, 20], "aion": [1950000, 9]},
  ref: [{m:'camry',y:[2019,2021],v:2740000},{m:'optima',y:[2018,2020],v:1850000},{m:'glc',y:[2016,2019],v:3020000},{m:'macan',y:[2016,2018],v:2800000},{m:'g.?400|g-класс',y:[2020,2022],v:14000000},{m:'e-класс',y:[2020,2022],v:4940000},{m:'niva',y:[2022,2024],v:810000},{m:'3 серии',y:[2022,2024],v:3000000},{m:'x7',y:[2023,2024],v:13000000}],
  /* коробка там, где не автомат */
  kpp: {niva:'Механика', uniz:'Робот', macan:'Робот'},
  /* продажи за месяц по точкам: пример для экрана Али. d – сколько дней назад */
  sales: [
    {lot:'kiz',n:'Mercedes-Benz S 500 W222, 2014',list:4200000,sold:4100000,buy:3650000,cost:80000,own:'own',src:'Instagram',d:1},
    {lot:'kiz',n:'Toyota Camry, 2019',list:2690000,sold:2650000,buy:2380000,cost:35000,own:'own',src:'WhatsApp',d:3},
    {lot:'kiz',n:'Kia Rio, 2020',list:1390000,sold:1360000,buy:1190000,cost:25000,own:'own',src:'С улицы',d:5},
    {lot:'kiz',n:'Lada Vesta, 2021',list:1180000,sold:1180000,buy:0,cost:0,own:'com',src:'Instagram',d:6},
    {lot:'kiz',n:'Hyundai Tucson, 2021',list:2890000,sold:2840000,buy:2560000,cost:40000,own:'own',src:'Шиномонтаж «Пит-стоп»',d:9},
    {lot:'kiz',n:'Mercedes-Benz G 63, 2019',list:14900000,sold:14500000,buy:0,cost:0,own:'com',src:'Instagram',d:12},
    {lot:'kiz',n:'Geely Monjaro, 2024',list:3450000,sold:3400000,buy:3080000,cost:20000,own:'own',src:'Instagram',d:16},
    {lot:'kiz',n:'Toyota RAV4, 2020',list:3150000,sold:3100000,buy:2790000,cost:45000,own:'own',src:'WhatsApp',d:21},
    {lot:'kiz',n:'Kia K5, 2021',list:2490000,sold:2450000,buy:2200000,cost:30000,own:'own',src:'Сайт',d:27},
    {lot:'mhk',n:'Lexus ES 250, 2019',list:3190000,sold:3150000,buy:2850000,cost:40000,own:'own',src:'Instagram',d:0},
    {lot:'mhk',n:'Porsche Cayenne, 2015',list:3290000,sold:3200000,buy:0,cost:0,own:'com',src:'Instagram',d:7},
    {lot:'mhk',n:'BMW X5, 2019',list:4890000,sold:4800000,buy:4350000,cost:60000,own:'own',src:'WhatsApp',d:11},
    {lot:'mhk',n:'Toyota Land Cruiser Prado, 2018',list:4250000,sold:4200000,buy:3820000,cost:50000,own:'own',src:'Мойка «Блеск»',d:15},
    {lot:'mhk',n:'Mercedes-Benz E 200, 2018',list:2890000,sold:2850000,buy:0,cost:0,own:'com',src:'Сайт',d:20},
    {lot:'mhk',n:'Hyundai Sonata, 2020',list:2290000,sold:2250000,buy:2010000,cost:30000,own:'own',src:'С улицы',d:25},
    {lot:'has',n:'Changan CS75 Plus, 2025',list:1470000,sold:1470000,buy:1330000,cost:15000,own:'own',src:'WhatsApp',d:2},
    {lot:'has',n:'Kia Sportage, 2024',list:2590000,sold:2560000,buy:0,cost:0,own:'com',src:'Мойка «Блеск»',d:4},
    {lot:'has',n:'Lada Granta, 2022',list:790000,sold:780000,buy:680000,cost:12000,own:'own',src:'С улицы',d:0},
    {lot:'has',n:'Haval Jolion, 2023',list:1890000,sold:1860000,buy:1660000,cost:20000,own:'own',src:'Instagram',d:6},
    {lot:'has',n:'Chery Tiggo 7 Pro, 2023',list:2050000,sold:2020000,buy:1800000,cost:20000,own:'own',src:'Instagram',d:8},
    {lot:'has',n:'Toyota Camry, 2018',list:2390000,sold:2350000,buy:2120000,cost:30000,own:'own',src:'WhatsApp',d:10},
    {lot:'has',n:'Hyundai Solaris, 2019',list:1150000,sold:1130000,buy:990000,cost:18000,own:'own',src:'СТО «Мотор»',d:13},
    {lot:'has',n:'Lada Niva Legend, 2023',list:820000,sold:810000,buy:700000,cost:10000,own:'own',src:'С улицы',d:14},
    {lot:'has',n:'Kia Rio, 2019',list:1250000,sold:1230000,buy:1080000,cost:15000,own:'own',src:'Instagram',d:18},
    {lot:'has',n:'Geely Coolray, 2023',list:1790000,sold:1760000,buy:0,cost:0,own:'com',src:'Сайт',d:20},
    {lot:'has',n:'Volkswagen Polo, 2020',list:1290000,sold:1270000,buy:1110000,cost:15000,own:'own',src:'Instagram',d:24},
    {lot:'has',n:'Mercedes-Benz S 500 W222, 2014',list:3990000,sold:3900000,buy:3480000,cost:70000,own:'own',src:'Instagram',d:28}
  ],
  /* расходы точек в месяц: пример, Али вводит свои */
  exp: {kiz:{rent:120000,staff:180000,ads:30000,other:20000}, mhk:{rent:200000,staff:160000,ads:25000,other:15000}, has:{rent:80000,staff:120000,ads:15000,other:10000}},
  month: {kiz:{sold:9,leads:214,resp:11,shows:31}, mhk:{sold:6,leads:168,resp:24,shows:22}, has:{sold:12,leads:193,resp:7,shows:38}},
  today: {leads:23, shows:5},
  /* выкуп и расходы по своим машинам – только для экрана Али, пример */
  buyK: {g400:[.925,60], rr:[.91,120], s450:[.905,90], glc:[.9,45], l6:[.915,30], w212:[.885,70], macan:[.89,85], optima:[.9,40], x7m50:[.93,110], camry:[.92,35], uniz:[.925,15], niva:[.89,12], lc300:[.93,60], bmw3:[.915,50], cayenne:[.9,95], w222:[.895,80], cs75:[.92,20]},
  wait: [
    {q:'Camry до 2,9 млн', n:14, m:/camry/i}, {q:'Changan до 1,5 млн', n:22, m:/changan/i}, {q:'Prado', n:9, m:/prado/i},
    {q:'Lada до 900 тыс.', n:31, m:/lada/i}, {q:'Kia до 2 млн', n:12, m:/kia/i}, {q:'Mercedes E-класс', n:11, m:/e-класс|e 2|w21/i}, {q:'BMW X5', n:8, m:/x5/i}, {q:'Geely', n:10, m:/geely/i}, {q:'Hyundai', n:13, m:/hyundai/i}
  ],
  leads: [],
  offers: [
    {id:'o1', title:'Toyota Camry, 2021', km:'76 000 км', want:2350000, market:2850000, from:'Шиномонтаж «Пит-стоп», Кизилюрт', code:'PIT-07', img:'camry', lot:'kiz'},
    {id:'o2', title:'Kia Optima, 2018', km:'141 000 км', want:1350000, market:1640000, from:'Сайт, форма «Продать»', code:'', img:'optima', lot:'has'},
    {id:'o3', title:'BMW 5 серии, 2021', km:'90 000 км', want:3700000, market:3900000, from:'Детейлинг «Глянец», Махачкала', code:'GL-02', img:'bmw5', lot:'mhk'}
  ],
  agents: [
    {n:'Мойка «Блеск»', c:'Махачкала', code:'BL-01', sent:9, buy:3, due:5000, paid:20000},
    {n:'Шиномонтаж «Пит-стоп»', c:'Кизилюрт', code:'PIT-07', sent:14, buy:4, due:10000, paid:70000},
    {n:'Детейлинг «Глянец»', c:'Махачкала', code:'GL-02', sent:5, buy:1, due:0, paid:20000},
    {n:'СТО «Мотор»', c:'Хасавюрт', code:'MT-04', sent:6, buy:1, due:5000, paid:0}
  ],
  events: [
    {t:8, lot:'has', k:'add', x:'Changan UNI-Z выставлена, 1 400 000 ₽'},
    {t:26, lot:'mhk', k:'show', x:'Показ: Mercedes-Benz S 450, пришёл покупатель из Каспийска'},
    {t:54, lot:'kiz', k:'add', x:'Geely Atlas выставлен, 1 960 000 ₽'},
    {t:96, lot:'has', k:'price', x:'Lexus LX 570: менеджер просит снизить цену на 130 000 ₽'},
    {t:1460, lot:'kiz', k:'sold', x:'Продана Mercedes-Benz S 500 W222 за 4 100 000 ₽, покупатель из Instagram'}
  ]
};
