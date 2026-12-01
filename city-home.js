/* LiaLearn — дома, гости, лавка, Лия-питомец (v22) */
var CITY_ROOMS = {
masha:{wall:'#FFE9EC',floor:'#E8CFC2',
 base:[['📚','книжный шкаф',16,56],['🕯','лампа',86,58],['📝','тетради',42,82],['🌾','сушёные цветы',34,40],['🧶','плед на кресле',64,76]],
 shop:[{id:'cat',e:'🐱',n:'подушка-кот',c:3,x:70,y:82},{id:'shelf',e:'🗂',n:'стеллаж с закладками',c:2,x:12,y:72},{id:'chair2',e:'🪑',n:'второе кресло',c:4,x:50,y:78},{id:'garland',e:'✨',n:'гирлянда фонариков',c:5,x:52,y:24},{id:'closet',e:'🗄',n:'шкаф до потолка',c:6,x:10,y:52},{id:'type',e:'⌨️',n:'печатная машинка',c:8,x:90,y:80}]},
denis:{wall:'#E7F1FB',floor:'#D8D2C4',
 base:[['📐','чертежи',40,76],['🧮','калькулятор',62,80],['📏','линейка',26,80],['📋','доска с формулами',50,40],['🗃','ровные полки',14,54]],
 shop:[{id:'pi',e:'🖼',n:'плакат «π»',c:2,x:80,y:42},{id:'arc',e:'💡',n:'лампа-дуга',c:4,x:88,y:62},{id:'compass',e:'⭕',n:'набор циркулей',c:5,x:20,y:78},{id:'armchair',e:'🪑',n:'кресло с подставкой',c:5,x:40,y:80},{id:'bigboard',e:'🖍',n:'большая доска',c:6,x:56,y:30},{id:'magnet',e:'🎯',n:'доска с фишками',c:7,x:22,y:34}]},
sasha:{wall:'#EAF6DF',floor:'#DCE3C8',
 base:[['🪴','фикус',14,74],['🦎','террариум',72,68],['🫙','банки с ростками',34,58],['🌿','гербарий',50,38],['🚿','лейка',86,82]],
 shop:[{id:'can',e:'🥉',n:'медная лейка',c:2,x:88,y:76},{id:'jars',e:'🧴',n:'полка с банками',c:3,x:30,y:50},{id:'phytolamp',e:'💡',n:'фитолампа',c:4,x:56,y:26},{id:'hammock',e:'🛌',n:'гамак',c:5,x:60,y:86},{id:'greenhouse',e:'🪟',n:'мини-парник',c:7,x:80,y:66},{id:'aqua',e:'🐠',n:'аквариум',c:8,x:44,y:70}]},
julia:{wall:'#FDEBE9',floor:'#E7D3C3',
 base:[['🪑','кресло',20,76],['🫖','чайник',54,74],['☕','чашки',66,80],['📚','полка книг',18,50],['🗺','карта Лондона',62,36]],
 shop:[{id:'bus',e:'🚌',n:'красный автобус',c:2,x:84,y:50},{id:'tea',e:'🍽',n:'чайный сервиз',c:3,x:44,y:82},{id:'plaid',e:'🧣',n:'плед в клетку',c:4,x:32,y:68},{id:'map',e:'🇬🇧',n:'карта Британии',c:5,x:70,y:28},{id:'rocker',e:'🪑',n:'кресло-качалка',c:6,x:88,y:74},{id:'gramo',e:'📻',n:'патефон',c:8,x:12,y:82}]},
ivan:{wall:'#F3EEDD',floor:'#DCCFAF',
 base:[['🗺','стол с картой',48,76],['🧭','компас',70,80],['🌍','глобус',82,66],['🎒','рюкзак',18,82],['🪨','камни',32,56]],
 shop:[{id:'flags',e:'🚩',n:'флажки стран',c:2,x:50,y:28},{id:'baro',e:'🌡',n:'барометр',c:4,x:14,y:44},{id:'minerals',e:'💎',n:'коллекция минералов',c:5,x:30,y:60},{id:'travel',e:'🪑',n:'кресло путешественника',c:5,x:40,y:80},{id:'bigglobe',e:'🌐',n:'большой глобус',c:6,x:88,y:70},{id:'chest',e:'🧰',n:'сундук с картами',c:7,x:12,y:80}]},
larisa:{wall:'#FBEFE3',floor:'#E4CDBB',
 base:[['🛋','мягкий диван',44,76],['🧶','плед',60,64],['🕯','свечи в банке',24,56],['🫘','кресло-мешок',80,78],['☕','чай',14,80]],
 shop:[{id:'candle',e:'🕯',n:'большой подсвечник',c:2,x:70,y:50},{id:'phones',e:'🎧',n:'наушники тишины',c:3,x:30,y:36},{id:'bag',e:'🪺',n:'кресло-мешок',c:4,x:54,y:82},{id:'rug',e:'🧶',n:'тёплый ковёр',c:5,x:50,y:90},{id:'mood',e:'🖼',n:'доска настроений',c:6,x:84,y:40},{id:'fire',e:'🔥',n:'камин',c:8,x:12,y:66}]},
olga:{wall:'#F2E8DC',floor:'#D9C4A8',
 base:[['🗄','старый комод',20,72],['🕰','часы с маятником',44,44],['📷','альбом с фото',62,78],['📚','книги',78,60],['🪞','зеркало',86,40]],
 shop:[{id:'cloth',e:'🧵',n:'кружевная скатерть',c:2,x:50,y:82},{id:'kero',e:'🪔',n:'керосиновая лампа',c:3,x:84,y:50},{id:'prints',e:'🖼',n:'альбом гравюр',c:4,x:14,y:44},{id:'trunk',e:'🧰',n:'бабушкин сундук',c:5,x:12,y:82},{id:'chime',e:'🕰',n:'часы с боем',c:6,x:70,y:32},{id:'fire',e:'🔥',n:'камин с дровами',c:7,x:88,y:78}]},
arseny:{wall:'#E8EDF5',floor:'#D3CCBD',
 base:[['🛠','верстак',48,78],['🔌','провода',18,62],['💡','лампочки',32,38],['🗜','тиски',70,80],['🧰','ящик деталей',82,74]],
 shop:[{id:'garland',e:'🎇',n:'гирлянда лампочек',c:2,x:50,y:26},{id:'tools',e:'🪛',n:'набор отвёрток',c:3,x:28,y:78},{id:'radio',e:'📦',n:'полка радиодеталей',c:4,x:12,y:54},{id:'seat',e:'🪑',n:'кресло-катапульта',c:5,x:40,y:82},{id:'tesla',e:'⚡',n:'катушка Тесла',c:7,x:78,y:50},{id:'scope',e:'📈',n:'осциллограф',c:8,x:66,y:44}]},
zhenya:{wall:'#F3EDF8',floor:'#D8D0CB',
 base:[['🧪','пробирки',40,74],['⚗️','штатив',54,72],['🧴','полка реактивов',16,52],['🥼','халат на крючке',84,46],['📋','журнал опытов',66,80]],
 shop:[{id:'table',e:'🧬',n:'таблица Менделеева',c:2,x:50,y:28},{id:'flasks',e:'⚗️',n:'набор колб',c:4,x:28,y:78},{id:'safe',e:'🔐',n:'сейф для реактивов',c:5,x:88,y:68},{id:'micro',e:'🔬',n:'микроскоп',c:6,x:70,y:74},{id:'scales',e:'⚖️',n:'точные весы',c:7,x:58,y:82},{id:'hood',e:'🌫',n:'вытяжной шкаф',c:8,x:12,y:74}]},
liza:{wall:'#E9EDF9',floor:'#CFD3E0',
 base:[['🔭','телескоп',28,62],['🗺','карта звёздного неба',62,34],['🧶','плед',70,80],['☕','какао',82,76],['🕯','ночник',14,76]],
 shop:[{id:'stars',e:'✨',n:'гирлянда-созвездия',c:2,x:50,y:22},{id:'warm',e:'🧣',n:'тёплый плед',c:2,x:40,y:82},{id:'atlas',e:'📘',n:'атлас неба',c:3,x:24,y:52},{id:'bag',e:'🪺',n:'кресло-мешок',c:4,x:86,y:80},{id:'proj',e:'🌌',n:'проектор звёзд',c:6,x:56,y:52},{id:'bigscope',e:'🔭',n:'мощный телескоп',c:8,x:12,y:62}]},
lena:{wall:'#EFF6E4',floor:'#D9DFC4',
 base:[['🪴','растения',24,66],['♻️','раздельные баки',80,78],['🚲','велосипед',50,76],['🫙','полки с банками',12,52],['🌱','ростки на окне',64,44]],
 shop:[{id:'bulbs',e:'💡',n:'лампочки',c:2,x:40,y:32},{id:'compost',e:'🪱',n:'ящик для компоста',c:3,x:90,y:84},{id:'racks',e:'🌱',n:'стеллаж с рассадой',c:4,x:30,y:52},{id:'pallet',e:'🪑',n:'кресло из паллета',c:5,x:62,y:82},{id:'rain',e:'🛢',n:'дождевая бочка',c:6,x:14,y:82},{id:'solar',e:'☀️',n:'солнечная батарея',c:7,x:72,y:28}]},
artem:{wall:'#EDF0F8',floor:'#D6D2C6',
 base:[['🖥','стол',44,76],['📚','полка с законами',16,52],['🌍','глобус',80,64],['📜','плакат о правах',60,36],['🪑','кресло',26,82]],
 shop:[{id:'rights',e:'📜',n:'плакат «Права»',c:2,x:72,y:26},{id:'lamp',e:'💡',n:'лампа',c:3,x:88,y:58},{id:'shelf',e:'📚',n:'книжный стеллаж',c:5,x:12,y:68},{id:'judge',e:'🪑',n:'кресло судьи',c:5,x:54,y:82},{id:'rostrum',e:'🎤',n:'трибуна',c:6,x:70,y:78},{id:'debate',e:'📊',n:'доска для дебатов',c:7,x:38,y:26}]},
zhanne:{wall:'#F9EDF1',floor:'#E3D2C9',
 base:[['🍽','элегантный столик',44,78],['☕','чайные чашки',60,74],['🪞','зеркало',20,46],['💐','цветы',80,58],['🪑','кресло',14,78]],
 shop:[{id:'roses',e:'🌹',n:'ваза с розами',c:2,x:88,y:76},{id:'cloth',e:'🧵',n:'скатерть',c:3,x:40,y:84},{id:'service',e:'🫖',n:'сервиз',c:4,x:68,y:66},{id:'mirror',e:'🪞',n:'зеркало в раме',c:5,x:30,y:38},{id:'armchair',e:'🪑',n:'кресло с обивкой',c:6,x:52,y:82},{id:'gramo',e:'📻',n:'патефон',c:7,x:12,y:68}]}
};
var LIA_STAGES = [
 {n:'младенец', e:'🦁', at:0},
 {n:'ребёнок', e:'🦁', at:10},
 {n:'подросток', e:'🦁', at:25},
 {n:'старший подросток', e:'🦁', at:45},
 {n:'взрослая', e:'🦁', at:70}
];
var LIA_LINES = [
 ['Я рядом. Пока просто смотрю, как ты учишься.','Тут уютно. Мне нравится, когда ты приходишь.','Я ещё маленькая, но уже твоя.'],
 ['О, ты вернулась! Я выросла на целую лапку.','Я запоминаю всё, что ты проходишь. Правда-правда.','Маша говорит, что я громко топаю. Ну и пусть.'],
 ['Я уже понимаю больше слов. И больше тебя.','У меня теперь есть мнение. Например: математика не страшная.','Хочешь, я сяду рядом, пока ты читаешь?'],
 ['Я почти взрослая. И всё ещё выбираю быть с тобой.','Ты стала быстрее. Я замечаю. Я горжусь.','Знаешь, дома в городе растут и от меня тоже.'],
 ['Ты уже умеешь то, чего боялась в начале. Я видела.','Я выросла, но осталась твоей. Так и надо.','Теперь моя очередь учиться у тебя.']
];
var houseId = null;

function homeCoursesFor(id){
  var out = [], k;
  for(k in COURSE_WHO){ if(COURSE_WHO[k] === id) out.push(k); }
  return out;
}
function homeLessons(id){
  var cs = homeCoursesFor(id), n = 0, i, j, c;
  for(i = 0; i < cs.length; i++){
    c = courseById(cs[i]); if(!c) continue;
    for(j = 0; j < c.lessons.length; j++){ if(state.done[lessonKey(cs[i], j)]) n++; }
  }
  return n;
}
function homeSunEarned(id){
  var cs = homeCoursesFor(id), n = 0, i, j, st, c;
  for(i = 0; i < cs.length; i++){
    c = courseById(cs[i]); if(!c) continue;
    for(j = 0; j < c.lessons.length; j++){
      st = state.done[lessonKey(cs[i], j)];
      if(st){ n += 1; if(st >= 3) n += 1; }
    }
  }
  return n;
}
function homeSpent(id){
  var c = cityEnsure();
  if(!c.spent) c.spent = {};
  return c.spent[id] || 0;
}
function homeSuns(id){ return Math.max(0, homeSunEarned(id) - homeSpent(id)); }
function homeSunsTotal(){
  var ids = Object.keys(CITY_ROOMS), t = 0, i;
  for(i = 0; i < ids.length; i++) t += homeSuns(ids[i]);
  return t;
}
function homeStage(id){
  var n = homeLessons(id);
  return 1 + (n >= 4 ? 1 : 0) + (n >= 8 ? 1 : 0) + (n >= 12 ? 1 : 0);
}
function homeBought(id){
  var c = cityEnsure();
  if(!c.items) c.items = {};
  if(!c.items[id]) c.items[id] = [];
  return c.items[id];
}
function homeShopItem(id, itemId){
  var r = CITY_ROOMS[id], i;
  if(!r) return null;
  for(i = 0; i < r.shop.length; i++) if(r.shop[i].id === itemId) return r.shop[i];
  return null;
}
function homeCanBuy(id, it){
  if(homeBought(id).indexOf(it.id) >= 0) return false;
  return homeSuns(id) >= it.c;
}
function homeBuy(id, itemId){
  var it = homeShopItem(id, itemId);
  if(!it) return;
  if(homeBought(id).indexOf(it.id) >= 0) return toast('Уже куплено');
  if(homeSuns(id) < it.c) return toast('Нужно ещё ' + (it.c - homeSuns(id)) + ' ☀️');
  var c = cityEnsure();
  c.spent[id] = (c.spent[id] || 0) + it.c;
  homeBought(id).push(it.id);
  saveState();
  if(typeof sOk === 'function') sOk();
  render();
  toast('Куплено: ' + it.n);
}

/* лия */
function liaTotalLessons(){
  var n = 0, k, c, j;
  for(k = 0; k < COURSES.length; k++){
    c = COURSES[k];
    for(j = 0; j < c.lessons.length; j++){ if(state.done[lessonKey(c.id, j)]) n++; }
  }
  return n;
}
function liaStageIdx(){
  var n = liaTotalLessons(), i = 0;
  for(i = 0; i < LIA_STAGES.length; i++){ if(n >= LIA_STAGES[i].at) continue; return Math.max(0, i - 1); }
  return LIA_STAGES.length - 1;
}
function liaStage(){ return LIA_STAGES[liaStageIdx()]; }
function liaNext(){
  var i = liaStageIdx() + 1;
  return i < LIA_STAGES.length ? LIA_STAGES[i] : null;
}

/* комната */
function houseItemHTML(e, label, x, y){
  return '<span class="hrItem" style="left:' + x + '%;top:' + y + '%"><span class="e">' + e + '</span><span class="l">' + esc(label) + '</span></span>';
}
function renderHouse(){
  var id = houseId, p = PEOPLE[id], r = CITY_ROOMS[id];
  if(!p || !r) return '';
  var bought = homeBought(id), suns = homeSuns(id), st = homeStage(id);
  var h = '<div class="houseWrap">';
  h += '<div class="houseTop"><div><h2>' + p.emoji + ' Дом ' + esc(p.name) + '</h2>';
  h += '<p>' + esc(p.role) + ' · рост дома ' + st + '/4 · уроков ' + homeLessons(id) + '</p></div>';
  h += '<button class="cityX" data-act="houseBack">✕</button></div>';
  h += '<div class="houseBar"><span class="cityPill">☀️ ' + suns + '</span><span class="cityPill">🛋 вещей ' + (r.base.length + bought.length) + '</span></div>';
  h += '<div class="houseRoom" style="--wall:' + r.wall + ';--floor:' + r.floor + '">';
  h += '<div class="hrWall"></div><div class="hrFloor"></div><div class="hrWin"></div>';
  var i;
  for(i = 0; i < r.base.length; i++) h += houseItemHTML(r.base[i][0], r.base[i][1], r.base[i][2], r.base[i][3]);
  for(i = 0; i < r.shop.length; i++){
    if(bought.indexOf(r.shop[i].id) >= 0) h += houseItemHTML(r.shop[i].e, r.shop[i].n, r.shop[i].x, r.shop[i].y);
  }
  h += '</div>';
  h += '<p class="houseNote">' + esc(p.name) + ' живёт здесь. Комната под её характер, а вещи — за ☀️ с уроков по ' + esc(p.role.toLowerCase()) + '.</p>';
  h += '<div class="shopHead"><b>🛍 Лавка для этого дома</b><span>☀️ ' + suns + '</span></div><div class="shopGrid">';
  for(i = 0; i < r.shop.length; i++){
    var it = r.shop[i], have = bought.indexOf(it.id) >= 0, can = suns >= it.c;
    h += '<button class="shopCard' + (have ? ' bought' : (can ? '' : ' no')) + '" data-act="buy" data-id="' + id + '" data-item="' + it.id + '"' + (have ? ' disabled' : '') + '>';
    h += '<span class="se">' + it.e + '</span><span class="st"><span class="sn">' + esc(it.n) + '</span>';
    h += '<span class="sc">' + (have ? '✓ куплено' : '☀️ ' + it.c) + '</span></span></button>';
  }
  h += '</div></div>';
  return h;
}

/* лия — экран */
function renderLia(){
  var st = liaStage(), nx = liaNext(), n = liaTotalLessons(), idx = liaStageIdx();
  var h = '<div class="houseWrap">';
  h += '<div class="houseTop"><div><h2>' + st.e + ' Лия</h2><p>питомец · ' + esc(st.n) + ' · уроков ' + n + '</p></div>';
  h += '<button class="cityX" data-act="houseBack">✕</button></div>';
  h += '<div class="houseRoom" style="--wall:#FFF6DC;--floor:#EADFC4">';
  h += '<div class="hrWall"></div><div class="hrFloor"></div><div class="hrWin"></div>';
  h += '<span class="hrItem" style="left:50%;top:56%"><span class="e" style="font-size:74px">' + st.e + '</span><span class="l">Лия</span></span>';
  h += '</div>';
  h += '<p class="houseNote">' + (nx ? ('До стадии «' + esc(nx.n) + '» — ещё ' + (nx.at - n) + ' уроков.') : 'Она выросла полностью. Дальше только вместе.') + '</p>';
  var lines = LIA_LINES[idx] || [];
  h += '<div class="shopHead"><b>💬 Что она говорит</b></div>';
  for(var i = 0; i < lines.length; i++) h += '<p class="houseNote">— ' + esc(lines[i]) + '</p>';
  h += '<div class="shopHead"><b>🌱 Стадии</b></div>';
  for(i = 0; i < LIA_STAGES.length; i++){
    var s = LIA_STAGES[i], on = i <= idx;
    h += '<p class="houseNote">' + (on ? '✅' : '⬜') + ' ' + esc(s.n) + ' — с ' + s.at + ' уроков</p>';
  }
  h += '</div>';
  return h;
}

/* иконка Лии в городе */
function liaCitySVG(){
  var st = liaStage();
  var s = '<g class="liaPet" data-act="lia" transform="translate(500,470)">';
  s += '<ellipse cx="0" cy="18" rx="24" ry="6" fill="#2E4A22" opacity=".18"/>';
  s += '<circle cx="0" cy="-6" r="24" fill="#FFE9BC" stroke="#C9891F" stroke-width="2"/>';
  s += '<text x="0" y="-13" text-anchor="middle" font-size="15">🦁</text>';
  s += '<text x="0" y="8" text-anchor="middle" font-size="11" font-weight="700" fill="#8A5A12">' + esc(st.n) + '</text>';
  s += '<text x="0" y="40" text-anchor="middle" class="cityName">Лия</text>';
  s += '</g>';
  return s;
}

/* хуки в город */
var homePrevStage = cityStage;
cityStage = function(id){ return homeStage(id); };
var homePrevHouse = cityHouseSVG;
cityHouseSVG = function(id){
  var s = homePrevHouse(id);
  if(s.indexOf('<g class="cityHouse"') === 0){
    s = s.replace('<g class="cityHouse"', '<g class="cityHouse" data-act="house" data-id="' + id + '"');
  }
  return s;
};
var homePrevMap = cityMapSVG;
cityMapSVG = function(){
  var s = homePrevMap();
  return s.replace('</svg>', liaCitySVG() + '</svg>');
};
var homePrevTop = renderTop;
renderTop = function(){
  homePrevTop();
  var box = document.getElementById('stats');
  if(!box || !state.name || !state.grade) return;
  var st = liaStage();
  box.insertAdjacentHTML('beforeend', '<button class="stat liaPill" data-act="lia" title="Лия: ' + esc(st.n) + '">' + st.e + '<span class="n">' + st.n + '</span></button>');
};

/* рендер */
var homePrevRender = render;
render = function(){
  if(state.name && state.grade && (view === 'house' || view === 'lia')){
    renderTop();
    var sc = document.getElementById('screen');
    if(sc) sc.innerHTML = (view === 'house' ? renderHouse() : renderLia());
    if(typeof cityUpdateFab === 'function'){ cityUpdateFab(); }
    var f = document.getElementById('cityFab'); if(f) f.style.display = 'none';
    window.scrollTo(0, 0);
    return;
  }
  homePrevRender();
  if(view === 'home'){ var fb = document.getElementById('cityFab'); if(fb) fb.style.display = 'flex'; }
  if(view === 'city'){
    var bar = document.querySelector('.cityBar');
    if(bar && !document.getElementById('citySuns')){
      bar.insertAdjacentHTML('beforeend', '<span class="cityPhase" id="citySuns">☀️ ' + homeSunsTotal() + '</span>');
    }
    var f2 = document.getElementById('cityFab'); if(f2) f2.style.display = 'none';
  }
};

/* клики */
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-act]') : null;
  if(!t) return;
  var act = t.getAttribute('data-act');
  if(act === 'house'){
    houseId = t.getAttribute('data-id');
    view = 'house';
    if(typeof sTap === 'function') sTap();
    render();
  } else if(act === 'houseBack'){
    view = 'city'; render();
  } else if(act === 'buy'){
    homeBuy(t.getAttribute('data-id'), t.getAttribute('data-item'));
  } else if(act === 'lia'){
    view = 'lia'; render();
  }
});

/* демо */
(function(){
  var q = String(location.search || '');
  var m = q.match(/demo=house:([a-z]+)/);
  var hm = q.match(/demo=home/);
  var l = q.match(/demo=lia/);
  if(!m && !l && !hm) return;
  if(!state.name){
    state.name = 'Соня'; state.grade = 6;
    state.courses = COURSES.map(function(c){ return c.id; });
    state.active = 'ru';
  }
  cityEnsure();
  if(!state.city.items) state.city.items = {};
  if(!state.city.spent) state.city.spent = {};
  if(m){
    houseId = m[1];
    var r = CITY_ROOMS[houseId];
    if(r && !state.city.items[houseId]) state.city.items[houseId] = [r.shop[0].id, r.shop[3].id];
    state.city.spent[houseId] = 0;
    view = 'house';
  } else if(l){ view = 'lia'; } else { view = 'home'; }
  try{ saveState(); }catch(e){}
  setTimeout(function(){ render(); }, 120);
})();
