/* LiaLearn — Город персонажей (v1) */
var CITY_RING = [[500,150],[655,172],[790,232],[860,330],[790,428],[655,488],[500,510],[345,488],[210,428],[140,330],[210,232],[345,172]];
var CITY_HOME = {
  masha:{x:170,y:140,ring:10},
  denis:{x:340,y:118,ring:11},
  sasha:{x:500,y:104,ring:0},
  julia:{x:660,y:118,ring:1},
  ivan:{x:832,y:140,ring:2},
  larisa:{x:916,y:296,ring:3},
  zhanne:{x:86,y:326,ring:9},
  olga:{x:930,y:466,ring:4},
  arseny:{x:812,y:592,ring:4},
  zhenya:{x:660,y:640,ring:5},
  liza:{x:500,y:656,ring:6},
  lena:{x:344,y:640,ring:7},
  artem:{x:196,y:592,ring:8}
};
var CITY_SCHOOL = {x:500,y:320,gate:[500,432],ring:6};
var CITY_FRIEND = {masha:'zhenya',denis:'arseny',sasha:'lena',julia:'zhanne',ivan:'olga',larisa:'masha',olga:'ivan',arseny:'denis',zhenya:'liza',liza:'zhenya',lena:'sasha',artem:'larisa',zhanne:'julia'};
var CITY_PHASES = ['Утро','День','Вечер','Ночь'];
var CITY_PHASE_ICON = ['🌅','☀️','🌇','🌙'];
var CITY_BUILD = [
  {id:'fountain', name:'Фонтан на площади', emoji:'⛲', cost:40, x:500, y:462, desc:'Сюда приходят болтать между уроками.'},
  {id:'market', name:'Рынок', emoji:'🏪', cost:60, x:326, y:308, desc:'Ларьки с тетрадками и чаем.'},
  {id:'cinema', name:'Кинотеатр', emoji:'🎬', cost:80, x:674, y:308, desc:'Тут показывают сценки персонажей.'},
  {id:'stadium', name:'Стадион', emoji:'🏟', cost:100, x:500, y:196, desc:'Викторины на скорость.'},
  {id:'post', name:'Почта', emoji:'📮', cost:60, x:352, y:404, desc:'Письма от персонажей.'},
  {id:'greenhouse', name:'Оранжерея', emoji:'🪴', cost:90, x:648, y:404, desc:'Ежедневный росток-задание.'}
];
var cityRuntime = null;

function cityCidOf(id){
  for(var k in COURSE_WHO){ if(COURSE_WHO[k] === id) return k; }
  return null;
}
function cityStage(id){
  var cid = cityCidOf(id);
  if(!cid || typeof courseDone !== 'function') return 1;
  var d = courseDone(cid);
  return 1 + (d >= 5 ? 1 : 0) + (d >= 10 ? 1 : 0);
}
function cityWin(x, y, w, h, line){
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#FFF6DA" stroke="' + line + '" stroke-width="1"/>' +
    '<path d="M' + (x + w / 2) + ' ' + y + ' v' + h + ' M' + x + ' ' + (y + h / 2) + ' h' + w + '" stroke="' + line + '" stroke-width="1"/>';
}
function cityBaseHouse(p, st){
  var w = 80 + st * 7, h = 52 + st * 9, hw = w / 2;
  var wall = shade(p.bg, -0.12), wallD = shade(p.bg, -0.30), roof = shade(p.shirt, -0.04), roofD = shade(p.shirt, -0.32);
  var s = '';
  s += '<ellipse cx="0" cy="6" rx="' + (hw + 12) + '" ry="8" fill="#2E4A22" opacity=".16"/>';
  s += '<rect x="' + (-hw) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="4" fill="' + wall + '" stroke="' + wallD + '" stroke-width="1.6"/>';
  s += '<path d="M' + (-hw - 8) + ' ' + (-h) + ' L0 ' + (-h - 24 - st * 4) + ' L' + (hw + 8) + ' ' + (-h) + ' Z" fill="' + roof + '" stroke="' + roofD + '" stroke-width="2"/>';
  s += '<rect x="-10" y="-25" width="20" height="25" rx="3" fill="' + shade(p.shirt, -0.46) + '"/>';
  s += '<circle cx="5" cy="-12" r="1.6" fill="#FFE9B8"/>';
  s += cityWin(-hw + 9, -h + 11, 16, 14, wallD);
  s += cityWin(hw - 25, -h + 11, 16, 14, wallD);
  s += '<path d="M-16 ' + (-h) + ' h32" stroke="' + roofD + '" stroke-width="3" opacity=".5"/>';
  if(st >= 2) s += '<circle cx="0" cy="' + (-h - 13) + '" r="4.5" fill="#FFF3CE" stroke="' + roofD + '" stroke-width="1.4"/>';
  if(st >= 3) s += '<path d="M0 ' + (-h - 28) + ' v-16" stroke="' + roofD + '" stroke-width="2"/><path d="M0 ' + (-h - 44) + ' q13 5 0 10 z" fill="' + p.shirt + '"/>';
  return s;
}
function cityExtra(id, p, st, hw, h){
  var s = '', i, x;
  var dark = shade(p.shirt, -0.36);
  if(id === 'masha'){
    s += '<g fill="#FBF3E2" stroke="#C9B48C" stroke-width="1.2">';
    s += '<rect x="' + (-hw + 1) + '" y="' + (-h) + '" width="7" height="' + h + '"/>';
    s += '<rect x="' + (hw - 8) + '" y="' + (-h) + '" width="7" height="' + h + '"/>';
    s += '</g>';
    s += '<rect x="-74" y="-18" width="16" height="18" rx="2" fill="#EFE4CF" stroke="#C9B48C"/><circle cx="-66" cy="-24" r="7" fill="#DCCBAE" stroke="#C9B48C"/>';
    s += '<rect x="58" y="-18" width="16" height="18" rx="2" fill="#EFE4CF" stroke="#C9B48C"/><circle cx="66" cy="-24" r="7" fill="#DCCBAE" stroke="#C9B48C"/>';
    s += '<rect x="16" y="-6" width="20" height="5" fill="#C8455C"/><rect x="18" y="-11" width="16" height="5" fill="#46B36B"/><rect x="20" y="-16" width="12" height="5" fill="#F5A623"/>';
  } else if(id === 'denis'){
    s += '<rect x="' + (-hw - 7) + '" y="' + (-h - 9) + '" width="' + (hw * 2 + 14) + '" height="9" rx="2" fill="#7E8C99" stroke="#5E6C79" stroke-width="1.4"/>';
    s += '<path d="M0 ' + (-h - 9) + ' v-14 M-7 ' + (-h - 23) + ' h14" stroke="#5E6C79" stroke-width="2"/>';
    s += '<rect x="-20" y="' + (-h + 12) + '" width="40" height="22" rx="2" fill="#274156"/><path d="M-15 ' + (-h + 17) + ' h30 M-15 ' + (-h + 22) + ' h22 M-15 ' + (-h + 27) + ' h26" stroke="#9FD8E8" stroke-width="1.6"/>';
    s += '<circle cx="' + (hw - 16) + '" cy="-7" r="7" fill="#FFF3CE" stroke="#B99A5E" stroke-width="1.4"/><path d="M' + (hw - 16) + ' -7 v-4 M' + (hw - 16) + ' -7 h3" stroke="#8A6B34" stroke-width="1.2"/>';
  } else if(id === 'sasha'){
    s += '<path d="M' + (-hw - 8) + ' ' + (-h) + ' L0 ' + (-h - 24 - st * 4) + ' L' + (hw + 8) + ' ' + (-h) + ' Z" fill="#DDF4E8" opacity=".85" stroke="#9ACBB4" stroke-width="1.6"/>';
    s += '<path d="M0 ' + (-h - 24 - st * 4) + ' v-10 M-8 ' + (-h - 40) + ' h16" stroke="#6FA88C" stroke-width="2"/>';
    s += '<circle cx="-62" cy="-8" r="9" fill="#57A86B"/><circle cx="-52" cy="-6" r="7" fill="#3F8F55"/><circle cx="58" cy="-7" r="8" fill="#57A86B"/>';
    s += '<rect x="38" y="-14" width="14" height="14" rx="2" fill="#E3B96B" stroke="#B98F45"/><path d="M38 -9 h14 M38 -4 h14" stroke="#B98F45"/>';
  } else if(id === 'julia'){
    s += '<g stroke="#B96A55" stroke-width="1" opacity=".55">';
    for(i = 1; i < 4; i++) s += '<path d="M' + (-hw + 2) + ' ' + (-h + i * 12) + ' h' + (hw * 2 - 4) + '"/>';
    s += '</g>';
    s += '<rect x="' + (hw - 22) + '" y="' + (-h - 30) + '" width="14" height="26" fill="#A85A46" stroke="#7E3F30" stroke-width="1.4"/><rect x="' + (hw - 24) + '" y="' + (-h - 33) + '" width="18" height="5" rx="1.5" fill="#7E3F30"/>';
    s += '<path d="M' + (-hw + 4) + ' ' + (-h + 6) + ' q-8 18 2 34 q6 -14 2 -34 z" fill="#4E8A4B" opacity=".85"/>';
    s += '<circle cx="-46" cy="-6" r="5" fill="#4E8A4B" opacity=".8"/><circle cx="-38" cy="-10" r="4" fill="#5DA35A" opacity=".8"/>';
  } else if(id === 'ivan'){
    s += '<g stroke="#C9A15C" stroke-width="7" opacity=".75"><path d="M' + (-hw) + ' ' + (-h + 10) + ' h' + (hw * 2) + '"/><path d="M' + (-hw) + ' ' + (-h + 26) + ' h' + (hw * 2) + '"/></g>';
    s += '<rect x="-11" y="' + (-h - 16) + '" width="22" height="16" rx="2" fill="#FFF6DA" stroke="' + dark + '"/><circle cx="0" cy="' + (-h - 8) + '" r="5" fill="#FFD977"/>';
    s += '<path d="M0 ' + (-h - 16) + ' v-12 M-8 ' + (-h - 28) + ' h16 M-8 ' + (-h - 28) + ' l-4 -4 M8 ' + (-h - 28) + ' l4 -4" stroke="' + dark + '" stroke-width="2"/>';
    s += '<circle cx="56" cy="-9" r="10" fill="#7FB7D8" stroke="#4E7F9C" stroke-width="1.4"/><path d="M50 -12 q6 -4 12 0 M50 -6 q6 4 12 0" stroke="#4E7F9C" stroke-width="1.2" fill="none"/>';
  } else if(id === 'larisa'){
    s += '<path d="M' + (-hw - 4) + ' ' + (-h + 4) + ' h' + (hw * 2 + 8) + ' l-6 10 h' + (-hw * 2 + 4) + ' z" fill="#C8B4F5" stroke="#9B85D8" stroke-width="1.2"/>';
    s += '<rect x="' + (hw - 26) + '" y="-10" width="30" height="16" rx="4" fill="#E8DEFA" stroke="#B9A2E8"/><path d="M' + (hw - 26) + ' -10 q15 -12 30 0" stroke="#B9A2E8" stroke-width="2" fill="none"/>';
    s += '<rect x="-64" y="-4" width="26" height="4" rx="2" fill="#C8B4F5"/>';
    s += '<path d="M-64 -18 v14 M-38 -18 v14" stroke="#9B85D8" stroke-width="2"/>';
    s += '<rect x="-58" y="-34" width="20" height="14" rx="3" fill="#FFF9EC" stroke="#B9A2E8"/><path d="M-53 -29 h10 M-53 -25 h7" stroke="#9B85D8" stroke-width="1.4"/>';
  } else if(id === 'olga'){
    s += '<g fill="#FBF3E2" stroke="#CDB58D" stroke-width="1.2">';
    s += '<rect x="' + (-hw + 2) + '" y="' + (-h) + '" width="6" height="' + h + '"/>';
    s += '<rect x="' + (-hw + 16) + '" y="' + (-h) + '" width="6" height="' + h + '"/>';
    s += '<rect x="' + (hw - 22) + '" y="' + (-h) + '" width="6" height="' + h + '"/>';
    s += '<rect x="' + (hw - 8) + '" y="' + (-h) + '" width="6" height="' + h + '"/>';
    s += '</g>';
    s += '<path d="M' + (-hw - 9) + ' ' + (-h) + ' L0 ' + (-h - 30) + ' L' + (hw + 9) + ' ' + (-h) + ' Z" fill="#F2E6CE" stroke="#CDB58D" stroke-width="1.6"/>';
    s += '<path d="M-56 -20 q-7 -6 0 -10 q7 -4 7 6 q0 6 -7 4 z M56 -18 q-8 -5 -1 -10 q8 -3 8 6 q0 6 -7 4 z" fill="#C97B4A" stroke="#9E5B32"/>';
  } else if(id === 'arseny'){
    s += '<rect x="' + (hw - 20) + '" y="' + (-h - 26) + '" width="13" height="24" fill="#9A8B7B" stroke="#6E6255" stroke-width="1.2"/>';
    s += '<path d="M0 ' + (-h - 26) + ' v-14 M-14 ' + (-h - 34) + ' h28 M-14 ' + (-h - 34) + ' v-10 M14 ' + (-h - 34) + ' v-10" stroke="#6E6255" stroke-width="2"/>';
    s += '<path d="M-62 -6 v-26" stroke="#6E6255" stroke-width="2.4"/><circle cx="-62" cy="-34" r="2.6" fill="#6E6255"/>';
    s += '<path d="M-62 -34 l-11 -7 M-62 -34 l12 -8 M-62 -34 l1 -13" stroke="#8FA9C4" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="M30 0 l14 -14 M30 -8 l16 8" stroke="#7A6A58" stroke-width="2"/>';
  } else if(id === 'zhenya'){
    s += '<path d="M' + (-hw + 4) + ' ' + (-h) + ' a' + (hw - 4) + ' 34 0 0 1 ' + (hw * 2 - 8) + ' 0 z" fill="#DDF3EA" opacity=".9" stroke="#7FB3A1" stroke-width="1.4"/>';
    s += '<rect x="-34" y="-14" width="9" height="14" rx="2" fill="#BFE8DC" stroke="#5E9C87"/><path d="M-29.5 -14 v-6" stroke="#5E9C87" stroke-width="1.4"/>';
    s += '<rect x="-18" y="-18" width="8" height="18" rx="2" fill="#D8B7F0" stroke="#9A77BB"/>';
    s += '<path d="M22 -14 q6 -12 0 -22 q-6 -8 0 -16" stroke="#7ECB8F" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>';
    s += '<circle cx="56" cy="-16" r="7" fill="#9BE3A8" opacity=".5"/>';
  } else if(id === 'lena'){
    s += '<g stroke="#7C8F6A" stroke-width="1.2" opacity=".6">';
    for(i = 1; i < 4; i++) s += '<path d="M' + (-hw + 2) + ' ' + (-h + i * 11) + ' h' + (hw * 2 - 4) + '"/>';
    s += '</g>';
    s += '<path d="M' + (-hw - 6) + ' ' + (-h) + ' l' + (hw + 6) + ' -12 l' + (hw + 6) + ' 12 z" fill="#4E9E5F" stroke="#357A44" stroke-width="1.4"/>';
    s += '<rect x="' + (-hw + 8) + '" y="' + (-h - 16) + '" width="26" height="12" rx="2" fill="#2F4F6B" stroke="#1E3A50" transform="rotate(-12 ' + (-hw + 21) + ' ' + (-h - 10) + ')"/>';
    s += '<rect x="38" y="-16" width="15" height="16" rx="4" fill="#8FB7A0" stroke="#5E8A72"/><path d="M38 -10 h15" stroke="#5E8A72"/>';
    s += '<circle cx="-58" cy="-7" r="7" fill="#6FBF7A"/><circle cx="-50" cy="-4" r="5" fill="#4E9E5F"/>';
  } else if(id === 'artem'){
    s += '<g fill="#FBF3E2" stroke="#CDB58D" stroke-width="1.2">';
    for(i = 0; i < 4; i++) s += '<rect x="' + (-hw + 6 + i * 22) + '" y="' + (-h) + '" width="7" height="' + (h - 4) + '"/>';
    s += '</g>';
    s += '<path d="M' + (-hw - 10) + ' ' + (-h) + ' L0 ' + (-h - 30) + ' L' + (hw + 10) + ' ' + (-h) + ' Z" fill="#F2E6CE" stroke="#B49A6E" stroke-width="1.6"/>';
    s += '<path d="M0 ' + (-h - 30) + ' v-8 M-16 ' + (-h - 30) + ' h32" stroke="#8B6F45" stroke-width="2"/>';
    s += '<path d="M-16 ' + (-h - 30) + ' v8 M16 ' + (-h - 30) + ' v8" stroke="#8B6F45" stroke-width="1.4"/>';
    s += '<path d="M-16 ' + (-h - 22) + ' q-8 8 0 12 q8 -4 0 -12 z M16 ' + (-h - 22) + ' q-8 8 0 12 q8 -4 0 -12 z" stroke="#8B6F45" stroke-width="1.4" fill="none"/>';
    s += '<rect x="-30" y="-4" width="60" height="4" fill="#E2D3B4"/>';
  } else if(id === 'zhanne'){
    s += '<path d="M' + (-hw - 12) + ' 0 v-26 q' + (hw + 12) + ' -24 ' + (hw * 2 + 24) + ' 0 v26" fill="none" stroke="#8A7A6A" stroke-width="2.4"/>';
    s += '<path d="M' + (-hw - 12) + ' -18 h' + (hw * 2 + 24) + '" stroke="#8A7A6A" stroke-width="2"/>';
    s += '<path d="M' + (-hw - 4) + ' ' + (-h + 2) + ' h' + (hw * 2 + 8) + ' l-8 12 h' + (-hw * 2 + 8) + ' z" fill="#D98CA8" stroke="#A85E7C" stroke-width="1.2"/>';
    s += '<circle cx="62" cy="-8" r="12" fill="#BFE3F2" stroke="#7FAFC4" stroke-width="1.4"/><path d="M62 -20 v-6" stroke="#7FAFC4" stroke-width="2"/><circle cx="62" cy="-8" r="4" fill="#EAF8FF"/>';
  }
  return s;
}
function cityHouseSVG(id){
  var p = PEOPLE[id], pos = CITY_HOME[id], st = cityStage(id);
  if(!p || !pos) return '';
  var s = '<g class="cityHouse" transform="translate(' + pos.x + ',' + pos.y + ')">';
  if(id === 'liza'){
    var hwL = 52, hL = 40;
    s += '<ellipse cx="0" cy="6" rx="64" ry="8" fill="#2E4A22" opacity=".16"/>';
    s += '<rect x="' + (-hwL) + '" y="' + (-hL) + '" width="104" height="' + hL + '" rx="3" fill="' + shade(p.bg, -0.14) + '" stroke="' + shade(p.bg, -0.3) + '" stroke-width="1.6"/>';
    s += '<path d="M' + (-hwL - 6) + ' ' + (-hL) + ' a58 34 0 0 1 116 0" fill="none" stroke="' + shade(p.shirt, -0.2) + '" stroke-width="3" stroke-dasharray="9 6"/>';
    s += '<rect x="-58" y="-64" width="10" height="26" rx="2" fill="#5B6BC0" stroke="#3E4B94"/>';
    s += '<circle cx="-53" cy="-68" r="6" fill="#BFD8FF" stroke="#5B6BC0"/>';
    s += '<path d="M-10 -40 l26 -22" stroke="#3B4A8F" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="-64" r="4" fill="#3B4A8F"/>';
    s += '<path d="M-10 -40 l-6 14 M-10 -40 l8 14 M-10 -40 v16" stroke="#3B4A8F" stroke-width="2"/>';
    s += '<rect x="34" y="-22" width="18" height="22" rx="2" fill="#FFF6DA" stroke="' + shade(p.bg, -0.3) + '"/><path d="M43 -22 v22 M34 -11 h18" stroke="' + shade(p.bg, -0.3) + '"/>';
    s += '<path d="M20 -2 l14 -8" stroke="#8A7A6A" stroke-width="2"/>';
  } else {
    s += cityBaseHouse(p, st);
    s += cityExtra(id, p, st, (80 + st * 7) / 2, 52 + st * 9);
  }
  s += '<text x="0" y="20" text-anchor="middle" class="cityName">' + p.name + '</text>';
  s += '</g>';
  return s;
}

/* карта */
function cityDoor(id){
  var h = CITY_HOME[id];
  var dx = (500 - h.x), dy = (330 - h.y);
  var len = Math.sqrt(dx*dx + dy*dy) || 1;
  return [h.x + dx / len * 46, h.y + dy / len * 46];
}
function cityRingPath(){
  var d = 'M' + CITY_RING[0][0] + ' ' + CITY_RING[0][1], i;
  for(i = 1; i < CITY_RING.length; i++) d += ' L' + CITY_RING[i][0] + ' ' + CITY_RING[i][1];
  return d + ' Z';
}
function cityTree(x, y, k){
  var s = '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">';
  s += '<rect x="-3" y="-14" width="6" height="16" rx="2" fill="#8A6136"/>';
  s += '<circle cx="0" cy="-26" r="15" fill="#5FA85E"/><circle cx="-9" cy="-18" r="10" fill="#4E9450"/><circle cx="9" cy="-18" r="10" fill="#6FBB6B"/>';
  s += '<circle cx="-4" cy="-31" r="7" fill="#7FC877" opacity=".8"/>';
  return s + '</g>';
}
function citySchoolSVG(){
  var s = '<g class="citySchool">';
  s += '<ellipse cx="500" cy="404" rx="152" ry="17" fill="#2E4A22" opacity=".16"/>';
  s += '<rect x="388" y="240" width="224" height="158" rx="6" fill="#FFF2D6" stroke="#D6C099" stroke-width="2"/>';
  s += '<path d="M366 240 L500 176 L634 240 Z" fill="#C4574A" stroke="#9E4034" stroke-width="2"/>';
  s += '<rect x="466" y="330" width="68" height="68" rx="4" fill="#8D5B3E" stroke="#6E4229" stroke-width="2"/>';
  s += '<path d="M500 330 v68" stroke="#6E4229" stroke-width="2.4"/>';
  s += '<circle cx="500" cy="212" r="18" fill="#FFF8E6" stroke="#9E4034" stroke-width="3"/>';
  s += '<path d="M500 212 v-10 M500 212 h7" stroke="#3B2A1A" stroke-width="2.4" stroke-linecap="round"/>';
  s += '<rect x="499" y="146" width="2.6" height="34" fill="#9E4034"/><path d="M502 148 q18 6 0 12 z" fill="#F5A623"/>';
  var wx = [406, 436, 550, 580], i;
  for(i = 0; i < wx.length; i++){
    s += '<rect x="' + wx[i] + '" y="272" width="24" height="30" rx="3" fill="#BFE4F2" stroke="#8FB6C6" stroke-width="1.6"/>';
    s += '<path d="M' + (wx[i] + 12) + ' 272 v30 M' + wx[i] + ' 287 h24" stroke="#8FB6C6" stroke-width="1.4"/>';
  }
  s += '<rect x="466" y="398" width="68" height="8" rx="2" fill="#E4D3B0"/>';
  s += '<text x="500" y="316" text-anchor="middle" class="citySign">ШКОЛА</text>';
  return s + '</g>';
}
function cityBuildSVG(b){
  var s = '';
  if(b.id === 'fountain'){
    s += '<circle cx="0" cy="0" r="34" fill="#D9CBB0" stroke="#B9A98A" stroke-width="3"/><circle cx="0" cy="0" r="26" fill="#8FD3E8"/>';
    s += '<path d="M0 -22 v-16" stroke="#B9A98A" stroke-width="6"/><path d="M-10 -30 q10 -12 20 0" stroke="#CFEFFA" stroke-width="4" fill="none"/>';
    s += '<circle cx="0" cy="-38" r="4" fill="#CFEFFA"/>';
  } else if(b.id === 'market'){
    s += '<rect x="-52" y="-26" width="104" height="26" rx="3" fill="#E3CDA6" stroke="#B99A6B" stroke-width="2"/>';
    s += '<path d="M-56 -26 h112 l-8 -14 h-96 z" fill="#E96B7C" stroke="#C25363" stroke-width="2"/>';
    s += '<path d="M-56 -26 h112" stroke="#fff" stroke-width="0" /><path d="M-44 -40 v14 M-24 -40 v14 M-4 -40 v14 M16 -40 v14 M36 -40 v14 M52 -40 v14" stroke="#fff" stroke-width="5" opacity=".85"/>';
    s += '<circle cx="-34" cy="-10" r="4" fill="#F5A623"/><circle cx="-22" cy="-10" r="4" fill="#46B36B"/><circle cx="-10" cy="-10" r="4" fill="#FF6B57"/>';
  } else if(b.id === 'cinema'){
    s += '<rect x="-58" y="-46" width="116" height="46" rx="4" fill="#6E5A8E" stroke="#4E3D68" stroke-width="2"/>';
    s += '<rect x="-30" y="-36" width="60" height="20" rx="3" fill="#FFE9A8"/>';
    s += '<path d="M-58 -52 h116 l-6 -10 h-104 z" fill="#8B6CF0"/>';
    s += '<circle cx="-40" cy="-52" r="3" fill="#FFE9A8"/><circle cx="-26" cy="-52" r="3" fill="#FFE9A8"/><circle cx="-12" cy="-52" r="3" fill="#FFE9A8"/><circle cx="2" cy="-52" r="3" fill="#FFE9A8"/><circle cx="16" cy="-52" r="3" fill="#FFE9A8"/><circle cx="30" cy="-52" r="3" fill="#FFE9A8"/><circle cx="44" cy="-52" r="3" fill="#FFE9A8"/>';
  } else if(b.id === 'stadium'){
    s += '<ellipse cx="0" cy="0" rx="62" ry="26" fill="#D98F6B" stroke="#B97452" stroke-width="2"/>';
    s += '<ellipse cx="0" cy="0" rx="46" ry="16" fill="#69B36B"/>';
    s += '<path d="M-46 0 h92" stroke="#fff" stroke-width="2" opacity=".7"/>';
  } else if(b.id === 'post'){
    s += '<rect x="-22" y="-34" width="44" height="34" rx="4" fill="#4E8FD6" stroke="#356EA8" stroke-width="2"/>';
    s += '<path d="M-22 -34 l22 14 l22 -14" fill="none" stroke="#fff" stroke-width="2"/>';
    s += '<rect x="-14" y="-12" width="28" height="3" fill="#fff" opacity=".7"/>';
  } else if(b.id === 'greenhouse'){
    s += '<path d="M-46 0 v-34 q46 -26 92 0 v34 z" fill="#DDF3EA" opacity=".9" stroke="#7FB3A1" stroke-width="2"/>';
    s += '<path d="M0 -50 v50 M-46 -17 h92" stroke="#7FB3A1" stroke-width="1.4" opacity=".7"/>';
    s += '<circle cx="-24" cy="-8" r="7" fill="#57A86B"/><circle cx="24" cy="-6" r="6" fill="#6FBB6B"/>';
  }
  return '<g class="cityBuild" transform="translate(' + b.x + ',' + b.y + ')">' + s + '</g>';
}
function cityMapSVG(){
  var s = '<svg id="citySvg" viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid meet">';
  s += '<defs><linearGradient id="grassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DFEFC2"/><stop offset="1" stop-color="#CBE3A6"/></linearGradient></defs>';
  s += '<rect x="0" y="0" width="1000" height="720" fill="url(#grassG)"/>';
  var i;
  for(i = 0; i < 90; i++){
    var gx = (i * 137) % 980 + 10, gy = (i * 251) % 700 + 10;
    s += '<path d="M' + gx + ' ' + gy + ' q3 -7 6 0" stroke="#A9CE86" stroke-width="1.6" fill="none" opacity=".7"/>';
  }
  var trees = [[62,92,1],[930,120,1],[958,624,1],[70,612,1],[500,690,1],[240,700,.9],[820,690,.9],[976,404,.8],[20,410,.8],[300,60,.8],[700,58,.8]];
  for(i = 0; i < trees.length; i++) s += cityTree(trees[i][0], trees[i][1], trees[i][2]);
  var rp = cityRingPath();
  s += '<path d="' + rp + '" fill="none" stroke="#CFBE9C" stroke-width="44" stroke-linejoin="round"/>';
  s += '<path d="' + rp + '" fill="none" stroke="#F8EFD9" stroke-width="36" stroke-linejoin="round"/>';
  s += '<path d="' + rp + '" fill="none" stroke="#DCCBAB" stroke-width="2.4" stroke-dasharray="14 12"/>';
  var k, hp, door;
  for(k in CITY_HOME){
    hp = CITY_RING[CITY_HOME[k].ring]; door = cityDoor(k);
    s += '<path d="M' + door[0] + ' ' + door[1] + ' L' + hp[0] + ' ' + hp[1] + '" stroke="#D4C4A4" stroke-width="14" stroke-linecap="round"/>';
    s += '<path d="M' + door[0] + ' ' + door[1] + ' L' + hp[0] + ' ' + hp[1] + '" stroke="#F8EFD9" stroke-width="10" stroke-linecap="round"/>';
  }
  s += '<path d="M500 432 L500 510" stroke="#D4C4A4" stroke-width="20" stroke-linecap="round"/>';
  s += '<path d="M500 432 L500 510" stroke="#F8EFD9" stroke-width="15" stroke-linecap="round"/>';
  s += '<circle cx="500" cy="330" r="86" fill="#F3E7CC" opacity=".55"/>';
  s += '<circle cx="500" cy="330" r="86" fill="none" stroke="#DCCBAB" stroke-width="2" stroke-dasharray="8 8" opacity=".7"/>';
  s += citySchoolSVG();
  /* постройки убраны — площадь остаётся пустой и зелёной */
  var ids = Object.keys(CITY_HOME).sort(function(a, b){ return CITY_HOME[a].y - CITY_HOME[b].y; });
  for(i = 0; i < ids.length; i++) s += cityHouseSVG(ids[i]);
  s += '<g id="cityWalk"></g>';
  s += '<rect id="cityNight" x="0" y="0" width="1000" height="720" fill="#101E42" opacity="0" pointer-events="none"/>';
  s += '</svg>';
  return s;
}

/* фигурка персонажа */
function cityFigure(id, st){
  var p = PEOPLE[id];
  var skin = p.skin, hair = p.hair, shirt = shade(p.shirt, 0);
  var s = '<g class="cwFig">';
  s += '<ellipse cx="0" cy="2" rx="7" ry="2.4" fill="#2E4A22" opacity=".22"/>';
  s += '<path class="cwLegL" d="M-2.5 -6 v6" stroke="#3B3B4A" stroke-width="3" stroke-linecap="round"/>';
  s += '<path class="cwLegR" d="M2.5 -6 v6" stroke="#3B3B4A" stroke-width="3" stroke-linecap="round"/>';
  s += '<rect x="-5.5" y="-17" width="11" height="12" rx="3.5" fill="' + shirt + '"/>';
  s += '<path d="M-5.5 -11 h-3 M5.5 -11 h3" stroke="' + skin + '" stroke-width="2.6" stroke-linecap="round"/>';
  s += '<circle cx="0" cy="-21" r="5.4" fill="' + skin + '"/>';
  if(p.hairStyle === 'wavy') s += '<path d="M-5.6 -22 q0 -7 5.6 -7 q5.6 0 5.6 7 q-2 -3 -5.6 -3 q-3.6 0 -5.6 3 z" fill="' + hair + '"/>';
  else if(p.hairStyle === 'bob') s += '<path d="M-5.8 -21 q0 -7 5.8 -7 q5.8 0 5.8 7 l-1.6 3 q-1.2 -5 -4.2 -5 q-3 0 -4.2 5 z" fill="' + hair + '"/>';
  else if(p.hairStyle === 'pony') s += '<path d="M-5.4 -22 q0 -6.4 5.4 -6.4 q5.4 0 5.4 6.4 q-2 -3.4 -5.4 -3.4 q-3.4 0 -5.4 3.4 z" fill="' + hair + '"/><path d="M4.6 -25 q5 -1 4 5 q-1 5 -5 3" fill="' + hair + '"/>';
  else if(p.hairStyle === 'bun') s += '<path d="M-5.4 -22 q0 -6.6 5.4 -6.6 q5.4 0 5.4 6.6 q-2 -3.4 -5.4 -3.4 q-3.4 0 -5.4 3.4 z" fill="' + hair + '"/><circle cx="0" cy="-28" r="3" fill="' + hair + '"/>';
  else s += '<path d="M-5.4 -22.5 q0 -6 5.4 -6 q5.4 0 5.4 6 q-2.4 -3 -5.4 -3 q-3 0 -5.4 3 z" fill="' + hair + '"/>';
  if(p.acc === 'glasses') s += '<path d="M-3.4 -21 h2.8 M0.6 -21 h2.8" stroke="#4A4A5A" stroke-width="1"/>';
  if(p.acc === 'beret') s += '<path d="M-6 -24 q6 -4 12 0 q-3 -1.6 -6 -1.6 q-3 0 -6 1.6 z" fill="' + shade(p.shirt, -0.3) + '"/>';
  if(p.acc === 'cap') s += '<path d="M-5.6 -24.4 q5.6 -3 11.2 0 l0 -1.4 q-5.6 -3.4 -11.2 0 z" fill="' + shade(p.shirt, -0.25) + '"/><path d="M5.6 -24.4 h4" stroke="' + shade(p.shirt, -0.25) + '" stroke-width="1.6"/>';
  return s + '</g>';
}
var CITY_PHASE_MS = 26000;
var cityClockT0 = Date.now();
function cityPhase(){
  var t = (Date.now() - cityClockT0) / CITY_PHASE_MS;
  return Math.floor(t) % 4;
}
function cityPhaseLeft(){
  var ms = CITY_PHASE_MS - ((Date.now() - cityClockT0) % CITY_PHASE_MS);
  return Math.ceil(ms / 1000);
}
function cityRingIdx(id){ return CITY_HOME[id] ? CITY_HOME[id].ring : 0; }
function cityRingWalk(from, to){
  var pts = [[CITY_RING[from][0], CITY_RING[from][1]]];
  var d = (to - from + 12) % 12, cw = [];
  for(var i = 0; i < d; i++) cw.push((from + i + 1) % 12);
  var ccw = [];
  d = (from - to + 12) % 12;
  for(var j = 0; j < d; j++) ccw.push((from - j - 1 + 12) % 12);
  var seq = cw.length <= ccw.length ? cw : ccw;
  for(var k = 0; k < seq.length; k++) pts.push([CITY_RING[seq[k]][0], CITY_RING[seq[k]][1]]);
  return pts;
}
function cityRouteTo(id, targetId){
  var door = cityDoor(id), ri = cityRingIdx(id), pts = [door];
  var rp = CITY_RING[ri];
  pts.push([rp[0], rp[1]]);
  var tj, ti;
  if(targetId === 'school'){
    var seg = cityRingWalk(ri, 6);
    for(var i = 1; i < seg.length; i++) pts.push(seg[i]);
    pts.push([500, 432]);
    pts.push([500, 404]);
  } else {
    ti = cityRingIdx(targetId);
    var seg2 = cityRingWalk(ri, ti);
    for(var j = 1; j < seg2.length; j++) pts.push(seg2[j]);
    pts.push(cityDoor(targetId));
  }
  return pts;
}
function cityPolyLen(pts){
  var L = 0;
  for(var i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]);
  return L;
}
function cityPolyAt(pts, t){
  var L = cityPolyLen(pts), want = L * Math.max(0, Math.min(1, t)), acc = 0, i;
  for(i = 1; i < pts.length; i++){
    var d = Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]);
    if(acc + d >= want || i === pts.length - 1){
      var f = d ? (want - acc) / d : 0;
      return [pts[i-1][0] + (pts[i][0] - pts[i-1][0]) * f, pts[i-1][1] + (pts[i][1] - pts[i-1][1]) * f, pts[i][0] - pts[i-1][0]];
    }
    acc += d;
  }
  return [pts[0][0], pts[0][1], 1];
}
var cityWalkers = {}, cityRaf = 0, cityT = 0;
function cityWalkerState(id, ph){
  var friend = CITY_FRIEND[id] || 'zhenya';
  if(ph === 0) return {to:'school', move:0.62, stay:[500 + (CITY_HOME[id] ? 0 : 0), 470]};
  if(ph === 1) return {to:friend, move:0.55, stay:null};
  if(ph === 2) return {to:id, move:0.5, stay:null};
  return {to:id, move:1, stay:null};
}
function cityTick(){
  if(!document.getElementById('cityWalk')) return;
  var ph = cityPhase(), ids = Object.keys(CITY_HOME), i, id, w, st, p, svgW;
  for(i = 0; i < ids.length; i++){
    id = ids[i]; w = cityWalkers[id];
    if(!w || !w.el) continue;
    st = cityWalkerState(id, ph);
    var key = ph + '|' + st.to;
    if(w.key !== key){
      w.key = key;
      w.route = cityRouteTo(id, st.to === id ? CITY_FRIEND[id] || 'zhenya' : st.to);
      w.home = cityRouteTo(id, id);
      w.len = cityPolyLen(w.route);
      w.durMs = Math.max(6000, w.len * 26);
      w.started = Date.now();
      w.route = st.to === id ? w.home : w.route;
    }
    var t;
    if(ph === 3){ w.el.setAttribute('opacity', '0'); continue; }
    w.el.setAttribute('opacity', '1');
    var el = Date.now() - w.started;
    if(ph === 0){
      t = Math.min(1, el / w.durMs);
      w.el.style.display = '';
    } else if(ph === 1){
      t = Math.min(1, el / w.durMs);
    } else {
      t = Math.min(1, el / w.durMs);
    }
    p = cityPolyAt(w.route, t);
    var scl = 0.86;
    var flip = p[2] < -0.6 ? -1 : 1;
    w.el.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ') scale(' + (scl * flip) + ',' + scl + ')');
    w.el.classList.toggle('cwWalking', t < 1);
  }
  var overlay = document.getElementById('cityNight');
  if(overlay){
    var phn = cityPhase();
    overlay.setAttribute('opacity', phn === 3 ? '0.34' : (phn === 2 ? '0.10' : '0'));
  }
  var lbl = document.getElementById('cityPhaseLbl');
  if(lbl) lbl.textContent = CITY_PHASE_ICON[cityPhase()] + ' ' + CITY_PHASES[cityPhase()] + ' · ' + cityPhaseLeft() + 'с';
}
function cityStart(){
  if(cityRaf) cancelAnimationFrame(cityRaf);
  var loop = function(){ cityTick(); cityRaf = requestAnimationFrame(loop); };
  loop();
}

/* экран города */
function cityEnsure(){
  if(!state.city || typeof state.city !== 'object') state.city = {};
  if(!state.city.seen) state.city.seen = [];
  return state.city;
}
function cityBuilt(id){ return false; }
function cityBuildCost(id){
  var i;
  for(i = 0; i < CITY_BUILD.length; i++) if(CITY_BUILD[i].id === id) return CITY_BUILD[i].cost;
  return 999;
}
function cityMoney(){ return state.xp; }
function cityBuildDo(id){
  var c = cityEnsure();
  if(c.built.indexOf(id) >= 0) return toast('Уже построено');
  var cost = cityBuildCost(id);
  if(state.xp < cost) return toast('Нужно ещё ' + (cost - state.xp) + ' ⭐');
  state.xp -= cost;
  c.built.push(id);
  saveState();
  if(typeof sOk === 'function') sOk();
  render();
  toast('Построено!');
}
function cityStatsHTML(){
  var ids = Object.keys(CITY_HOME), up = 0, i;
  for(i = 0; i < ids.length; i++) if(cityStage(ids[i]) > 1) up++;
  return '<span class="cstat">⭐ ' + state.xp + '</span><span class="cstat">🏠 ' + ids.length + '</span><span class="cstat">🌱 выросло: ' + up + '</span>';
}
function firstSceneId(){ return CITY_SCENES.length ? CITY_SCENES[0].id : ''; }
function renderCity(){
  var h = '<div class="cityWrap">';
  h += '<div class="cityTop"><div><h2>🏙 Город персонажей</h2><p>Дома растут, когда ты проходишь уроки.</p></div>';
  h += '<button class="cityX" data-act="cityHome">✕</button></div>';
  h += '<div class="cityBar">' + cityStatsHTML() + '<span class="cityPhase" id="cityPhaseLbl">🌅 Утро</span></div>';
  h += '<div class="cityStage">' + cityMapSVG() + '</div>';
  h += '<p class="cityHint">Утром все идут в школу, днём — к друзьям, вечером домой. Ночью Лиза одна смотрит на звёзды.</p>';
  h += '<button class="sceneBtn" data-act="scene" data-id="' + firstSceneId() + '">' +
       '<span class="sbe">🎬</span><span class="sbt">Смотреть сценку<em>' + CITY_SCENES.length + ' истории из жизни города</em></span></button>';
  h += '</div>';
  return h;
}
function cityMountWalkers(){
  var g = document.getElementById('cityWalk');
  if(!g) return;
  cityWalkers = {};
  var ids = Object.keys(CITY_HOME), i, id, el;
  for(i = 0; i < ids.length; i++){
    id = ids[i];
    el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    el.setAttribute('class', 'cw cw-' + id);
    el.setAttribute('opacity', '0');
    el.innerHTML = cityFigure(id);
    g.appendChild(el);
    cityWalkers[id] = {el:el};
  }
  cityStart();
}

/* интеграция */
function cityUpdateFab(){
  var f = document.getElementById('cityFab');
  if(!f) return;
  f.style.display = (state.name && state.grade && view !== 'city' && view !== 'lesson' && view !== 'onb') ? 'flex' : 'none';
}
var cityPrevRender = render;
render = function(){
  if(view === 'city' && state.name && state.grade){
    renderTop();
    var sc = document.getElementById('screen');
    if(sc){ sc.innerHTML = renderCity(); cityMountWalkers(); }
    cityUpdateFab();
    return;
  }
  cityPrevRender();
  cityUpdateFab();
};
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-act]') : null;
  if(!t) return;
  var act = t.getAttribute('data-act');
  if(act === 'city'){
    view = 'city';
    if(typeof sTap === 'function') sTap();
    render();
    var sc = document.getElementById('screen');
    if(sc && sc.scrollTo) sc.scrollTo(0, 0);
    window.scrollTo(0, 0);
  } else if(act === 'cityHome'){
    view = 'home'; render();
  } else if(act === 'scene'){
    citySceneOpen(t.getAttribute('data-id'));
  } else if(act === 'sceneNext'){
    citySceneNext();
  } else if(act === 'sceneClose'){
    citySceneClose();
  } else if(act === 'scenePick'){
    citySceneOpen(t.getAttribute('data-id'));
  }
});
(function cityDemoHook(){
  var q = String(location.search || '');
  if(q.indexOf('demo=') < 0) return;
  if(!state.name){
    state.name = 'Соня'; state.grade = 6;
    state.courses = COURSES.map(function(c){ return c.id; });
    state.active = 'ru';
  }
  if(state.xp < 140) state.xp = 140;
  cityEnsure();
  view = 'city';
  try{ saveState(); }catch(e){}
  setTimeout(function(){
    render();
    var dm = q.match(/demo=scene:([a-z]+)/);
    if(dm) citySceneOpen(dm[1]);
    else if(q.indexOf('demo=scene') >= 0) citySceneOpen(CITY_SCENES[0].id);
  }, 30);
})();

/* ===== отношения персонажей ===== */
var CITY_REL = [
  {a:'masha', b:'zhenya', type:'friend', why:'Соседи: вместе идут в школу. Женя делает вид, что стихи — пустяк, но книги у Маши берёт и читает ночью под одеялом.'},
  {a:'zhenya', b:'liza', type:'rival', why:'Женя сказала, что звёзды — «просто газ». Лиза перестала с ней разговаривать.'},
  {a:'masha', b:'julia', type:'rival', why:'Маша назвала английский «не литературой». Джулия обиделась до сих пор.'},
  {a:'julia', b:'zhanne', type:'friend', why:'Жанна учит Джулию манерам, Джулия её — живому английскому.'},
  {a:'liza', b:'denis', type:'friend', why:'Лиза смотрит, Денис считает. Крыша Лизы — лучшая обсерватория города.'},
  {a:'denis', b:'arseny', type:'friend', why:'Денис считает, Арсений строит. Пока не подерутся — изобретают.'},
  {a:'artem', b:'denis', type:'rival', why:'Спор: что важнее — доказательство или цифра. Так и не помирились.'},
  {a:'sasha', b:'lena', type:'friend', why:'Саша изучает жизнь, Лена её защищает. Вместе чистят школьный двор.'},
  {a:'arseny', b:'sasha', type:'rival', why:'Арсений хотел запустить фикус катапультой. Саша не простила.'},
  {a:'ivan', b:'lena', type:'rival', why:'На карте Ивана нет свалки. Лена говорит: «Такая карта врёт».'},
  {a:'ivan', b:'olga', type:'friend', why:'Он рисует карты прошлого, она знает все даты. Вдвоём собирают экспедицию.'},
  {a:'larisa', b:'artem', type:'friend', why:'Лариса учит Артёма слышать людей, он её — спорить по правилам.'}
];
function cityRel(a, b){
  var i, r;
  for(i = 0; i < CITY_REL.length; i++){
    r = CITY_REL[i];
    if((r.a === a && r.b === b) || (r.a === b && r.b === a)) return r;
  }
  return null;
}

/* ===== сценки ===== */
var CITY_SCENES = [
  {
    id:'stars', emoji:'🌌', title:'Спор о звёздах', subject:'Астрономия · Математика',
    cast:['liza','denis'], rel:{a:'liza', b:'denis'},
    why:'Лиза дружит с Денисом и поссорилась с Женей. Денис приходит на крышу первым.',
    lines:[
      {w:'denis', t:'Лиза, ты третий день молчишь. Женя сказала что-то глупое?'},
      {w:'liza', t:'Она сказала, что звёзды — «просто газ». И что смотреть на них бессмысленно.'},
      {w:'denis', t:'А ты что ответила?'},
      {w:'liza', t:'Ничего. Я не умею спорить. Я умею только смотреть.'},
      {w:'denis', t:'Тогда давай я дам тебе число. Сколько звёзд видно глазом?'},
      {w:'liza', t:'Около шести тысяч. Но это только то, что видно отсюда.'},
      {w:'denis', t:'Отлично. Теперь берём кусочек неба, считаем в нём звёзды и умножаем на всю площадь.'},
      {w:'liza', t:'То есть математика может посчитать то, чего я даже не вижу?'},
      {w:'denis', t:'Математика — это телескоп, который не надо таскать на крышу.'},
      {w:'liza', t:'Тогда завтра иду к Жене с числом. Пусть попробует сказать, что это «просто газ».'}
    ],
    moral:{title:'Математика видит дальше телескопа', text:'Звёзды считают не глазами, а умножением. Умное число отвечает на вопрос, на который не ответит даже самый большой телескоп.'},
    xp:12
  },
  {
    id:'note', emoji:'✉️', title:'Записка', subject:'Русский язык',
    cast:['zhenya','masha'], rel:{a:'masha', b:'zhenya'},
    why:'Женя поссорилась с Лизой и пришла к Маше — соседке и подруге.',
    lines:[
      {w:'zhenya', t:'Маша, помоги. Лиза со мной не разговаривает с той дурацкой фразы про газ.'},
      {w:'masha', t:'Значит, надо написать записку. Диктуй.'},
      {w:'zhenya', t:'«Лиза, ты неправа».'},
      {w:'masha', t:'Стоп. Ты хочешь помириться или выиграть спор?'},
      {w:'zhenya', t:'Помириться. Просто я не умею признавать, что была неправа.'},
      {w:'masha', t:'Тогда убираем «неправа», ставим запятую — и получается «Лиза, ты…». Кто?'},
      {w:'zhenya', t:'«Лиза, ты была права». Но это же признание.'},
      {w:'masha', t:'Правда — это то, что ты правда хочешь сказать. Пиши: «Лиза, извини. Я была глупая. Пойдём смотреть звёзды?»'},
      {w:'zhenya', t:'Одно слово поменяла — и это уже не ссора.'},
      {w:'masha', t:'Одно слово и одна запятая. Русский язык — это кнопка «отменить» для того, что ты уже сказал.'}
    ],
    moral:{title:'Запятая решает, кем ты был', text:'«Казнить нельзя помиловать» — помнишь? Одна запятая меняет смысл всего письма. Прежде чем отправить — перечитай: то ли ты вообще сказал?'},
    xp:12
  },
  {
    id:'tea', emoji:'🫖', title:'Ровно пять', subject:'Английский · Этикет',
    cast:['julia','zhanne'], rel:{a:'julia', b:'zhanne'},
    why:'Джулия в ссоре с Машей. Мадам Жанна — её друг и учитель хороших манер.',
    lines:[
      {w:'zhanne', t:'Джулия, ты ходишь как туча. Что случилось?'},
      {w:'julia', t:'Маша сказала, что английский — «не литература». Как будто мой предмет второй сорт.'},
      {w:'zhanne', t:'И ты ответила?'},
      {w:'julia', t:'Сказала, что она зануда. Теперь не разговариваем.'},
      {w:'zhanne', t:'Тогда пригласи её на чай. Five o’clock — ровно пять.'},
      {w:'julia', t:'А если она опоздает на десять минут? Тогда это уже не five o’clock.'},
      {w:'zhanne', t:'Вот именно. Время — часть приглашения. Как и вежливость.'},
      {w:'julia', t:'То есть я должна быть вежливой с той, кто меня обидела?'},
      {w:'zhanne', t:'Вежливость — не награда за хорошее поведение. Это ключ, который открывает чужую дверь.'},
      {w:'julia', t:'Ладно. Напишу: «Tea at five, please be on time». И подпишусь по-английски.'},
      {w:'zhanne', t:'Вот теперь ты не переводишь слова. Ты говоришь.'}
    ],
    moral:{title:'Вежливость — это чужой устав', text:'Вежливость — не одно правило для всех, а умение прочитать правила чужого дома. Выучи язык — и узнаешь, во сколько у них на самом деле пять часов.'},
    xp:12
  },
  {
    id:'candy', emoji:'🍬', title:'Один фантик', subject:'Экология',
    cast:['lena','sasha'], rel:{a:'sasha', b:'lena'},
    why:'Лена в ссоре с Иваном из-за карты без свалки. Саша — её друг и напарник по двору.',
    lines:[
      {w:'lena', t:'Саша, ты видела карту Ивана? У него весь наш район чистый. Свалки вообще нет.'},
      {w:'sasha', t:'Может, он просто не хотел рисовать плохое?'},
      {w:'lena', t:'Карта, на которой нет проблемы, — это не карта. Это открытка.'},
      {w:'sasha', t:'И что ты предлагаешь? Спорить с ним до выпускного?'},
      {w:'lena', t:'Нет. Предлагаю убрать двор и позвать его с собой.'},
      {w:'sasha', t:'Ты же злишься на него.'},
      {w:'lena', t:'Злюсь. Но фантик от этого не исчезнет.'},
      {w:'sasha', t:'Ладно. Тогда начинаем с этого. Один фантик — не мусор.'},
      {w:'lena', t:'Один — не мусор. Тысяча — уже свалка. А тысяча — это одно и то же действие тысячу раз.'},
      {w:'sasha', t:'Тогда позовём Ивана и нарисуем новую карту. С фантиками.'}
    ],
    moral:{title:'Город начинается с фантика', text:'Большой мусор — это маленький мусор, повторённый много раз. Один фантик в кармане ничего не стоит. Тысяча фантиков в кармане — это уже характер.'},
    xp:12
  },
  {
    id:'proof', emoji:'⚖️', title:'Доказательство против цифры', subject:'Обществознание · Математика',
    cast:['artem','denis'], rel:{a:'artem', b:'denis'},
    why:'Артём и Денис — давние соперники: один требует доказательств, другой — цифр.',
    lines:[
      {w:'artem', t:'Денис, вот ты говоришь «по данным». А кто эти данные собрал?'},
      {w:'denis', t:'Я собрал. Триста измерений. Вот таблица.'},
      {w:'artem', t:'Триста измерений — это ещё не доказательство. Это триста чисел.'},
      {w:'denis', t:'А твоё «доказательство» без чисел — это просто красивая фраза.'},
      {w:'artem', t:'Значит, соревнуемся. Ты берёшь утверждение и доказываешь цифрами.'},
      {w:'denis', t:'А ты берёшь мои цифры и объясняешь, что они значат.'},
      {w:'artem', t:'Договорились. Первое: в школе стало больше желающих в кружок.'},
      {w:'denis', t:'Двадцать три человека в сентябре, сорок один в ноябре. Рост почти в два раза.'},
      {w:'artem', t:'Стоп. А сколько всего учеников? Если школа выросла, то и кружок вырос сам по себе.'},
      {w:'denis', t:'…Тогда нужна доля, а не число. Вот теперь ты меня поймал.'},
      {w:'artem', t:'А ты меня — тем, что без твоей таблицы я бы этого не заметил.'}
    ],
    moral:{title:'Аргумент — это цифра с объяснением', text:'Цифра без объяснения — шум. Объяснение без цифры — мнение. Доказательство появляется там, где одно встречает другое.'},
    xp:14
  },
  {
    id:'catapult', emoji:'⚡', title:'Катапульта и фикус', subject:'Физика · Биология',
    cast:['arseny','sasha'], rel:{a:'arseny', b:'sasha'},
    why:'Арсений и Саша поссорились: он хотел запустить её фикус, чтобы проверить траекторию.',
    lines:[
      {w:'arseny', t:'Саша, я извиниться. Я не должен был брать твой фикус без спроса.'},
      {w:'sasha', t:'Ты его в катапульту посадил. Он живой, между прочим.'},
      {w:'arseny', t:'Я хотел проверить угол вылета. Расчёт был красивый.'},
      {w:'sasha', t:'Расчёт был красивый. А фикус — в горшке на полу.'},
      {w:'arseny', t:'Понял. Физика не отменяет того, что предмет чей-то.'},
      {w:'sasha', t:'И что растение — живое. Оно не груз для опыта.'},
      {w:'arseny', t:'Тогда давай иначе. Я сделаю полив с расчётом: сколько воды и под каким углом.'},
      {w:'sasha', t:'Вот это уже интересно. Только сначала спроси фикус. Шучу. Спроси меня.'},
      {w:'arseny', t:'Саша, можно я проверю систему полива на твоём фикусе?'},
      {w:'sasha', t:'Можно. И если сработает — прощаю.'},
      {w:'arseny', t:'Тогда считаем капли. Наука начинается с разрешения.'}
    ],
    moral:{title:'Эксперимент без согласия — не эксперимент', text:'Физика работает с телами, но тела бывают чьими-то и живыми. Сначала спроси — потом считай. Это тоже часть точности.'},
    xp:14
  }
];
var citySceneObj = null, citySceneI = 0;

function citySceneFind(id){
  var i;
  for(i = 0; i < CITY_SCENES.length; i++) if(CITY_SCENES[i].id === id) return CITY_SCENES[i];
  return CITY_SCENES[0];
}
function citySceneSeen(id){
  var c = cityEnsure();
  return !!(c.seen && c.seen.indexOf(id) >= 0);
}
function citySceneOpen(id){
  citySceneObj = citySceneFind(id);
  citySceneI = 0;
  view = 'scene';
  if(typeof sTap === 'function') sTap();
  render();
  window.scrollTo(0, 0);
}
function citySceneNext(){
  if(!citySceneObj) return;
  if(citySceneI < citySceneObj.lines.length) citySceneI++;
  if(typeof sTap === 'function') sTap();
  render();
  window.scrollTo(0, 0);
}
function citySceneClose(){
  var sc = citySceneObj;
  if(sc && citySceneI >= sc.lines.length && !citySceneSeen(sc.id)){
    var c = cityEnsure();
    if(!c.seen) c.seen = [];
    c.seen.push(sc.id);
    state.xp += sc.xp || 10;
    try{ saveState(); }catch(e){}
    if(typeof sOk === 'function') sOk();
  }
  citySceneObj = null;
  view = 'city';
  render();
  window.scrollTo(0, 0);
}
function citySceneFig(id, x, y, act){
  var k = act ? 3.7 : 3.1;
  return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')" opacity="' + (act ? 1 : 0.72) + '">' + cityFigure(id) + '</g>';
}
function citySceneStageHTML(sc){
  var s = '<div class="sceneStage"><svg viewBox="0 0 400 215" preserveAspectRatio="xMidYMid meet">';
  s += '<defs><linearGradient id="sceneSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9F2FA"/><stop offset="1" stop-color="#DDEBC8"/></linearGradient></defs>';
  s += '<rect width="400" height="215" fill="url(#sceneSky)"/>';
  s += '<ellipse cx="200" cy="196" rx="240" ry="36" fill="#C9E0A4"/>';
  var cur = sc.lines[citySceneI] ? sc.lines[citySceneI].w : null;
  var n = sc.cast.length, i, x;
  for(i = 0; i < n; i++){
    x = n === 1 ? 200 : (n === 2 ? (i === 0 ? 118 : 288) : (60 + i * 140));
    s += citySceneFig(sc.cast[i], x, 192, sc.cast[i] === cur);
  }
  s += '</svg></div>';
  return s;
}
function citySceneRelHTML(sc){
  var r = sc.rel ? cityRel(sc.rel.a, sc.rel.b) : null, pa, pb;
  if(!r) return '';
  pa = PEOPLE[r.a] || {name:'?'};
  pb = PEOPLE[r.b] || {name:'?'};
  var fr = r.type === 'friend';
  return '<div class="sceneRel ' + (fr ? 'fr' : 'rv') + '">' +
    '<span class="srTag">' + (fr ? '👥 друзья' : '⚔️ в ссоре') + '</span>' +
    '<span class="srTxt"><b>' + esc(pa.name) + '</b> и <b>' + esc(pb.name) + '</b> — ' + esc(r.why) + '</span></div>';
}
function citySceneBoxHTML(sc){
  var h = '<div class="sceneWrap">';
  h += '<div class="sceneTop"><div><h2>' + sc.emoji + ' ' + esc(sc.title) + '</h2><p>' + esc(sc.subject) + '</p></div>';
  h += '<button class="cityX" data-act="sceneClose">✕</button></div>';
  h += citySceneRelHTML(sc);
  h += citySceneStageHTML(sc);
  if(citySceneI < sc.lines.length){
    var ln = sc.lines[citySceneI], p = PEOPLE[ln.w] || {name:'—'};
    h += '<div class="sceneCard"><div class="sceneWho">' + (p.emoji || '') + '<b>' + esc(p.name) + '</b><span>' + (citySceneI + 1) + ' / ' + sc.lines.length + '</span></div>';
    h += '<p class="sceneTxt">' + esc(ln.t) + '</p>';
    h += '<button class="sceneGo" data-act="sceneNext">' + (citySceneI === sc.lines.length - 1 ? 'Мораль →' : 'Дальше →') + '</button></div>';
  } else {
    h += '<div class="sceneCard sceneMoral"><div class="sceneWho"><b>Мораль</b><span>' + esc(sc.subject) + '</span></div>';
    h += '<p class="sceneMoralTitle">' + esc(sc.moral.title) + '</p>';
    h += '<p class="sceneTxt">' + esc(sc.moral.text) + '</p>';
    h += '<button class="sceneGo" data-act="sceneClose">' + (citySceneSeen(sc.id) ? 'Назад в город' : '+ ' + (sc.xp || 12) + ' ⭐ · В город') + '</button></div>';
  }
  h += '<div class="sceneNav">';
  var i;
  for(i = 0; i < CITY_SCENES.length; i++){
    h += '<button class="sceneDot' + (CITY_SCENES[i].id === sc.id ? ' on' : '') + '" data-act="scenePick" data-id="' + CITY_SCENES[i].id + '" title="' + esc(CITY_SCENES[i].title) + '">' + CITY_SCENES[i].emoji + '</button>';
  }
  h += '</div></div>';
  return h;
}
var cityPrevScene = render;
render = function(){
  if(view === 'scene' && citySceneObj){
    renderTop();
    var sc = document.getElementById('screen');
    if(sc) sc.innerHTML = citySceneBoxHTML(citySceneObj);
    cityUpdateFab();
    return;
  }
  cityPrevScene();
};

render = function(){
  if(view === 'scene' && citySceneObj){
    renderTop();
    var sc = document.getElementById('screen');
    if(sc) sc.innerHTML = citySceneBoxHTML(citySceneObj);
    cityUpdateFab();
    return;
  }
  cityPrevScene();
};
