/* LiaLearn — app (v2) */
var KEY = 'lialearn_v1';
var ENERGY_MAX = 5, ENERGY_MS = 5 * 60 * 1000;

var PEOPLE = {
  masha: {name:'Маша', age:13, role:'Русский язык и литература', emoji:'📖', skin:'#F9DCC0', hair:'#8C4B2C', shirt:'#E96B7C', bg:'#FFE9EC', hairStyle:'wavy', acc:'beret',
    hi:'Я как раз дочитываю главу. Начнём?', ok:'Вот это слог!', bad:'Ничего, перечитаем вместе.'},
  denis: {name:'Денис', age:14, role:'Математика', emoji:'➗', skin:'#F1CBA2', hair:'#4A3225', shirt:'#5FAE79', bg:'#E6F6EA', hairStyle:'short', acc:'glasses',
    hi:'Сначала формулы, потом всё остальное.', ok:'Логично. Я проверял.', bad:'Стоп. Разберём по шагам.'},
  sasha: {name:'Саша', age:13, role:'Биология', emoji:'🌿', skin:'#F7D2B4', hair:'#C9925A', shirt:'#3FB3B8', bg:'#E2F7F8', hairStyle:'pony', acc:'ears',
    hi:'Фикус уже готов слушать. Поехали!', ok:'Даже фикус впечатлён.', bad:'Ничего, черви тоже путаются.'},
  julia: {name:'Джулия', age:14, role:'Английский', emoji:'🇬🇧', skin:'#FBE0CA', hair:'#D9A34E', shirt:'#4E8FD6', bg:'#E4F0FF', hairStyle:'bob', acc:'flag',
    hi:'Hi! Как сказать... начнём?', ok:'Perfect! Молодец!', bad:'Окей, ещё раз вместе.'},
  ivan: {name:'Иван', age:15, role:'География', emoji:'🗺', skin:'#EBC196', hair:'#5B3A22', shirt:'#E0A64B', bg:'#FFF3DF', hairStyle:'short', acc:'cap',
    hi:'Я карту нарисовал по памяти. Сверим?', ok:'Точно по компасу!', bad:'Бывает. Карты тоже врут.'},
  larisa:{name:'Лариса Евгеньевна', age:34, role:'Мягкие навыки', emoji:'💬', skin:'#F6D8C2', hair:'#6A4432', shirt:'#9B7DF0', bg:'#EFE9FF', hairStyle:'bun', acc:'none',
    hi:'Тут можно ошибаться. Правда.', ok:'Ты очень внимательна к себе.', bad:'Это не провал, это опыт.'},
  olga: {name:'Оля', age:13, role:'История', emoji:'🏛', skin:'#F7D6BC', hair:'#7A4A2B', shirt:'#C97B4A', bg:'#FFF0E2', hairStyle:'bob', acc:'glasses',
    hi:'У меня в голове 2 341 дата. Начнём?', ok:'Точно! И год верный.', bad:'Ничего, даты тоже путаются.'},
  arseny: {name:'Арсений', age:14, role:'Физика', emoji:'⚡', skin:'#EFC49A', hair:'#3A2A20', shirt:'#4A7FB5', bg:'#E7F1FB', hairStyle:'short', acc:'none',
    hi:'Я тут собрал катапульту. Проверим?', ok:'Работает! Я же говорил.', bad:'Ладно, переделаю схему.'},
  zhenya: {name:'Женя', age:13, role:'Химия', emoji:'⚗️', skin:'#F2D3BE', hair:'#2F2A2A', shirt:'#3E9E8A', bg:'#E6F7F2', hairStyle:'pony', acc:'glasses',
    hi:'Без стихов. Только формулы.', ok:'Логично. Принимается.', bad:'Эмоции в сторону — разберём по фактам.'},
  liza: {name:'Лиза', age:13, role:'Астрономия', emoji:'🌌', skin:'#F8D8C4', hair:'#4B3A6B', shirt:'#5B6BC0', bg:'#E8E9FF', hairStyle:'wavy', acc:'none',
    hi:'Погасим свет — и пойдём смотреть на небо.', ok:'Точно! И созвездие верное.', bad:'Ничего, даже Птолемей путался.'},
  lena: {name:'Лена', age:14, role:'Экология', emoji:'🌿', skin:'#F3D2B0', hair:'#6A4A2E', shirt:'#4C9E5F', bg:'#E8F7E6', hairStyle:'pony', acc:'none',
    hi:'Перчатки взяла. Начнём с двора?', ok:'Вот это по делу!', bad:'Ничего, природа терпеливая.'},
  artem: {name:'Артём', age:14, role:'Обществознание', emoji:'⚖️', skin:'#EFC9A6', hair:'#3B2B22', shirt:'#7A6BC4', bg:'#EDEAFB', hairStyle:'short', acc:'glasses',
    hi:'Мне тут в учебнике одна фраза не нравится. Разберём?', ok:'Аргумент принят. Убедил.', bad:'Не аргумент. Но давай по порядку.'},
  zhanne:{name:'Мадам Жанна', age:38, role:'Этикет', emoji:'🎩', skin:'#F6D8C8', hair:'#5A4038', shirt:'#B0658A', bg:'#FBEDF3', hairStyle:'bun', acc:'beret',
    hi:'Bonjour. Начнём с простого: уважение.', ok:'Très bien! Именно так.', bad:'Не страшно. Этикет — это привычка, а не экзамен.'}
};

var CHAPTERS = {
  ru:['Буквы и правила','Глагол и части речи','Синтаксис и текст'],
  lit:['Фольклор и басни','Поэты и прозаики','Анализ и отзыв'],
  math:['Числа и действия','Геометрия и движение','Пропорции и степени'],
  en:['Основы','Времена и сравнения','Планы и порядок слов'],
  bio:['Клетка и царства','Организм человека','Экосистемы'],
  geo:['Карта и масштаб','Планета и климат','Зоны и вода'],
  soft:['Я и эмоции','Общение и границы','Планы и устойчивость'],
  hist:['Древний мир','Античность и Рим','Средние века'],
  phys:['Явления и измерение','Молекулы и движение','Силы и давление'],
  chem:['Вещества и атомы','Реакции и растворы','Соли и бытовая химия'],
  astro:['Небо и свет','Планеты и звёзды','Вселенная'],
  eco:['Связи и системы','Ресурсы и отходы','Климат и дело'],
  soc:['Общество и человек','Нормы и право','Экономика и жизнь'],
  etq:['Вежливость и слова','За столом и в гостях','Сеть и каждый день']
};
var COURSE_WHO = {ru:'masha', lit:'masha', math:'denis', en:'julia', bio:'sasha', geo:'ivan', soft:'larisa', hist:'olga', phys:'arseny', chem:'zhenya', astro:'liza', eco:'lena', soc:'artem', etq:'zhanne'};

/* ---------- state ---------- */
function todayStr(){
  var d = new Date(), m = ('0' + (d.getMonth() + 1)).slice(-2), day = ('0' + d.getDate()).slice(-2);
  return d.getFullYear() + '-' + m + '-' + day;
}
function dayNum(){
  var d = new Date();
  return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
}
function defaultState(){
  return {name:'', courses:['ru','lit','math','en','bio','geo','soft'], active:'ru',
    xp:0, streak:0, lastDay:null, energy:ENERGY_MAX, energyAt:Date.now(), done:{}, sound:true, grade:null};
}
function loadState(){
  var s = null;
  try{ s = JSON.parse(localStorage.getItem(KEY)); }catch(e){ s = null; }
  if(!s || typeof s !== 'object') s = defaultState();
  var d = defaultState(), k;
  for(k in d){ if(!(k in s)) s[k] = d[k]; }
  if(!s.done || typeof s.done !== 'object') s.done = {};
  if(!s.courses || !s.courses.length) s.courses = d.courses.slice();
  if(s.grade && !s.gMoved){ s.gMoved = 1; var dk, nk = {};
    for(dk in s.done){ if(/^[a-z]+:[0-9]+$/.test(dk)) nk[s.grade + ':' + dk] = s.done[dk]; else nk[dk] = s.done[dk]; }
    s.done = nk; }
  regenEnergy(s);
  return s;
}
function saveState(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
function regenEnergy(s){
  if(s.energy >= ENERGY_MAX){ s.energyAt = Date.now(); return; }
  var now = Date.now(), gained = Math.floor((now - (s.energyAt || now)) / ENERGY_MS);
  if(gained > 0){
    s.energy = Math.min(ENERGY_MAX, s.energy + gained);
    s.energyAt = s.energy >= ENERGY_MAX ? now : (s.energyAt + gained * ENERGY_MS);
  }
}

var state = loadState();
var view = 'home';
var run = null;

/* ---------- svg: color helper ---------- */
function shade(hex, f){
  var h = String(hex).replace("#", "");
  if(h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
  var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  function mx(v){ var o = f < 0 ? v * (1 + f) : v + (255 - v) * f; o = Math.round(o); o = o < 0 ? 0 : (o > 255 ? 255 : o); var s = o.toString(16); return s.length < 2 ? "0" + s : s; }
  return "#" + mx(r) + mx(g) + mx(b);
}

/* ---------- svg: Lia ---------- */
function liaSVG(cls){
  var s = '<svg class="' + (cls || '') + '" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs>';
  s += '<radialGradient id="liaBody" cx="36%" cy="26%" r="82%"><stop offset="0" stop-color="#FFC96E"/><stop offset=".6" stop-color="#F6A83E"/><stop offset="1" stop-color="#E1851F"/></radialGradient>';
  s += '<radialGradient id="liaBelly" cx="45%" cy="30%" r="80%"><stop offset="0" stop-color="#FFF0D2"/><stop offset="1" stop-color="#FFD79B"/></radialGradient>';
  s += '</defs>';
  s += '<ellipse cx="100" cy="179" rx="50" ry="8" fill="#C1761C" opacity=".22"/>';
  var i, a, x, y;
  for(i = 0; i < 14; i++){
    a = (Math.PI * 2 / 14) * i - Math.PI / 2;
    x = 100 + Math.cos(a) * 63; y = 106 + Math.sin(a) * 63;
    s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="18.5" fill="' + (i % 2 ? '#F08F28' : '#FFB454') + '"/>';
  }
  s += '<circle cx="100" cy="106" r="61" fill="url(#liaBody)"/>';
  s += '<ellipse cx="63" cy="60" rx="15" ry="13.5" fill="#F49A2E" transform="rotate(-22 63 60)"/>';
  s += '<ellipse cx="137" cy="60" rx="15" ry="13.5" fill="#F49A2E" transform="rotate(22 137 60)"/>';
  s += '<ellipse cx="64" cy="61" rx="8" ry="7" fill="#FFC9A2" transform="rotate(-22 64 61)"/>';
  s += '<ellipse cx="136" cy="61" rx="8" ry="7" fill="#FFC9A2" transform="rotate(22 136 61)"/>';
  s += '<path d="M100 47 q-8 -14 3 -20 q4 9 12 6 q-4 9 -15 14 z" fill="#FFBE5E"/>';
  s += '<ellipse cx="100" cy="130" rx="33" ry="25" fill="url(#liaBelly)"/>';
  s += '<g class="liaEyes">';
  s += '<ellipse cx="79" cy="95" rx="11" ry="12.5" fill="#fff"/><ellipse cx="121" cy="95" rx="11" ry="12.5" fill="#fff"/>';
  s += '<circle cx="80.5" cy="96" r="7.4" fill="#3A2614"/><circle cx="119.5" cy="96" r="7.4" fill="#3A2614"/>';
  s += '<circle cx="78.4" cy="92.6" r="2.9" fill="#fff"/><circle cx="117.4" cy="92.6" r="2.9" fill="#fff"/>';
  s += '<circle cx="83.6" cy="100" r="1.4" fill="#fff" opacity=".85"/><circle cx="122.6" cy="100" r="1.4" fill="#fff" opacity=".85"/>';
  s += '</g>';
  s += '<path d="M68 78 q7 -4 14 -2" stroke="#D97C17" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".65"/>';
  s += '<path d="M118 76 q7 -2 14 2" stroke="#D97C17" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".65"/>';
  s += '<ellipse cx="63" cy="114" rx="9" ry="6" fill="#FF8C5A" opacity=".35"/><ellipse cx="137" cy="114" rx="9" ry="6" fill="#FF8C5A" opacity=".35"/>';
  s += '<path d="M94 112 q6 -4 12 0 q-3 6 -6 6 q-3 0 -6 -6 z" fill="#8A4B22"/>';
  s += '<path d="M100 118 q0 7 -8 8 M100 118 q0 7 8 8" stroke="#8A4B22" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  s += '<ellipse cx="74" cy="156" rx="14" ry="10" fill="#FFC97E"/><ellipse cx="126" cy="156" rx="14" ry="10" fill="#FFC97E"/>';
  s += '<path d="M69 156 h0 M74 158 h0 M79 156 h0 M121 156 h0 M126 158 h0 M131 156 h0" stroke="#E08C2B" stroke-width="2" stroke-linecap="round"/>';
  s += '<path d="M30 96 a74 74 0 0 1 34 -46" stroke="#fff" stroke-width="5" fill="none" opacity=".3" stroke-linecap="round"/>';
  s += '</svg>';
  return s;
}

/* ---------- svg: people ---------- */
function personSVG(id, cls){
  var p = PEOPLE[id];
  if(!p) return '';
  var uid = 'pv' + String(id).replace(/[^a-z0-9]/gi, '');
  var skin = p.skin, skinD = shade(skin, -0.16), skinL = shade(skin, 0.34);
  var shirtD = shade(p.shirt, -0.24), shirtL = shade(p.shirt, 0.3);
  var hairD = shade(p.hair, -0.24), hairL = shade(p.hair, 0.34);
  var bgD = shade(p.bg, -0.16), bgL = shade(p.bg, 0.44);
  var h = p.hair, hs = p.hairStyle;
  var s = '<svg class="' + (cls || '') + '" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs>';
  s += '<radialGradient id="' + uid + 'b" cx="34%" cy="22%" r="90%"><stop offset="0" stop-color="' + bgL + '"/><stop offset="1" stop-color="' + bgD + '"/></radialGradient>';
  s += '<linearGradient id="' + uid + 's" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="' + shirtL + '"/><stop offset="1" stop-color="' + shirtD + '"/></linearGradient>';
  s += '</defs>';
  s += '<circle cx="50" cy="50" r="50" fill="url(#' + uid + 'b)"/>';
  s += '<circle cx="50" cy="58" r="33" fill="#fff" opacity=".13"/>';
  s += '<ellipse cx="50" cy="100" rx="35" ry="6" fill="' + bgD + '" opacity=".3"/>';
  s += '<path d="M14 100 q0 -25 36 -25 q36 0 36 25 z" fill="url(#' + uid + 's)"/>';
  s += '<path d="M42 75 q8 8 16 0 q-1 7 -8 10 q-7 -3 -8 -10 z" fill="' + shade(p.shirt, 0.5) + '"/>';
  s += '<path d="M24 100 q1 -12 9 -17" stroke="' + shirtD + '" stroke-width="1.4" fill="none" opacity=".5" stroke-linecap="round"/>';
  s += '<path d="M76 100 q-1 -12 -9 -17" stroke="' + shirtD + '" stroke-width="1.4" fill="none" opacity=".5" stroke-linecap="round"/>';
  s += '<path d="M44 57 h12 v9 q0 5 -6 5 q-6 0 -6 -5 z" fill="' + skinD + '"/>';
  s += '<path d="M44 57 h12 v4 q-6 3.4 -12 0 z" fill="' + shade(skin, -0.3) + '" opacity=".5"/>';
  s += '<ellipse cx="30.6" cy="45" rx="4.1" ry="5.4" fill="' + skin + '"/><ellipse cx="69.4" cy="45" rx="4.1" ry="5.4" fill="' + skin + '"/>';
  s += '<ellipse cx="30.9" cy="45" rx="1.9" ry="2.8" fill="' + skinD + '"/><ellipse cx="69.1" cy="45" rx="1.9" ry="2.8" fill="' + skinD + '"/>';
  s += '<ellipse cx="50" cy="42.5" rx="19.5" ry="21" fill="' + skin + '"/>';
  s += '<ellipse cx="58.6" cy="46" rx="10.4" ry="16.6" fill="' + skinD + '" opacity=".2"/>';
  s += '<ellipse cx="40.6" cy="31.4" rx="7" ry="4.4" fill="' + skinL + '" opacity=".5"/>';
  if(hs === 'wavy'){
    s += '<path d="M27 47 q-7 16 -3 30 q6 -9 7 -21 z" fill="' + hairD + '"/><path d="M73 47 q7 16 3 30 q-6 -9 -7 -21 z" fill="' + hairD + '"/>';
    s += '<path d="M27.5 46 q-3 -27 22.5 -27 q25.5 0 22.5 27 q-4.5 -9.5 -8.5 -6.5 q-3 -12.5 -14 -11.5 q-11 1 -14 11.5 q-4 -3 -8.5 6.5 z" fill="' + h + '"/>';
    s += '<path d="M35 30 q8 -8 20 -6" stroke="' + hairL + '" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/>';
  } else if(hs === 'short'){
    s += '<path d="M29.5 42 q0 -20.5 20.5 -20.5 q20.5 0 20.5 20.5 q-6.5 -10.5 -20.5 -10.5 q-14 0 -20.5 10.5 z" fill="' + h + '"/>';
    s += '<path d="M35 29 q10 -7 22 -4" stroke="' + hairL + '" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>';
  } else if(hs === 'pony'){
    s += '<path d="M29.5 42 q0 -20.5 20.5 -20.5 q20.5 0 20.5 20.5 q-6.5 -10.5 -20.5 -10.5 q-14 0 -20.5 10.5 z" fill="' + h + '"/>';
    s += '<circle cx="72.5" cy="33" r="7.6" fill="' + hairD + '"/>';
    s += '<path d="M72 41 q10 13 4.5 25 q-8.5 -10 -4.5 -25 z" fill="' + h + '"/>';
    s += '<path d="M35 29 q9 -7 20 -5" stroke="' + hairL + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>';
  } else if(hs === 'bob'){
    s += '<path d="M28.5 50 q-2 -31 21.5 -31 q23.5 0 21.5 31 q-3 7 -7.5 4.5 q2 -25 -14 -25 q-16 0 -14 25 q-4.5 2.5 -7.5 -4.5 z" fill="' + h + '"/>';
    s += '<path d="M36 30 q9 -7 20 -5" stroke="' + hairL + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>';
  } else if(hs === 'bun'){
    s += '<circle cx="50" cy="17.5" r="8.6" fill="' + hairD + '"/>';
    s += '<circle cx="47.5" cy="15.5" r="4.4" fill="' + hairL + '" opacity=".45"/>';
    s += '<path d="M30.5 44 q0 -22.5 19.5 -22.5 q19.5 0 19.5 22.5 q-7 -11.5 -19.5 -11.5 q-12.5 0 -19.5 11.5 z" fill="' + h + '"/>';
  }
  s += '<path d="M38.6 37.4 q4.4 -2.2 8.4 -.6" stroke="' + hairD + '" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".75"/>';
  s += '<path d="M53 36.8 q4 -1.6 8.4 .6" stroke="' + hairD + '" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".75"/>';
  s += '<ellipse cx="42.6" cy="44.4" rx="4" ry="4.8" fill="#fff"/><ellipse cx="57.4" cy="44.4" rx="4" ry="4.8" fill="#fff"/>';
  s += '<circle cx="43.2" cy="45" r="2.7" fill="#33231A"/><circle cx="56.8" cy="45" r="2.7" fill="#33231A"/>';
  s += '<circle cx="43.9" cy="43.8" r="1.05" fill="#fff"/><circle cx="57.5" cy="43.8" r="1.05" fill="#fff"/>';
  s += '<circle cx="42.2" cy="46.4" r=".55" fill="#fff" opacity=".8"/><circle cx="55.8" cy="46.4" r=".55" fill="#fff" opacity=".8"/>';
  s += '<ellipse cx="36" cy="51.2" rx="4.4" ry="2.5" fill="#F0836F" opacity=".32"/><ellipse cx="64" cy="51.2" rx="4.4" ry="2.5" fill="#F0836F" opacity=".32"/>';
  s += '<path d="M50.6 48.6 q-1.4 2.6 .4 3.1" stroke="' + shade(skin, -0.34) + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  s += '<path d="M45.8 53.6 q4.2 4.2 8.4 0" stroke="#A9663F" stroke-width="2.1" fill="none" stroke-linecap="round"/>';
  var acc = p.acc;
  if(acc === 'beret'){
    s += '<path d="M26 30 q4 -16 24 -16 q20 0 24 14 q-24 8 -48 2 z" fill="#C8455C"/>';
    s += '<path d="M32 25 q12 -7 26 -3" stroke="#E37A8C" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>';
    s += '<circle cx="50" cy="11.5" r="3.6" fill="#B33A50"/>';
    s += '<path d="M24 44 q6 8 6 18 q-6 -8 -6 -18 z" fill="#B33A50"/>';
  } else if(acc === 'glasses'){
    s += '<g fill="none" stroke="#3B2A1A" stroke-width="2"><circle cx="42.6" cy="44.4" r="7.4"/><circle cx="57.4" cy="44.4" r="7.4"/><path d="M50 44 h0"/><path d="M35.2 43.2 h-4.4"/><path d="M64.8 43.2 h4.4"/></g>';
    s += '<path d="M38 40.4 q4 -2 8 -1" stroke="#fff" stroke-width="1.4" fill="none" opacity=".55"/>';
  } else if(acc === 'ears'){
    s += '<path d="M30 26 q20 -14 40 0" stroke="#8B5E3C" stroke-width="4" fill="none"/>';
    s += '<path d="M33 24 l-5 -12 l11 4 z" fill="#8B5E3C"/><path d="M67 24 l5 -12 l-11 4 z" fill="#8B5E3C"/>';
    s += '<path d="M33 22 l-3 -7 l6 2 z" fill="#E7B9A0"/><path d="M67 22 l3 -7 l-6 2 z" fill="#E7B9A0"/>';
    s += '<circle cx="50" cy="80" r="5" fill="#FFF3E2"/><circle cx="48" cy="79" r="1.3" fill="#8B5E3C"/><circle cx="52" cy="79" r="1.3" fill="#8B5E3C"/>';
  } else if(acc === 'cap'){
    s += '<path d="M28.5 30 q2 -14.5 21.5 -14.5 q19.5 0 21.5 14.5 z" fill="#C9873C"/>';
    s += '<path d="M33 24 q11 -6 24 -3" stroke="#E0A55E" stroke-width="2" fill="none" opacity=".8"/>';
    s += '<path d="M28.5 30 q22 6 43 0 q0 5.5 -21.5 5.5 q-21.5 0 -21.5 -5.5 z" fill="#B4762F"/>';
    s += '<path d="M50 31 q14 0 20 6 q-14 2 -20 -6 z" fill="#A96B27"/>';
  } else if(acc === 'flag'){
    s += '<rect x="38" y="76" width="13" height="9" rx="1.5" fill="#20386B"/>';
    s += '<path d="M38 76 h13 M38 80.5 h13 M44.5 76 v9" stroke="#fff" stroke-width="1.6"/>';
    s += '<path d="M38 76 h13 M38 80.5 h13 M44.5 76 v9" stroke="#C8455C" stroke-width="1.6" stroke-dasharray="2 2"/>';
  }
  s += '<path d="M11 38 a44 44 0 0 1 23 -25" stroke="#fff" stroke-width="3" fill="none" opacity=".28" stroke-linecap="round"/>';
  s += '</svg>';
  return s;
}

/* ---------- sound ---------- */
var AC = null;
function ac(){
  if(!AC){ var C = window.AudioContext || window.webkitAudioContext; if(C) AC = new C(); }
  if(AC && AC.state === 'suspended') AC.resume();
  return AC;
}
function tone(freq, dur, type, vol, delay){
  if(!state.sound) return;
  var c = ac(); if(!c) return;
  var t0 = c.currentTime + (delay || 0);
  var o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol || 0.13, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function sOk(){ tone(660, 0.11, 'sine', 0.12); tone(880, 0.14, 'sine', 0.11, 0.09); }
function sBad(){ tone(240, 0.16, 'triangle', 0.11); tone(170, 0.2, 'triangle', 0.09, 0.12); }
function sTap(){ tone(520, 0.05, 'sine', 0.05); }
function sWin(){ [523,659,784,1046].forEach(function(f, i){ tone(f, 0.18, 'sine', 0.12, i * 0.105); }); }

/* ---------- helpers ---------- */
function $(sel){ return document.querySelector(sel); }
function el(tag, cls, html){
  var n = document.createElement(tag);
  if(cls) n.className = cls;
  if(html !== undefined) n.innerHTML = html;
  return n;
}
var toastTimer = null;
function toast(msg){
  var t = $('#toast');
  if(!t){ t = el('div', 'toast'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2400);
}
function esc(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function shuffle(a0){
  var a = a0.slice(), i, j, t;
  for(i = a.length - 1; i > 0; i--){ j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function norm(s){
  return String(s).toLowerCase().replace(/ё/g,'е').replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();
}
function courseById(id){
  for(var i = 0; i < COURSES.length; i++){ if(COURSES[i].id === id) return COURSES[i]; }
  return null;
}
function lessonKey(cid, idx){ return (state.grade || 'all') + ':' + cid + ':' + idx; }
function gtasks(cid, idx){
  var key = cid + ':' + idx;
  if(typeof GTASKS === 'undefined' || !GTASKS || !GTASKS[key] || !state.grade) return null;
  return GTASKS[key][state.grade] || null;
}
function tasksFor(cid, idx){
  var g = gtasks(cid, idx);
  if(g && g.length) return g;
  var c = courseById(cid);
  return c && c.lessons[idx] ? c.lessons[idx].tasks : [];
}
function lessonDone(cid, idx){ return !!state.done[lessonKey(cid, idx)]; }
function isUnlocked(cid, idx){ return idx === 0 || lessonDone(cid, idx - 1); }
function courseDone(cid){
  var c = courseById(cid), n = 0, i;
  if(!c) return 0;
  for(i = 0; i < c.lessons.length; i++){ if(lessonDone(cid, i)) n++; }
  return n;
}
function renderTop(){
  var s = state;
  $('#stats').innerHTML =
    '<div class="stat streak" title="Дней подряд">🔥<span class="n">' + (s.streak || 0) + '</span></div>' +
    '<div class="stat energy" title="Энергия">💛<span class="n">' + s.energy + '</span></div>' +
    '<div class="stat xp" title="Опыт">⭐<span class="n">' + s.xp + '</span></div>';
}
function confetti(){
  var box = el('div', 'confetti');
  var cols = ['#F5A623','#46B36B','#FF6B57','#4FB3B8','#9B7DF0','#FFD06A'], i;
  for(i = 0; i < 26; i++){
    var b = el('i');
    b.style.left = (4 + Math.random() * 92) + '%';
    b.style.top = '-14px';
    b.style.background = cols[i % cols.length];
    b.style.animationDuration = (1.1 + Math.random() * 0.9).toFixed(2) + 's';
    b.style.animationDelay = (Math.random() * 0.35).toFixed(2) + 's';
    box.appendChild(b);
  }
  document.body.appendChild(box);
  setTimeout(function(){ box.remove(); }, 2400);
}
/* ---------- screens ---------- */
function screen(html){ $('#screen').innerHTML = html; }
function plural(n, a, b, c){
  var n10 = n % 10, n100 = n % 100;
  if(n10 === 1 && n100 !== 11) return a;
  if(n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return b;
  return c;
}
function faceMini(ok){
  var c1 = ok ? '#46B36B' : '#FF6B57', m = ok ? 'M12 22 q8 7 16 0' : 'M12 26 q8 -6 16 0';
  return '<svg class="face" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="20" cy="20" r="18" fill="' + (ok ? '#EAF9EE' : '#FFF0ED') + '" stroke="' + c1 + '" stroke-width="2"/>' +
    '<circle cx="14" cy="16" r="2" fill="#3B2A1A"/><circle cx="26" cy="16" r="2" fill="#3B2A1A"/>' +
    '<path d="' + m + '" stroke="' + c1 + '" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
}
function render(){
  renderTop();
  if(!state.name || !state.grade){ view = 'onb'; return renderOnboarding(); }
  if(view === 'lesson' && run){
    if(run.stage === 'pick') return renderPick();
    if(run.stage === 'theory') return renderTheory();
    return renderLesson();
  }
  if(view === 'result' && run) return renderResult();
  view = 'home';
  renderHome();
}

/* onboarding */
var pickSet = null, pickName = '', pickGrade = null, onbStep = 0;
var GRADE_LIST = [5, 6, 7, 8];
function renderOnboarding(){
  if(!pickSet) pickSet = {};
  if(!pickName && state.name) pickName = state.name;
  if(!pickGrade && state.grade) pickGrade = state.grade;
  if(onbStep === 0) return renderGradeStep();
  var h = '<div class="onb">';
  h += '<div class="onbLia">' + liaSVG() + '</div>';
  h += '<h1>Привет! Я Лия</h1>';
  h += '<p class="lead">Я не учу — я болею за тебя. Выбери курсы и скажи, как тебя зовут.</p>';
  h += '<button class="gradePill big" data-act="onbGrade">' + pickGrade + ' класс <span>· изменить</span></button>';
  h += '<div class="pickGrid">';
  COURSES.forEach(function(c){
    h += '<button class="pickCard' + (pickSet[c.id] ? ' on' : '') + '" data-act="pick" data-id="' + c.id + '">';
    h += '<span class="pe">' + c.emoji + '</span><span>' + esc(c.short) + '</span><span class="tick">✓</span></button>';
  });
  h += '</div>';
  h += '<div class="nameRow"><label>Как тебя зовут</label>';
  h += '<input class="inp" id="nameInp" maxlength="16" autocomplete="off" placeholder="Например, Соня" value="' + esc(pickName) + '"></div>';
  h += '<button class="btn green" id="onbBtn" data-act="onbStart" disabled>Выбери хотя бы один курс</button>';
  h += '</div>';
  screen(h);
  var inp = $('#nameInp');
  inp.addEventListener('input', function(){ pickName = inp.value; onbBtn(); });
  inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); if(!$('#onbBtn').disabled) doOnbStart(); } });
  onbBtn();
  if(!pickName) setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 60);
}
function renderGradeStep(){
  var h = '<div class="onb">';
  h += '<div class="onbLia">' + liaSVG() + '</div>';
  h += '<h1>В каком ты классе?</h1>';
  h += '<p class="lead">Подберу задания по уровню: у каждого класса свой набор. Потом можно поменять — прогресс по классам не смешается.</p>';
  h += '<div class="gradeGrid">';
  GRADE_LIST.forEach(function(g){
    var on = pickGrade === g;
    h += '<button class="gradeCard' + (on ? ' on' : '') + '" data-act="onbSetGrade" data-i="' + g + '">';
    h += '<b>' + g + '</b><span>класс</span>' + (on ? '<i>✓</i>' : '') + '</button>';
  });
  h += '</div>';
  h += '<p class="note">Если ты в 9-м или старше — жми 8: задания будут посильнее.</p>';
  h += '<button class="btn green" data-act="onbNext"' + (pickGrade ? '' : ' disabled') + '>Дальше</button>';
  h += '</div>';
  screen(h);
  window.scrollTo(0, 0);
}
function onbBtn(){
  var b = $('#onbBtn'); if(!b) return;
  var n = Object.keys(pickSet || {}).length;
  var okName = (pickName || '').trim().length >= 2;
  b.disabled = !(n > 0 && okName);
  b.textContent = n > 0 ? 'Начать · ' + n + ' ' + plural(n, 'курс', 'курса', 'курсов') : 'Выбери хотя бы один курс';
}
function doOnbStart(){
  var n = Object.keys(pickSet || {}).length;
  if(!n || (pickName || '').trim().length < 2 || !pickGrade) return;
  state.name = pickName.trim();
  state.grade = pickGrade;
  state.courses = COURSES.map(function(c){ return c.id; }).filter(function(id){ return pickSet[id]; });
  state.active = state.courses[0];
  saveState(); sWin(); onbStep = 0; render();
}

/* home */
var LIA_LINES = [
  'Сегодня хороший день, чтобы понять что-то новое.',
  'Я рядом. Ошибки — это просто шаги.',
  'Один урок — и день уже не зря.',
  'Ты не обязана знать всё. Только чуть больше, чем вчера.',
  'Я болею за тебя. Даже когда молчу.'
];
function liaLine(){
  var n = state.xp + (state.streak || 0) + dayNum();
  return LIA_LINES[n % LIA_LINES.length];
}
function renderHome(){
  var c = courseById(state.active) || COURSES[0];
  var h = '<div class="hero"><div class="hTxt">';
  h += '<h1>Привет, ' + esc(state.name) + '!</h1><p>' + esc(liaLine()) + '</p></div>';
  h += '<span class="spark s1">✨</span><span class="spark s2">✨</span><span class="spark s3">✨</span>';
  h += '<div class="liaArt">' + liaSVG() + '</div></div>';
  h += '<div class="gradeBar"><button class="gradePill" data-act="gradeSheet"><b>' + (state.grade || 6) + ' класс</b><span>· изменить</span></button></div>';
  h += '<div class="chipRow">';
  state.courses.forEach(function(id){
    var cc = courseById(id); if(!cc) return;
    h += '<button class="chip' + (id === state.active ? ' on' : '') + '" data-act="switch" data-id="' + id + '">';
    h += '<span class="ce">' + cc.emoji + '</span>' + esc(cc.short);
    if(courseDone(id) === cc.lessons.length) h += '<span class="cdot"></span>';
    h += '</button>';
  });
  h += '<button class="chip" data-act="allCourses"><span class="ce">＋</span>Курсы</button>';
  h += '</div>';
  h += '<div class="sectionTitle"><h2>' + c.emoji + ' ' + esc(c.name) + '</h2>';
  h += '<span class="more">' + courseDone(c.id) + '/' + c.lessons.length + '</span></div>';
  h += '<div class="tree">';
  var chap = CHAPTERS[c.id] || [];
  c.lessons.forEach(function(l, i){
    var done = lessonDone(c.id, i), un = isUnlocked(c.id, i);
    if(i % 5 === 0){
      var cTitle = chap[i / 5] || ('Глава ' + (i / 5 + 1));
      var cDone = 0;
      for(var k = i; k < Math.min(i + 5, c.lessons.length); k++){ if(lessonDone(c.id, k)) cDone++; }
      h += '<div class="chapHead"><span class="chapNum">' + (i / 5 + 1) + '</span>';
      h += '<div><b>' + esc(cTitle) + '</b><i>' + cDone + ' / ' + Math.min(5, c.lessons.length - i) + ' пройдено</i></div></div>';
    }
    if(i > 0 && i % 5 !== 0) h += '<div class="link' + (lessonDone(c.id, i - 1) ? ' done' : '') + '"></div>';
    h += '<div class="nodeWrap"><button class="nodeBtn" data-act="lesson" data-id="' + c.id + '" data-i="' + i + '">';
    h += '<div class="node' + (done ? ' done' : (un ? ' open' : ' locked')) + '">';
    if(!un) h += '<span class="lock">🔒</span>';
    else if(done) h += '<span>✓</span>';
    else h += '<span>' + (i + 1) + '</span>';
    if(un && !done) h += '<span class="bubble">' + (i === 0 ? 'СТАРТ' : 'ДАЛЬШЕ') + '</span>';
    h += '</div></button>';
    h += '<p class="nodeLabel">' + esc(l.t) + '</p></div>';
  });
  h += '</div>';
  var seen = {};
  h += '<div class="team"><h3>Команда</h3><div class="teamRow">';
  state.courses.forEach(function(cid){
    var who = COURSE_WHO[cid]; if(!who || seen[who]) return;
    seen[who] = 1;
    var pp2 = PEOPLE[who];
    h += '<button class="teamCard" data-act="person" data-id="' + who + '">';
    h += '<div class="av">' + personSVG(who) + '</div><b>' + esc(pp2.name) + '</b><span>' + esc(pp2.role) + '</span></button>';
  });
  h += '</div></div>';
  h += '<p class="note">Лия рядом. Ошибаться можно.</p>';
  screen(h);
}

/* lesson */
function curTask(){
  return run && run.tasks ? (run.tasks[run.ti] || null) : null;
}
function minsLeft(){
  if(state.energy >= ENERGY_MAX) return 0;
  var left = ENERGY_MS - (Date.now() - (state.energyAt || Date.now()));
  return Math.max(1, Math.ceil(left / 60000));
}
function startLesson(cid, idx){
  if(!isUnlocked(cid, idx)){ toast('Сначала пройди предыдущий урок'); return; }
  if(state.energy <= 0){ toast('Энергия кончилась. Ещё ' + minsLeft() + ' мин 💛'); sBad(); return; }
  var wasFull = state.energy >= ENERGY_MAX;
  state.energy -= 1;
  if(wasFull) state.energyAt = Date.now();
  saveState();
  run = {cid:cid, idx:idx, stage:'pick', tv:null, tasks:tasksFor(cid, idx), ti:0, right:0, wrong:0, checked:false, correctNow:false, picked:null, answer:'', mErr:0, selL:null, matched:{}, matchedR:{}, order:[], pool:[]};
  beginTask();
  view = 'lesson';
  sTap();
  render();
}
function beginTask(){
  var t = curTask();
  run.checked = false; run.correctNow = false; run.picked = null; run.answer = '';
  run.mErr = 0; run.selL = null; run.matched = {}; run.matchedR = {};
  run.order = []; run.pool = [];
  if(t && t.type === 'order'){
    run.pool = shuffle(t.items.map(function(txt, i){ return {id:i, txt:txt, used:false}; }));
  }
  if(t && t.type === 'match'){
    run.rightOrder = shuffle(t.pairs.map(function(pr, i){ return {i:i, txt:pr[1]}; }));
  }
}
function taskReady(){
  var t = curTask(); if(!t) return false;
  if(t.type === 'choice') return run.picked !== null;
  if(t.type === 'input') return (run.answer || '').trim().length > 0;
  if(t.type === 'order') return run.order.length === t.items.length;
  if(t.type === 'match') return false;
  return false;
}
function footerHTML(){
  var t = curTask();
  var h = '<div class="fb">';
  if(run.checked){
    var pp = PEOPLE[COURSE_WHO[run.cid]];
    h += '<div class="fbMsg ' + (run.correctNow ? 'ok' : 'bad') + '">' + faceMini(run.correctNow);
    h += '<div><b>' + esc(run.correctNow ? pp.ok : pp.bad) + '</b>';
    if(t && t.why) h += '<span class="why">' + esc(t.why) + '</span>';
    h += '</div></div>';
    var last = run.ti >= run.tasks.length - 1;
    h += '<button class="btn green" data-act="next">' + (last ? 'К результату' : 'Дальше') + '</button>';
  } else {
    var ready = taskReady();
    h += '<button class="btn green" id="checkBtn" data-act="check"' + (ready ? '' : ' disabled') + '>Проверить</button>';
  }
  h += '</div>';
  return h;
}
function theoryOf(cid, idx){
  if(typeof THEORY === 'undefined' || !THEORY) return null;
  return THEORY[cid + ':' + idx] || null;
}
function charDock(){
  var who = COURSE_WHO[run.cid], pp = PEOPLE[who];
  var h = '<div class="charDock">';
  h += '<button class="cdBtn" data-act="backPick" aria-label="Сменить подачу"><span class="cdAva">' + personSVG(who) + '</span><span class="cdQ">?</span></button>';
  h += '<span class="cdName">' + esc(pp.name) + '</span>';
  h += '</div>';
  return h;
}
function theoryView(cid, idx){
  if(typeof TVIEWS === 'undefined' || !TVIEWS) return null;
  return TVIEWS[cid + ':' + idx] || null;
}
function renderTheory(){
  var tv = run.tv || 'lecture';
  if(tv === 'story') return renderStoryView();
  if(tv === 'quiz') return renderQuizView();
  if(tv === 'chat') return renderChatView();
  return renderLectureView();
}
function renderPick(){
  var c = courseById(run.cid), l = c.lessons[run.idx];
  var who = COURSE_WHO[c.id], pp = PEOPLE[who], v = theoryView(run.cid, run.idx);
  var has = {story: !!(v && v.story), quiz: !!(v && v.quiz), chat: !!(v && v.chat)};
  var h = '<div class="theory pickView">';
  h += '<div class="thTop"><button class="closeX" data-act="exit">✕</button><span class="thBadge">Урок ' + (run.idx + 1) + '</span></div>';
  h += '<p class="thCourse">' + esc(c.name) + '</p>';
  h += '<h2 class="thTitle">' + esc(l.t) + '</h2>';
  h += '<p class="pickLead">Как хочешь разобрать тему?</p>';
  h += '<div class="pickGrid">';
  h += '<button class="pickCard" data-act="pickView" data-view="lecture"><span class="pcEmoji">📘</span><b>Лекция</b><span>Коротко и по делу: правило, примеры, шпаргалка</span></button>';
  h += '<button class="pickCard' + (has.story ? '' : ' soon') + '" data-act="pickView" data-view="story"><span class="pcEmoji">🎭</span><b>История</b><span>Сценка с героями: правило оживает в диалоге</span></button>';
  h += '<button class="pickCard' + (has.quiz ? '' : ' soon') + '" data-act="pickView" data-view="quiz"><span class="pcEmoji">💬</span><b>С вопросами</b><span>Герой объясняет по шагам и проверяет, поняла ли ты</span></button>';
  h += '<button class="pickCard' + (has.chat ? '' : ' soon') + '" data-act="pickView" data-view="chat"><span class="pcEmoji">📱</span><b>Переписка</b><span>Чат: можно спросить героя, он ответит</span></button>';
  h += '</div>';
  h += '<p class="note">Задания одинаковые — меняется только объяснение.</p>';
  h += '</div>';
  screen(h);
  window.scrollTo(0, 0);
}
function thHead(kind){
  var h = '<div class="thTop"><button class="closeX" data-act="exit">✕</button>';
  h += '<span class="thBadge">' + kind + ' · урок ' + (run.idx + 1) + '</span>';
  h += '<button class="thSwap" data-act="backPick">сменить</button></div>';
  return h;
}
function renderLectureView(){
  var c = courseById(run.cid), l = c.lessons[run.idx];
  var who = COURSE_WHO[c.id], pp = PEOPLE[who], th = theoryOf(run.cid, run.idx);
  var h = '<div class="theory">';
  h += '<div class="thTop"><button class="closeX" data-act="exit">✕</button>';
  h += '<span class="thBadge">Лекция · урок ' + (run.idx + 1) + '</span><button class="thSwap" data-act="backPick">сменить</button></div>';
  h += '<div class="thHero"><div class="thAva">' + personSVG(who) + '</div>';
  h += '<div class="thSay"><b>' + esc(pp.name) + '</b><span>' + esc(pp.hi) + '</span></div></div>';
  h += '<p class="thCourse">' + esc(c.name) + '</p>';
  h += '<h2 class="thTitle">' + esc(l.t) + '</h2>';
  if(th){
    h += '<p class="thLead">' + esc(th.lead) + '</p>';
    h += '<ul class="thList">';
    th.bullets.forEach(function(b){ h += '<li>' + esc(b) + '</li>'; });
    h += '</ul>';
    h += '<div class="thRule"><span>Запомни</span><b>' + esc(th.rule) + '</b></div>';
    if(th.ex) h += '<div class="thEx"><span>Пример</span><p>' + esc(th.ex) + '</p></div>';
  } else {
    h += '<p class="thLead">Сейчас разберём тему и сразу проверим на заданиях.</p>';
  }
  h += '<div class="thHint">Дальше — ' + run.tasks.length + ' задания. Можно ошибаться: разбор будет после каждого.</div>';
  h += '<div class="footerBar"><button class="btn green" data-act="toTasks">Понятно, к заданиям</button></div>';
  h += '</div>';
  screen(h);
  window.scrollTo(0, 0);
}
function renderStoryView(){
  var c = courseById(run.cid), l = c.lessons[run.idx], v = theoryView(run.cid, run.idx), st = v && v.story;
  var h = '<div class="theory storyView">' + thHead('История');
  h += '<p class="thCourse">' + esc(c.name) + '</p><h2 class="thTitle">' + esc(l.t) + '</h2>';
  if(!st){
    h += '<p class="thLead">Сценки для этого урока пока нет — открой лекцию.</p>';
  } else {
    if(st.scene) h += '<p class="stScene">' + esc(st.scene) + '</p>';
    h += '<div class="stLines">';
    st.lines.forEach(function(x){
      h += '<div class="stRow"><span class="stAva">' + x[0] + '</span><div class="stBub"><b>' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></div></div>';
    });
    h += '</div>';
    if(st.moral) h += '<div class="thRule"><span>Правило из сценки</span><b>' + esc(st.moral) + '</b></div>';
  }
  h += '<div class="footerBar"><button class="btn green" data-act="toTasks">Понятно, к заданиям</button></div></div>';
  screen(h);
  window.scrollTo(0, 0);
}
function renderQuizView(){
  var c = courseById(run.cid), l = c.lessons[run.idx], v = theoryView(run.cid, run.idx), qz = v && v.quiz;
  var h = '<div class="theory quizView">' + thHead('С вопросами');
  h += '<p class="thCourse">' + esc(c.name) + '</p><h2 class="thTitle">' + esc(l.t) + '</h2>';
  if(!qz || !qz.length){
    h += '<p class="thLead">Разбора с вопросами для этого урока пока нет — открой лекцию.</p>';
    h += '<div class="footerBar"><button class="btn green" data-act="toTasks">К заданиям</button></div></div>';
    screen(h); window.scrollTo(0, 0); return;
  }
  var st = run.qz || (run.qz = {at:0, picked:null, checked:false});
  if(st.at >= qz.length) st.at = qz.length - 1;
  var s = qz[st.at];
  qz.forEach(function(x, i){
    if(i > st.at) return;
    var live = (i === st.at);
    h += '<div class="qzStep' + (live ? '' : ' done') + '">';
    h += '<p class="qzSay">' + esc(x.s) + '</p>';
    if(!live){
      h += '<p class="qzDone">✓ ' + esc(x.o[x.a]) + '</p>';
    } else {
      h += '<p class="qzQ">' + esc(x.q) + '</p><div class="opts">';
      x.o.forEach(function(o, j){
        var cls = 'opt';
        if(st.checked){ if(j === x.a) cls += ' ok'; else if(j === st.picked) cls += ' bad'; }
        h += '<button class="' + cls + '" data-act="qzPick" data-i="' + j + '"' + (st.checked ? ' disabled' : '') + '>';
        h += '<span class="key">' + ['A','B','C','D'][j] + '</span>' + esc(o) + '</button>';
      });
      h += '</div>';
      if(st.checked){
        h += '<div class="qzWhy ' + (st.picked === x.a ? 'good' : 'bad') + '">' + (st.picked === x.a ? 'Верно! ' : 'Не совсем. ') + esc(x.why) + '</div>';
      }
    }
    h += '</div>';
  });
  var last = st.at >= qz.length - 1;
  h += '<div class="footerBar">';
  if(!st.checked) h += '<button class="btn green" data-act="qzWait" disabled>Выбери ответ</button>';
  else if(!last) h += '<button class="btn green" data-act="qzNext">Дальше</button>';
  else h += '<button class="btn green" data-act="toTasks">Понятно, к заданиям</button>';
  h += '</div></div>';
  screen(h);
  window.scrollTo(0, 0);
}
function renderChatView(){
  var c = courseById(run.cid), l = c.lessons[run.idx], v = theoryView(run.cid, run.idx), ch = v && v.chat;
  var who = ch && ch.with ? ch.with : COURSE_WHO[c.id], pp = PEOPLE[who];
  var h = '<div class="theory chatView">' + thHead('Переписка');
  h += '<p class="thCourse">' + esc(c.name) + '</p><h2 class="thTitle">' + esc(l.t) + '</h2>';
  if(!ch){
    h += '<p class="thLead">Переписки для этого урока пока нет — открой лекцию.</p>';
    h += '<div class="footerBar"><button class="btn green" data-act="toTasks">К заданиям</button></div></div>';
    screen(h); window.scrollTo(0, 0); return;
  }
  var st = run.ch || (run.ch = {used:{}, log: ch.msgs.slice()});
  h += '<div class="chHead"><span class="chAva">' + personSVG(who) + '</span><div><b>' + esc(pp.name) + '</b><span>онлайн</span></div></div>';
  h += '<div class="chBox">';
  st.log.forEach(function(m){
    h += '<div class="chMsg ' + (m[0] === 'me' ? 'me' : 'them') + '"><p>' + esc(m[1]) + '</p></div>';
  });
  h += '</div>';
  h += '<p class="chHint">Быстрые вопросы:</p><div class="chQs">';
  ch.qs.forEach(function(q, i){
    h += '<button class="chQ' + (st.used[i] ? ' used' : '') + '" data-act="chAsk" data-i="' + i + '"' + (st.used[i] ? ' disabled' : '') + '>' + esc(q[0]) + '</button>';
  });
  h += '</div>';
  h += '<div class="footerBar"><button class="btn green" data-act="toTasks">Понятно, к заданиям</button></div></div>';
  screen(h);
  window.scrollTo(0, 0);
  var box = document.querySelector('.chBox');
  if(box) box.scrollTop = box.scrollHeight;
}
function renderLesson(){
  var c = courseById(run.cid), l = c.lessons[run.idx], t = curTask();
  if(!t){ return finishLesson(); }
  var total = run.tasks.length;
  var pct = Math.round(((run.ti + (run.checked ? 1 : 0)) / total) * 100);
  var h = '<div class="lessonHead"><button class="closeX" data-act="exit">✕</button>';
  h += '<div class="prog"><i style="width:' + pct + '%"></i></div>';
  h += '<span class="taskHint" style="margin:0">' + (run.ti + 1) + '/' + total + '</span></div>';
  h += '<p class="taskHint">' + esc(PEOPLE[COURSE_WHO[c.id]].name) + ' · ' + esc(l.t) + '</p>';
  h += '<h2 class="taskQ">' + esc(t.q) + '</h2>';
  if(t.type === 'choice'){
    h += '<div class="opts">';
    var keys = ['A','B','C','D'];
    t.opts.forEach(function(o, i){
      var cls = 'opt';
      if(run.checked){
        if(i === t.a) cls += ' ok';
        else if(i === run.picked) cls += ' bad';
      } else if(i === run.picked) cls += ' sel';
      h += '<button class="' + cls + '" data-act="pickOpt" data-i="' + i + '"' + (run.checked ? ' disabled' : '') + '>';
      h += '<span class="key">' + keys[i] + '</span>' + esc(o) + '</button>';
    });
    h += '</div>';
  } else if(t.type === 'input'){
    h += '<input class="inp" id="ansInp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t.ph || 'Напиши ответ') + '" value="' + esc(run.answer || '') + '"' + (run.checked ? ' disabled' : '') + '>';
  } else if(t.type === 'match'){
    h += '<p class="taskHint">Нажми слева, потом справа</p><div class="matchWrap"><div class="mCol">';
    t.pairs.forEach(function(pr, i){
      var done = !!run.matched[i];
      h += '<button class="mItem' + (done ? ' done' : (run.selL === i ? ' sel' : '')) + '" data-act="mL" data-i="' + i + '"' + (done || run.checked ? ' disabled' : '') + '>' + esc(pr[0]) + '</button>';
    });
    h += '</div><div class="mCol">';
    run.rightOrder.forEach(function(r){
      var done = !!run.matchedR[r.i];
      h += '<button class="mItem' + (done ? ' done' : '') + '" data-act="mR" data-i="' + r.i + '"' + (done || run.checked ? ' disabled' : '') + '>' + esc(r.txt) + '</button>';
    });
    h += '</div></div>';
  } else if(t.type === 'order'){
    h += '<p class="taskHint">Собери по порядку</p><div class="orderList">';
    if(!run.order.length) h += '<p class="note">Пока пусто — жми на карточки ниже.</p>';
    run.order.forEach(function(o, i){
      h += '<button class="oItem" data-act="ordBack" data-i="' + i + '"' + (run.checked ? ' disabled' : '') + '><span class="num">' + (i + 1) + '</span>' + esc(o.txt) + '</button>';
    });
    h += '</div><div class="pool">';
    run.pool.forEach(function(o){
      if(o.used) return;
      h += '<button class="poolItem" data-act="ordPick" data-i="' + o.id + '"' + (run.checked ? ' disabled' : '') + '>' + esc(o.txt) + '</button>';
    });
    h += '</div>';
  }
  h += charDock();
  h += '<div class="footerBar" id="footer">' + footerHTML() + '</div>';
  screen(h);
  var inp = $('#ansInp');
  if(inp){
    inp.addEventListener('input', function(){ run.answer = inp.value; refreshFooter(); });
    inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); if(taskReady()) checkAnswer(); } });
  }
}
function refreshFooter(){
  var f = $('#footer'); if(f) f.innerHTML = footerHTML();
}
function checkAnswer(){
  var t = curTask(); if(!t || run.checked) return;
  var ok = false;
  if(t.type === 'choice'){ ok = run.picked === t.a; }
  else if(t.type === 'input'){
    var v = norm(run.answer || '');
    ok = t.a.some(function(x){ return norm(x) === v; });
  }
  else if(t.type === 'order'){
    ok = run.order.length === t.items.length && run.order.every(function(o, i){ return o.txt === t.items[i]; });
  }
  run.checked = true; run.correctNow = ok;
  if(ok){ run.right++; sOk(); } else { run.wrong++; sBad(); }
  render();
  setTimeout(function(){ var f = $('#footer'); if(f && f.scrollIntoView) f.scrollIntoView({block:'nearest'}); }, 40);
}
function nextTask(){
  if(run.ti >= run.tasks.length - 1) return finishLesson();
  run.ti++;
  beginTask();
  sTap();
  render();
  window.scrollTo(0, 0);
}
function finishLesson(){
  var c = courseById(run.cid), l = c.lessons[run.idx];
  var stars = run.wrong === 0 ? 3 : (run.wrong <= 2 ? 2 : 1);
  var bonus = run.wrong === 0 ? 15 : 0;
  var gain = run.right * 10 + bonus + 5;
  state.xp += gain;
  state.done[lessonKey(run.cid, run.idx)] = stars;
  var today = todayStr();
  if(state.lastDay !== today){
    var y = new Date(); y.setDate(y.getDate() - 1);
    var ym = ('0' + (y.getMonth() + 1)).slice(-2), yd = ('0' + y.getDate()).slice(-2);
    var ystr = y.getFullYear() + '-' + ym + '-' + yd;
    state.streak = state.lastDay === ystr ? (state.streak || 0) + 1 : 1;
    state.lastDay = today;
  }
  run.stars = stars; run.gain = gain;
  saveState();
  view = 'result';
  sWin();
  render();
  if(stars >= 2) confetti();
}
function renderResult(){
  var c = courseById(run.cid), l = c.lessons[run.idx];
  var pp = PEOPLE[COURSE_WHO[run.cid]];
  var stars = run.stars || 1;
  var h = '<div class="result">';
  h += '<div class="liaBig">' + liaSVG('m-cheer') + '</div>';
  h += '<h2>Урок пройден!</h2>';
  h += '<p class="sub">' + esc(c.name) + ' · ' + esc(l.t) + '</p>';
  h += '<p class="starsBig">' + '★★★'.slice(0, stars) + '<span class="off">' + '★★★'.slice(stars) + '</span></p>';
  h += '<div class="resStats">';
  h += '<div class="resStat"><span class="v">' + run.right + '</span><span class="k">верно</span></div>';
  h += '<div class="resStat"><span class="v">' + run.wrong + '</span><span class="k">ошибок</span></div>';
  h += '<div class="resStat"><span class="v">+' + run.gain + '</span><span class="k">⭐ опыта</span></div>';
  h += '</div>';
  h += '<div class="replica"><div class="ava">' + personSVG(COURSE_WHO[run.cid]) + '</div>';
  h += '<div class="txt"><b>' + esc(pp.name) + '</b>' + esc(run.wrong === 0 ? pp.ok : pp.bad) + '</div></div>';
  var isLast = run.idx >= c.lessons.length - 1;
  if(!isLast) h += '<button class="btn green" data-act="nextLesson">Следующий урок</button>';
  h += '<button class="btn ghost" data-act="exit">К дереву уроков</button>';
  h += '<p class="note">' + esc(stars === 3 ? 'Идеально. Лия гордится.' : 'Главное — не идеально, а дальше.') + '</p>';
  h += '</div>';
  screen(h);
}

/* sheet */
function openSheet(html){
  $('#sheet').innerHTML = html;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSheet(){
  $('#modal').hidden = true;
  $('#sheet').innerHTML = '';
  document.body.style.overflow = '';
}
function openPerson(id){
  var pp = PEOPLE[id]; if(!pp) return;
  var h = '<div class="personCard"><div class="pcAv">' + personSVG(id) + '</div>';
  h += '<h2>' + esc(pp.name) + ', ' + pp.age + '</h2>';
  h += '<p class="sub">' + esc(pp.role) + '</p>';
  h += '<p class="bubbleLine">«' + esc(pp.hi) + '»</p>';
  h += '<button class="btn green" data-act="closeSheet">Понятно</button></div>';
  openSheet(h);
}
function openGrades(){
  var h = '<h2>Класс</h2><p class="sub">Задания подбираются под класс, а прогресс у каждого класса свой.</p><div class="gradeGrid small">';
  GRADE_LIST.forEach(function(g){
    var on = state.grade === g;
    h += '<button class="gradeCard' + (on ? ' on' : '') + '" data-act="setGrade" data-i="' + g + '"><b>' + g + '</b><span>класс</span>' + (on ? '<i>✓</i>' : '') + '</button>';
  });
  h += '</div><p class="note">Смена класса не стирает прогресс: вернёшься — всё на месте.</p><button class="btn green" data-act="closeSheet">Готово</button>';
  openSheet(h);
}
function setGrade(g){
  if(!g) return;
  state.grade = g;
  saveState(); sTap(); closeSheet(); render();
}
function openCourses(){
  var h = '<h2>Курсы</h2><p class="sub">Выбери, что учить. Можно сколько угодно.</p><div class="pickGrid">';
  COURSES.forEach(function(c){
    var on = state.courses.indexOf(c.id) >= 0;
    h += '<button class="pickCard' + (on ? ' on' : '') + '" data-act="toggleCourse" data-id="' + c.id + '">';
    h += '<span class="pe">' + c.emoji + '</span><span>' + esc(c.short) + '</span><span class="tick">✓</span></button>';
  });
  h += '</div><button class="btn green" data-act="closeSheet">Готово</button>';
  openSheet(h);
}

/* events */
document.addEventListener('click', function(e){
  var t = e.target.closest('[data-act]');
  if(!t){
    if(e.target.hasAttribute && e.target.hasAttribute('data-close')) closeSheet();
    return;
  }
  var act = t.getAttribute('data-act');
  var id = t.getAttribute('data-id');
  var i = parseInt(t.getAttribute('data-i'), 10);
  if(act === 'pick'){
    if(pickSet[id]) delete pickSet[id]; else pickSet[id] = 1;
    sTap(); renderOnboarding(); return;
  }
  if(act === 'onbStart'){ doOnbStart(); return; }
  if(act === 'onbSetGrade'){ pickGrade = i; sTap(); renderOnboarding(); return; }
  if(act === 'onbNext'){ if(!pickGrade){ toast('Сначала выбери класс'); return; } if(state.name){ state.grade = pickGrade; saveState(); sTap(); render(); return; } onbStep = 1; sTap(); renderOnboarding(); return; }
  if(act === 'onbGrade'){ onbStep = 0; renderOnboarding(); return; }
  if(act === 'gradeSheet'){ openGrades(); return; }
  if(act === 'setGrade'){ setGrade(i); return; }
  if(act === 'switch'){ state.active = id; saveState(); sTap(); render(); return; }
  if(act === 'allCourses'){ openCourses(); return; }
  if(act === 'toggleCourse'){
    var k = state.courses.indexOf(id);
    if(k >= 0){ if(state.courses.length === 1){ toast('Хотя бы один курс должен остаться'); return; } state.courses.splice(k, 1); }
    else { state.courses.push(id); }
    if(state.courses.indexOf(state.active) < 0) state.active = state.courses[0];
    saveState(); renderTop(); render(); openCourses(); return;
  }
  if(act === 'person'){ openPerson(id); return; }
  if(act === 'closeSheet'){ closeSheet(); render(); return; }
  if(act === 'lesson'){ startLesson(id, i); return; }
  if(act === 'pickOpt'){ if(run && !run.checked){ run.picked = i; sTap(); renderLesson(); } return; }
  if(act === 'mL'){ if(run && !run.checked){ run.selL = (run.selL === i ? null : i); sTap(); renderLesson(); } return; }
  if(act === 'mR'){ matchRight(i); return; }
  if(act === 'ordPick'){
    if(!run || run.checked) return;
    var it = null;
    run.pool.forEach(function(o){ if(o.id === i) it = o; });
    if(!it || it.used) return;
    it.used = true; run.order.push(it); sTap(); renderLesson(); return;
  }
  if(act === 'ordBack'){
    if(!run || run.checked) return;
    var o2 = run.order.splice(i, 1)[0];
    if(o2) o2.used = false;
    sTap(); renderLesson(); return;
  }
  if(act === 'pickView'){
    if(!run) return; run.tv = t.getAttribute('data-view') || 'lecture';
    run.qz = null; run.ch = null; run.stage = 'theory'; sTap(); render(); return;
  }
  if(act === 'backPick'){ if(!run) return; run.stage = 'pick'; sTap(); render(); return; }
  if(act === 'qzPick'){
    if(!run) return; var vq = theoryView(run.cid, run.idx); var qz = vq && vq.quiz;
    if(!qz) return; var stq = run.qz; if(!stq || stq.checked) return;
    stq.picked = i; stq.checked = true;
    if(i === qz[stq.at].a) sOk(); else sBad();
    renderQuizView(); return;
  }
  if(act === 'qzNext'){
    if(!run || !run.qz) return; run.qz.at++; run.qz.picked = null; run.qz.checked = false; sTap(); renderQuizView(); return;
  }
  if(act === 'chAsk'){
    if(!run) return; var vc = theoryView(run.cid, run.idx); var ch = vc && vc.chat;
    if(!ch || !ch.qs[i]) return; var stc = run.ch || (run.ch = {used:{}, log: ch.msgs.slice()});
    if(stc.used[i]) return; stc.used[i] = 1;
    stc.log.push(['me', ch.qs[i][0]]); stc.log.push(['them', ch.qs[i][1]]);
    sTap(); renderChatView(); return;
  }
  if(act === 'toTasks'){ if(!run) return; run.stage = 'tasks'; beginTask(); sTap(); render(); window.scrollTo(0, 0); return; }
  if(act === 'theory'){ if(!run) return; run.stage = 'theory'; sTap(); render(); return; }
  if(act === 'check'){ checkAnswer(); return; }
  if(act === 'next'){ nextTask(); return; }
  if(act === 'exit'){ run = null; view = 'home'; render(); window.scrollTo(0, 0); return; }
  if(act === 'nextLesson'){
    var c2 = courseById(run.cid), nIdx = run.idx + 1;
    run = null; view = 'home';
    if(c2 && nIdx < c2.lessons.length) startLesson(c2.id, nIdx); else render();
    return;
  }
});
function matchRight(ri){
  if(!run || run.checked) return;
  if(run.selL === null){ toast('Сначала выбери слово слева'); return; }
  var t = curTask();
  if(t.pairs[run.selL][1] === t.pairs[ri][1]){
    run.matched[run.selL] = 1; run.matchedR[ri] = 1; run.selL = null; sOk();
    var all = t.pairs.every(function(_, k){ return run.matched[k]; });
    if(all){
      run.checked = true; run.correctNow = run.mErr === 0;
      if(run.correctNow){ run.right++; } else { run.wrong++; }
    }
    renderLesson();
  } else {
    run.mErr++; sBad();
    var el2 = document.querySelector('.mItem[data-act="mR"][data-i="' + ri + '"]');
    if(el2){ el2.classList.add('bad'); setTimeout(function(){ el2.classList.remove('bad'); }, 360); }
    toast('Не пара. Попробуй ещё');
  }
}

/* boot */
render();
