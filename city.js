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
       '<span class="sbe">🎬</span><span class="sbt">Смотреть сценку<em>' + CITY_SCENES.length + ' сценок из жизни города</em></span></button>';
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
  {a:'larisa', b:'artem', type:'friend', why:'Лариса учит Артёма слышать людей, он её — спорить по правилам.'},
  {a:'zhenya', b:'arseny', type:'friend', why:'Женя ставит опыты, Арсений собирает установки. Вдвоём доводят лабораторию до трещин.'},
  {a:'artem', b:'ivan', type:'friend', why:'Иван приносит факты, Артём проверяет, откуда они. Вместе ловят цифры без источника.'},
  {a:'zhanne', b:'olga', type:'friend', why:'Жанна учит манерам, Оля водит её по залам музея. Уже дважды чуть не уронили стойку.'},
  {a:'sasha', b:'liza', type:'friend', why:'Саша выращивает ростки, Лиза объясняет, какого цвета бывает свет. Вместе ставят опыты под лампой.'},
  {a:'masha', b:'larisa', type:'friend', why:'Лариса учит Машу говорить о себе, Маша приносит ей черновики. Иногда плачут над одним предложением.'}
];
function cityRel(a, b){
  var i, r;
  for(i = 0; i < CITY_REL.length; i++){
    r = CITY_REL[i,
{a:'denis', b:'julia', type:'friend', why:'Денис считает в метрах, Джулия приносит рецепты в дюймах. Вместе переводят бабушкину кухню в школьную.'},
  {a:'masha', b:'zhanne', type:'friend', why:'Жанна учит Машу держаться в обществе, Маша вводит её в школьную библиотеку.'},
  {a:'lena', b:'olga', type:'friend', why:'Лена чистит старый пруд, Оля помнит, что было в нём двести лет назад.'},
  {a:'artem', b:'olga', type:'friend', why:'Артём ищет в законах, кому принадлежит старый дом, Оля — что в нём ценного.'},
  {a:'larisa', b:'zhenya', type:'friend', why:'Лариса уговаривает Женю сдавать и неудачные опыты, чтобы класс видел, как ищут ошибку.'},
  {a:'sasha', b:'zhanne', type:'friend', why:'Жанна накрывает стол по правилам, Саша проверяет эти правила чашкой Петри.'},
  {a:'ivan', b:'arseny', type:'friend', why:'Иван чертит карты, Арсений меряет расстояния эхом. Вместе уточняют город.'},
  {a:'masha', b:'liza', type:'friend', why:'Маша пишет стихи о звёздах, Лиза сверяет названия. Спорят о точности и красоте.'},
  {a:'julia', b:'liza', type:'friend', why:'Джулия собирает английские названия созвездий, Лиза добавляет латинские.'}
];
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
,
  {
    id:'map', emoji:'🗺', title:'Дорога соли', subject:'География · История',
    cast:['ivan','olga'], rel:{a:'ivan', b:'olga'},
    why:'Иван дружит с Олей: он рисует карты прошлого, она знает все даты. Сегодня спорят, где проходил соляной путь.',
    lines:[
      {w:'ivan', t:'Оля, я нарисовал соляной путь. Смотри: от моря до рынка — прямая линия.'},
      {w:'olga', t:'Прямая — это по линейке. А в 1650-м там было болото.'},
      {w:'ivan', t:'Болото на карте не рисуют. Оно же не дорога.'},
      {w:'olga', t:'Оно причина, почему дорога свернула. Без болота карта врёт.'},
      {w:'ivan', t:'Хорошо. Тогда скажи дату, когда путь сдвинулся.'},
      {w:'olga', t:'После указа 1653 года. Купцы пошли в обход, через перевал.'},
      {w:'ivan', t:'Значит, я рисую не дорогу, а решение людей.'},
      {w:'olga', t:'Вот теперь карта живая. И масштаб не забудь: сорок вёрст — это сколько?'},
      {w:'ivan', t:'Один сантиметр — сорок вёрст. Проверю по компасу.'},
      {w:'olga', t:'Тогда завтра идём по твоей карте до старой заставы. Дойдём — карта верная.'},
      {w:'ivan', t:'Договорились. Карта, которую нельзя пройти ногами, — просто картинка.'}
    ],
    moral:{title:'Карта без причины — картинка', text:'Дороги сворачивают не из вредности: болото, указ, обвал. Найди причину — и карта станет историей, которую можно пройти пешком.'},
    xp:14
  },
  {
    id:'hearing', emoji:'👂', title:'Ты не слушаешь', subject:'Обществознание · Мягкие навыки',
    cast:['larisa','artem'], rel:{a:'larisa', b:'artem'},
    why:'Лариса и Артём дружат: она учит его слышать людей, он её — спорить по правилам. Сегодня Артём опять спорил с закрытыми ушами.',
    lines:[
      {w:'larisa', t:'Артём, перескажи, что сказал Денис. Не своё мнение — его слова.'},
      {w:'artem', t:'Он сказал, что доказательство важнее цифры. Но это же глупость.'},
      {w:'larisa', t:'Стоп. Ты уже споришь. Сначала пересказ.'},
      {w:'artem', t:'Ладно. Он сказал: цифра без источника — просто число. И предложил проверять, откуда взято.'},
      {w:'larisa', t:'Ага. И в этом месте ты с ним согласен?'},
      {w:'artem', t:'Ну… да. Источник правда важен.'},
      {w:'larisa', t:'Значит, вы спорили не о том, что важно, а о том, кто первый сказал.'},
      {w:'artem', t:'Получается, я полчаса доказывал то же самое, но громче.'},
      {w:'larisa', t:'Возражать можно только тому, кого услышал. Иначе это не спор, а два монолога.'},
      {w:'artem', t:'Тогда завтра начну так: «Денис, я понял тебя так…» — и дальше.'},
      {w:'larisa', t:'Вот это уже разговор. И знаешь, что смешно? Так спорят быстрее.'}
    ],
    moral:{title:'Сначала повтори, потом возражай', text:'Пока ты не можешь пересказать чужую мысль своими словами, ты споришь с выдуманным человеком. Пересказ — не уступка, а проверка.'},
    xp:12
  },
  {
    id:'puddle', emoji:'🧭', title:'Чего нет на карте', subject:'Экология · География',
    cast:['ivan','lena'], rel:{a:'ivan', b:'lena'},
    why:'Иван и Лена в ссоре: на его карте города нет свалки. Лена считает, что такая карта врёт.',
    lines:[
      {w:'lena', t:'Иван, на твоей карте всё красиво. Река, парк, школа. А где то, что за гаражами?'},
      {w:'ivan', t:'Свалка? Её не рисуют на красивых картах.'},
      {w:'lena', t:'Именно. Поэтому люди думают, что мусор исчезает.'},
      {w:'ivan', t:'Карта — не список проблем. Она про то, куда идти.'},
      {w:'lena', t:'А если я хочу не идти, а убрать? Мне нужна честная карта.'},
      {w:'ivan', t:'Ладно. Что там на самом деле?'},
      {w:'lena', t:'Три кучи у забора, старое кресло и то, что ветер разнёс по канаве.'},
      {w:'ivan', t:'Я нанесу это пунктиром. Пунктир значит «здесь нужно поработать».'},
      {w:'lena', t:'Вот это уже карта. С ней можно выйти в субботу с мешками.'},
      {w:'ivan', t:'И потом стереть пунктир. Карта должна меняться, когда меняется город.'},
      {w:'lena', t:'Тогда я иду с тобой. Ты рисуешь, я убираю, и к вечеру пунктира станет меньше.'},
      {w:'ivan', t:'Честная карта — не та, где всё красиво, а та, где всё правда.'}
    ],
    moral:{title:'Хорошая карта показывает и плохое', text:'Карта, где нет свалки, помогает заблудиться в собственном городе. Показывай проблему — и появится место для действия.'},
    xp:14
  },
  {
    id:'glass', emoji:'🧪', title:'Стакан и градус', subject:'Химия · Физика',
    cast:['zhenya','arseny'], rel:{a:'zhenya', b:'arseny'},
    why:'Женя и Арсений дружат: она ставит опыты, он собирает установки. Сегодня чуть не устроили фонтан на весь кабинет.',
    lines:[
      {w:'zhenya', t:'Арсений, почему стакан треснул? Я же налила горячую воду аккуратно.'},
      {w:'arseny', t:'Аккуратно — это не физика. Стекло от горячего расширяется, а снаружи остаётся холодным.'},
      {w:'zhenya', t:'То есть трещина от разницы температур?'},
      {w:'arseny', t:'Да. Внутренний слой тянет, внешний держит. Побеждает тот, кто сильнее.'},
      {w:'zhenya', t:'Значит, надо греть стакан постепенно. Тонкой струёй по стенке.'},
      {w:'arseny', t:'Или взять тонкое стекло — оно прогревается быстрее.'},
      {w:'zhenya', t:'Я думала, химия — это только реакции. А тут целая механика.'},
      {w:'arseny', t:'Химия без физики — как рецепт без печки. Ингредиенты есть, а не работает.'},
      {w:'zhenya', t:'Тогда следующий опыт делаем вместе. Ты считаешь температуру, я раствор.'},
      {w:'arseny', t:'И очки наденем. Оба. Это не этикет, это техника безопасности.'},
      {w:'zhenya', t:'Согласна. Красивый опыт — тот, после которого целый стакан.'}
    ],
    moral:{title:'Трещина начинается с разницы', text:'Стекло ломает не горячая вода, а перепад температур. В опыте, как и в ссоре, опасна не сила, а резкость.'},
    xp:14
  },
  {
    id:'letter', emoji:'💌', title:'Письмо без перевода', subject:'Английский · Литература',
    cast:['julia','masha'], rel:{a:'masha', b:'julia'},
    why:'Джулия и Маша в ссоре: Маша назвала английский «не литературой». Джулия написала письмо и не знает, отдавать ли.',
    lines:[
      {w:'julia', t:'Маша. Я написала тебе письмо. Оно на английском, и это, наверное, тоже «не литература».'},
      {w:'masha', t:'Дай сюда. «I was wrong about your subject…» Я не всё понимаю.'},
      {w:'julia', t:'Там: «я была неправа насчёт твоего предмета».'},
      {w:'masha', t:'Тогда почему не по-русски?'},
      {w:'julia', t:'Потому что по-русски я скажу это хуже. Английский даёт мне слова, которых у меня нет.'},
      {w:'masha', t:'А я думала, ты им просто хвастаешься.'},
      {w:'julia', t:'Я им дышу. Как ты — стихами.'},
      {w:'masha', t:'Ладно. Тогда я отвечу по-русски. А ты переведёшь — для практики.'},
      {w:'julia', t:'Идёт. Но учти: «не литература» я тебе ещё припомню.'},
      {w:'masha', t:'Припоминай. Только сначала переведи моё: «прости, я была резкой».'},
      {w:'julia', t:'Fine. «I was harsh.» Видишь? Работает.'}
    ],
    moral:{title:'Перевод — мост, а не замена', text:'Письмо на чужом языке не прячет мысль, а даёт ей слова, которых не хватало. Прощение тоже иногда нуждается в переводе.'},
    xp:12
  },
  {
    id:'swing', emoji:'🎠', title:'Качели на двоих', subject:'Математика · Физика',
    cast:['denis','arseny'], rel:{a:'denis', b:'arseny'},
    why:'Денис и Арсений дружат: один считает, другой строит. Решили сделать качели во дворе и поспорили о длине верёвки.',
    lines:[
      {w:'denis', t:'Арсений, верёвка должна быть два метра. Я посчитал период колебаний.'},
      {w:'arseny', t:'Период — это теория. А ветка выдержит двоих?'},
      {w:'denis', t:'Ветка не моя часть. Я считаю движение.'},
      {w:'arseny', t:'А я строю так, чтобы оно не закончилось в больнице.'},
      {w:'denis', t:'Хорошо. Тогда скажи, какая нагрузка на ветку при двух метрах?'},
      {w:'arseny', t:'Вот это разговор. Дай мне вес, длину и угол — посчитаю.'},
      {w:'denis', t:'Два человека по сорок, ускорение при качании… Итого почти двойной вес.'},
      {w:'arseny', t:'Значит, крепление не хлипкое, а в два раза крепче. И ветку берём толстую.'},
      {w:'denis', t:'А я укорочу до полутора. Период станет быстрее, нагрузки меньше.'},
      {w:'arseny', t:'Идеально. Математика не отменяет материал, а материал — математику.'},
      {w:'denis', t:'Тогда вешаем. И первым качается тот, кто считал.'},
      {w:'arseny', t:'Нет. Первым тот, кто строил. Я проверил, я и рискну.'}
    ],
    moral:{title:'Расчёт и материал спорят, пока не встретятся', text:'Формула не знает, какая ветка гнилая. Доска не знает, каким будет период. Качели получаются там, где считающий и строящий слушают друг друга.'},
    xp:14
  },
  {
    id:'source', emoji:'🔍', title:'Откуда цифра', subject:'Обществознание · География',
    cast:['artem','ivan'], rel:{a:'artem', b:'ivan'},
    why:'Артём и Иван дружат: Иван приносит факты, Артём проверяет, откуда они. Сегодня Иван принёс цифру из интернета.',
    lines:[
      {w:'artem', t:'Иван, ты написал в докладе, что в городе 80 тысяч человек.'},
      {w:'ivan', t:'Нашёл на первом сайте. Красиво написано.'},
      {w:'artem', t:'А кто это написал? И в каком году?'},
      {w:'ivan', t:'Ну… там был форум. И год не указан.'},
      {w:'artem', t:'Тогда это не факт, а слух с цифрой.'},
      {w:'ivan', t:'Но цифра точная. Восемьдесят тысяч.'},
      {w:'artem', t:'Точная цифра из неизвестного места — самая опасная. Ей верят больше всего.'},
      {w:'ivan', t:'Ладно. Где искать правильную?'},
      {w:'artem', t:'Сайт статистики, год переписи, кто опубликовал. Три вещи: источник, дата, автор.'},
      {w:'ivan', t:'Нашёл: перепись 2021 года, официальный сайт. 74 200.'},
      {w:'artem', t:'Вот. И теперь ты скажешь не «примерно 80», а «74 тысячи на 2021 год».'},
      {w:'ivan', t:'И если спросят «откуда?» — я не покраснею.'},
      {w:'artem', t:'Именно. Аргумент без источника — это громкое «я так думаю».'}
    ],
    moral:{title:'Источник — часть факта', text:'Цифра без автора и даты — не знание, а слух. Проверять, откуда ты это взял, — не недоверие, а уважение к собственному выводу.'},
    xp:14
  },
  {
    id:'museum', emoji:'🖼', title:'Локти и история', subject:'Этикет · История',
    cast:['zhanne','olga'], rel:{a:'zhanne', b:'olga'},
    why:'Мадам Жанна и Оля дружат: Жанна учит манерам, Оля водит её по залам музея. Сегодня на выставке Оля чуть не снесла стойку.',
    lines:[
      {w:'zhanne', t:'Оля, в музее есть три правила. Смотреть, не трогать, не мешать.'},
      {w:'olga', t:'Я не трогала! Я просто махнула рукой, чтобы показать фреску.'},
      {w:'zhanne', t:'И задела стойку. Манера — это не про «нельзя», а про «рядом кто-то есть».'},
      {w:'olga', t:'То есть я должна думать, где мои локти, даже когда увлечена?'},
      {w:'zhanne', t:'Особенно когда увлечена. Восторг не повод забыть про соседа.'},
      {w:'olga', t:'А если я хочу показать сразу всё?'},
      {w:'zhanne', t:'Покажи одну вещь так, чтобы её увидели. Остальное — в следующий раз.'},
      {w:'olga', t:'Тогда смотрите: вот здесь трещина в камне. Её залили свинцом в 1712-м.'},
      {w:'zhanne', t:'Вот. Тихо, близко, с датой. Так экскурсия становится подарком, а не толкотнёй.'},
      {w:'olga', t:'А локти?'},
      {w:'zhanne', t:'Локти прижаты. Très bien.'}
    ],
    moral:{title:'Этикет — это память о тех, кто рядом', text:'Правила вежливости придумали не чтобы запрещать, а чтобы восторг одного не стал проблемой другого. Прижми локти — открой историю.'},
    xp:12
  },
  {
    id:'seed', emoji:'🌱', title:'Свет с двух сторон', subject:'Биология · Астрономия',
    cast:['sasha','liza'], rel:{a:'sasha', b:'liza'},
    why:'Саша и Лиза дружат: биология и звёзды. Спорят, нужен ли растениям именно солнечный свет.',
    lines:[
      {w:'sasha', t:'Лиза, я поставила росток под лампу. Он тянется к ней, как к солнцу.'},
      {w:'liza', t:'А он знает, что это не солнце?'},
      {w:'sasha', t:'Ему всё равно. Свет есть свет. Фотосинтез идёт.'},
      {w:'liza', t:'Не любой. Растение берёт красный и синий, зелёный отражает — поэтому оно зелёное.'},
      {w:'sasha', t:'То есть под зелёной лампой ему будет плохо?'},
      {w:'liza', t:'Будет голодно. Свет вроде есть, а еды из него нет.'},
      {w:'sasha', t:'Никогда не думала, что цвет лампы — вопрос питания.'},
      {w:'liza', t:'А я не думала, что звёзды — это чужие солнца, которые тоже светят кому-то.'},
      {w:'sasha', t:'И мы смотрим на свет, который шёл тысячу лет. Растение бы обалдело.'},
      {w:'liza', t:'Растение бы просто повернулось. Оно практичное.'},
      {w:'sasha', t:'Тогда давай опыт: два ростка, красная лампа и зелёная. Кто выше?'},
      {w:'liza', t:'И запишем даты. Через две недели у нас будет настоящий эксперимент.'}
    ],
    moral:{title:'Свет — это ещё и еда', text:'Растение ест не «свет вообще», а определённые цвета в нём. Смотреть на звезду и на росток — два способа увидеть одно и то же.'},
    xp:14
  },
  {
    id:'draft', emoji:'📝', title:'Черновик', subject:'Литература · Мягкие навыки',
    cast:['masha','larisa'], rel:{a:'masha', b:'larisa'},
    why:'Маша и Лариса дружат: Лариса учит говорить о себе, Маша пишет. Сегодня Маша не может сдать сочинение «кто я».',
    lines:[
      {w:'masha', t:'Лариса Евгеньевна, я переписала сочинение восемь раз. И всё не то.'},
      {w:'larisa', t:'Покажи восьмой.'},
      {w:'masha', t:'«Я человек, который любит книги». Это же стыдно, так все пишут.'},
      {w:'larisa', t:'А какой был первый?'},
      {w:'masha', t:'«Когда мне грустно, я читаю вслух, и голос делает грусть меньше».'},
      {w:'larisa', t:'И почему ты его вычеркнула?'},
      {w:'masha', t:'Оно слишком личное. И не про литературу, а про меня.'},
      {w:'larisa', t:'Сочинение «кто я» — это буквально про тебя. Личное здесь и есть тема.'},
      {w:'masha', t:'А если учитель скажет, что это не по плану?'},
      {w:'larisa', t:'План — это скелет. Без твоего голоса он просто стоит и молчит.'},
      {w:'masha', t:'Тогда сдаю первый. Только уберу одну запятую.'},
      {w:'larisa', t:'Вот с этого места поподробнее. Запятая — это уже литература.'}
    ],
    moral:{title:'Черновик — это не ты', text:'Первый вариант часто честнее восьмого. Правка нужна, чтобы убрать лишнее, а не чтобы спрятать себя. Личное — не слабость текста, а его голос.'},
    xp:12
  }
,
{
    id:'gas', emoji:'🌠', title:'Просто газ', subject:'Астрономия · Химия',
    cast:['zhenya','liza'], rel:{a:'zhenya', b:'liza'},
    why:'Лиза перестала разговаривать с Женей после «звёзды — просто газ». Сегодня Женя пришла с извинением.',
    lines:[
      {w:'zhenya', t:'Лиза. Я сказала, что звёзды — просто газ. Это было грубо.'},
      {w:'liza', t:'«Грубо» — мягко сказано. Я на них три года смотрю.'},
      {w:'zhenya', t:'Я имела в виду состав. Водород, гелий. Как в колбе.'},
      {w:'liza', t:'А я вижу свет, который шёл двести лет. И человека, который его поймал.'},
      {w:'zhenya', t:'Я не подумала, что за составом может быть что-то ещё.'},
      {w:'liza', t:'Вот. Формула объясняет, из чего звезда. Но не объясняет, зачем на неё смотреть.'},
      {w:'zhenya', t:'Тогда давай так: ты рассказываешь, что видишь. Я говорю, из чего это.'},
      {w:'liza', t:'Идёт. Начнём с той яркой. Это Вега.'},
      {w:'zhenya', t:'Водород, гелий, немного металлов. И… красиво.'},
      {w:'liza', t:'Вот это уже разговор. Прощаю.'},
      {w:'zhenya', t:'Спасибо. Я больше не буду говорить «просто».'}
    ],
    moral:{title:'Состав не отменяет чуда', text:'Знать, из чего сделана звезда, не мешает ей светить. Объяснение и восхищение — не враги, а два способа смотреть на одно и то же.'},
    xp:14
  },
  {
    id:'inches', emoji:'🥧', title:'Перевод метров', subject:'Математика · Английский',
    cast:['denis','julia'], rel:{a:'denis', b:'julia'},
    why:'Денис и Джулия дружат: он считает в метрах, она приносит рецепты в дюймах. Сегодня пекут бабушкин пирог.',
    lines:[
      {w:'julia', t:'Денис, рецепт бабушки в дюймах. Мне нужен твой калькулятор.'},
      {w:'denis', t:'Один дюйм — два и пятьдесят четыре сотых сантиметра. Дай сюда.'},
      {w:'julia', t:'Форма девять на тринадцать дюймов. Это сколько?'},
      {w:'denis', t:'Двадцать три на тридцать три. Почти противень.'},
      {w:'julia', t:'А почему нельзя просто насыпать «на глаз»?'},
      {w:'denis', t:'Можно. Но тогда каждый раз другой пирог. А рецепт — это повторяемость.'},
      {w:'julia', t:'То есть математика делает бабушкин пирог вечным?'},
      {w:'denis', t:'Математика делает его повторяемым. Вечным — это уже литература.'},
      {w:'julia', t:'Тогда запиши перевод на полях, и я вклею в тетрадь.'},
      {w:'denis', t:'И ещё: триста пятьдесят по Фаренгейту — это сто семьдесят семь по Цельсию.'},
      {w:'julia', t:'Ого. У нас печь в градусах, а рецепт в чужих.'},
      {w:'denis', t:'Вот поэтому перевод — не про язык. Он про то, чтобы получилось.'},
      {w:'julia', t:'Тогда переводи, а я взбиваю. У нас теперь международный пирог.'}
    ],
    moral:{title:'Единицы — это язык', text:'Без перевода дюймов в сантиметры рецепт остаётся красивым текстом. Пересчёт не портит замысел, а даёт ему шанс получиться.'},
    xp:12
  },
  {
    id:'quiet', emoji:'📚', title:'Тихий зал', subject:'Литература · Этикет',
    cast:['masha','zhanne'], rel:{a:'masha', b:'zhanne'},
    why:'Мадам Жанна впервые пришла в школьную библиотеку, Маша показывает ей фонд. Разговор о том, где кончается вежливость.',
    lines:[
      {w:'zhanne', t:'Маша, в библиотеке есть правила, которых нет в музее. Расскажи.'},
      {w:'masha', t:'Тихо, книги на место, не загибать страницы.'},
      {w:'zhanne', t:'А если очень хочется дочитать, а уходить уже пора?'},
      {w:'masha', t:'Тогда закладка. Или запомнить номер страницы.'},
      {w:'zhanne', t:'И всё? Я думала, будет сложнее.'},
      {w:'masha', t:'Сложнее — это не правила. Это когда человек берёт книгу и не возвращает.'},
      {w:'zhanne', t:'А это уже не этикет, а доверие. Хорошо сказано.'},
      {w:'masha', t:'Я думала, вы учите только про вилки и локти.'},
      {w:'zhanne', t:'Вилки — самое простое. Настоящий этикет — не мешать чужой тишине.'},
      {w:'masha', t:'Тогда у нас в зале самый уважаемый человек — тот, кто молчит.'},
      {w:'zhanne', t:'И тот, кто вернул книгу. Я запишусь.'}
    ],
    moral:{title:'Тишина — тоже форма уважения', text:'Вежливость не в приборах и прижатых локтях, а в том, чтобы не отнимать у другого место для мысли. В библиотеке это слышно лучше всего.'},
    xp:12
  },
  {
    id:'pond', emoji:'🪣', title:'Два ведра', subject:'Экология · История',
    cast:['lena','olga'], rel:{a:'lena', b:'olga'},
    why:'Лена и Оля дружат: Лена чистит старый пруд, Оля помнит, что было в нём двести лет назад.',
    lines:[
      {w:'lena', t:'Оля, пруд за школой зарос. Мы хотим вычистить ил и посадить кувшинки.'},
      {w:'olga', t:'Стоп. Этому илу двести лет. Он часть истории.'},
      {w:'lena', t:'И часть болота. Там уже лягушки не квакают.'},
      {w:'olga', t:'А в тысяча восемьсот девяностом здесь была купальня. Ил её и сохранил.'},
      {w:'lena', t:'Хорошо. Тогда не весь ил. Оставим полосу у берега.'},
      {w:'olga', t:'И табличку: «Здесь была купальня купца Ерофеева».'},
      {w:'lena', t:'А середину расчистим, чтобы вода дышала.'},
      {w:'olga', t:'Вот это по-настоящему. Не снести, а договориться.'},
      {w:'lena', t:'Тогда ты пишешь табличку, я таскаю ведра.'},
      {w:'olga', t:'Идёт. И год правильный поставь, а то приду проверять.'},
      {w:'lena', t:'Поставим. История и экология в одном пруду.'}
    ],
    moral:{title:'Не всё старое — мусор', text:'Прежде чем чистить, узнай, что здесь было. Иногда память и порядок можно сохранить одновременно — если сначала спросить.'},
    xp:14
  },
  {
    id:'house', emoji:'🏚', title:'Чей это дом', subject:'Обществознание · История',
    cast:['artem','olga'], rel:{a:'artem', b:'olga'},
    why:'Артём и Оля дружат: он ищет в законах, кому принадлежит старый дом, она — что в нём ценного.',
    lines:[
      {w:'artem', t:'Оля, я взял дом на углу для проекта «права собственности».'},
      {w:'olga', t:'А я для проекта «архитектура девятнадцатого века». У нас один объект.'},
      {w:'artem', t:'Тогда кто-то уступает.'},
      {w:'olga', t:'Или мы делаем один проект, но с двух сторон: что было и что можно.'},
      {w:'artem', t:'То есть я разбираю, кому он принадлежит, а ты — что в нём ценного?'},
      {w:'olga', t:'Да. И вместе решаем, что с ним делать.'},
      {w:'artem', t:'По документам он ничей с девяностых. Значит, можно и снести.'},
      {w:'olga', t:'Можно. А нужно? В нём лепнина и печь с изразцами.'},
      {w:'artem', t:'Тогда в проекте будет не «снести», а «признать памятником».'},
      {w:'olga', t:'И это уже не история и не право отдельно, а решение.'},
      {w:'artem', t:'Договорились. Твои даты, мои статьи закона.'},
      {w:'olga', t:'И одна подпись на двоих.'}
    ],
    moral:{title:'У одного дома несколько правд', text:'История отвечает, что было, право — что можно. Решение появляется только там, где слышны оба ответа.'},
    xp:14
  },
  {
    id:'mistake', emoji:'📓', title:'Право на ошибку', subject:'Мягкие навыки · Химия',
    cast:['larisa','zhenya'], rel:{a:'larisa', b:'zhenya'},
    why:'Лариса уговаривает Женю сдавать и неудачные опыты, чтобы класс видел, как ищут ошибку.',
    lines:[
      {w:'larisa', t:'Женя, ты третий день не сдаёшь отчёт по опыту. Что случилось?'},
      {w:'zhenya', t:'Опыт не получился. Осадок выпал не тот. Я не хочу это показывать.'},
      {w:'larisa', t:'А что показывать хочешь?'},
      {w:'zhenya', t:'Ничего. Пока не получится правильно.'},
      {w:'larisa', t:'Тогда класс не узнает, что ошибаться — нормально.'},
      {w:'zhenya', t:'Ошибка в химии — это испорченные реактивы. Не «нормально».'},
      {w:'larisa', t:'В химии — да. А в учёбе ошибка и есть работа. Иначе откуда возьмётся правильный способ?'},
      {w:'zhenya', t:'Я боюсь, что скажут: «Женя не справилась».'},
      {w:'larisa', t:'Скажут: «Женя проверила и нашла, где не так». Это разные фразы.'},
      {w:'zhenya', t:'И я могу написать в отчёте, что пошло не так и почему?'},
      {w:'larisa', t:'Именно этого и ждут. Неудача с объяснением — самый ценный результат.'},
      {w:'zhenya', t:'Ладно. Допишу и сдам. И осадок опишу честно.'},
      {w:'larisa', t:'Вот и хорошо. Ты не провалилась, ты получила данные.'}
    ],
    moral:{title:'Ошибка с объяснением — результат', text:'Прятать неудачу значит терять самое полезное. Отчёт, где честно написано, что не сработало и почему, стоит трёх удачных.'},
    xp:12
  },
  {
    id:'petri', emoji:'🧫', title:'Скатерть и микробы', subject:'Биология · Этикет',
    cast:['sasha','zhanne'], rel:{a:'sasha', b:'zhanne'},
    why:'Жанна накрывает стол по правилам, Саша проверяет эти правила чашкой Петри.',
    lines:[
      {w:'sasha', t:'Мадам Жанна, можно я поставлю чашку Петри рядом с чаем?'},
      {w:'zhanne', t:'Зачем? Стол накрыт, приборы расставлены.'},
      {w:'sasha', t:'Хочу проверить, что остаётся на скатерти после пальцев.'},
      {w:'zhanne', t:'Правила требуют мыть руки. Этого достаточно.'},
      {w:'sasha', t:'Правила — да. А руки не всегда слушаются правил.'},
      {w:'zhanne', t:'То есть этикет не гарантирует чистоту?'},
      {w:'sasha', t:'Он гарантирует порядок. Чистоту гарантирует мыло.'},
      {w:'zhanne', t:'Хорошо. Тогда наши правила подкрепятся наукой.'},
      {w:'sasha', t:'Через день увидим колонии. И покажем классу.'},
      {w:'zhanne', t:'И это будет самая убедительная лекция по этикету.'},
      {w:'sasha', t:'Мыть руки — вежливость к тем, кто сядет за стол после тебя.'},
      {w:'zhanne', t:'Très bien. Тогда начинаем с мытья — и уже потом накрываем.'}
    ],
    moral:{title:'Правило без причины забывается', text:'Руки моют вежливо не потому, что «так принято», а потому что рядом живут другие. Наука объясняет то, что этикет помнит наизусть.'},
    xp:14
  },
  {
    id:'echo', emoji:'📣', title:'Скорость слуха', subject:'География · Физика',
    cast:['ivan','arseny'], rel:{a:'ivan', b:'arseny'},
    why:'Иван чертит карты, Арсений меряет расстояния эхом. Вместе уточняют город.',
    lines:[
      {w:'arseny', t:'Иван, зачем тебе рулетка? Гора далеко, эхо ближе.'},
      {w:'ivan', t:'Эхо — это не измерение. Это «примерно там».'},
      {w:'arseny', t:'Скорость звука триста сорок метров в секунду. Крик — и половина времени туда.'},
      {w:'ivan', t:'А если ветер? А если эхо вернулось от другой скалы?'},
      {w:'arseny', t:'Тогда сделаем три замера и возьмём среднее.'},
      {w:'ivan', t:'И на карте поставлю не точку, а овал. Плюс-минус двадцать метров.'},
      {w:'arseny', t:'Вот это честно. Карта не обязана быть точнее прибора.'},
      {w:'ivan', t:'Тогда кричи. Я засекаю.'},
      {w:'arseny', t:'Готов. Раз, два, три!'},
      {w:'ivan', t:'Одна и две десятых секунды. Значит, километр восемьсот.'},
      {w:'arseny', t:'А по твоему глазу было два. Неплохо, картограф.'},
      {w:'ivan', t:'И твой звук оказался точнее глаза. Запишу оба способа.'}
    ],
    moral:{title:'У каждого прибора своя точность', text:'Эхо не хуже глаза — у него просто другая ошибка. Честная карта показывает не только место, но и насколько оно известно.'},
    xp:14
  },
  {
    id:'verse', emoji:'✨', title:'Три строчки', subject:'Литература · Астрономия',
    cast:['masha','liza'], rel:{a:'masha', b:'liza'},
    why:'Маша пишет стихи о звёздах, Лиза сверяет названия. Спорят о точности и красоте.',
    lines:[
      {w:'masha', t:'Лиза, послушай: «Ковш висит над крышей, как ложка в пустой руке».'},
      {w:'liza', t:'Красиво. Но ковш — это не Ковш. Это часть Большой Медведицы.'},
      {w:'masha', t:'Мне важно, как это звучит, а не как называется.'},
      {w:'liza', t:'А мне важно, что в стихе можно назвать неправильно. Потом все будут путать.'},
      {w:'masha', t:'Тогда помоги. Как сказать точно и красиво?'},
      {w:'liza', t:'«Семь звёзд Большой Медведицы наклонились над крышей».'},
      {w:'masha', t:'Хм. Это уже не ложка. Но «наклонились» — хорошо.'},
      {w:'liza', t:'И знаешь, что? Стих от точности не умер.'},
      {w:'masha', t:'Проверим. Допишу строфу и покажу тебе.'},
      {w:'liza', t:'Тогда я сверю названия. И добавлю, что это не звёзды, а их свет.'},
      {w:'masha', t:'Вот! «Свет семи звёзд» — это и точнее, и красивее.'},
      {w:'liza', t:'И тогда получится стихотворение, за которое не стыдно перед телескопом.'}
    ],
    moral:{title:'Точность не убивает образ', text:'Плохое название портит и стих, и карту. Настоящее мастерство — сказать верно и при этом красиво; одно другому не мешает.'},
    xp:12
  },
  {
    id:'latin', emoji:'🔭', title:'Латинские имена', subject:'Английский · Астрономия',
    cast:['julia','liza'], rel:{a:'julia', b:'liza'},
    why:'Джулия собирает английские названия созвездий, Лиза добавляет латинские. Вместе делают таблицу для класса.',
    lines:[
      {w:'julia', t:'Лиза, как будет Большая Медведица по-английски?'},
      {w:'liza', t:'The Great Bear. А в астрономии — Ursa Major. Латынь.'},
      {w:'julia', t:'Три названия для одного ковша.'},
      {w:'liza', t:'Четыре, если считать «Большой Ковш» отдельно.'},
      {w:'julia', t:'Почему так много?'},
      {w:'liza', t:'Потому что называли разные народы и в разное время. И каждый видел своё.'},
      {w:'julia', t:'То есть язык решает, что ты увидишь?'},
      {w:'liza', t:'Язык решает, как назовёшь. А увидишь всегда одно и то же небо.'},
      {w:'julia', t:'Тогда в проекте сделаю таблицу: русский, английский, латынь.'},
      {w:'liza', t:'И рисунок — где кончается медведь и начинается ковш.'},
      {w:'julia', t:'Медведь с ковшом. Это уже сюжет для рассказа.'},
      {w:'liza', t:'И для урока. Идёт, я дам тебе точные латинские формы.'}
    ],
    moral:{title:'У одного неба много имён', text:'Названия меняются от языка к языку, а звёзды остаются. Перевод — это способ увидеть, что мы смотрим на одно и то же.'},
    xp:12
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
