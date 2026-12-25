// 차종별 표시(색·아이콘). 공개 화면과 관리자 화면이 함께 씀. 같은 차종은 항상 같은 색·아이콘
var CAR_ICONS = {
  sedan: '<path d="M2.5 16v-3.2L5 9h8.5l3.6 3.4H20a1.5 1.5 0 0 1 1.5 1.5V16"/><path d="M2.5 16h19"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>',
  suv:   '<path d="M2.5 16V10l2-3.5h10L18 10h2a1.5 1.5 0 0 1 1.5 1.5V16"/><path d="M2.5 16h19"/><path d="M10 6.5V10M2.5 10H18"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>',
  truck: '<path d="M2.5 16V6.5h11V16"/><path d="M13.5 9.5H18l3.5 3.5V16"/><path d="M2.5 16h19"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>',
  van:   '<path d="M2.5 16V7.5a1.5 1.5 0 0 1 1.5-1.5h11l6.5 5.5V16"/><path d="M2.5 16h19"/><path d="M15 6v5.5h6.5M9 6v5.5M2.5 11.5H15"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>'
};

// 차종 → 색, 아이콘. 차종 이름 앞부분이 같으면 같은 차종으로 봄(예: 스타렉스 밴 → 스타렉스)
var CAR_TYPES = [
  { type:'소나타',   label:'소나타',      cls:'badge-sonata',  color:'#1a6fd4', icon:'sedan' },
  { type:'K3',       label:'K3',          cls:'badge-k3',      color:'#1e9e50', icon:'sedan' },
  { type:'아반떼',   label:'아반떼',      cls:'badge-avante',  color:'#0e8a86', icon:'sedan' },
  { type:'셀토스',   label:'셀토스',      cls:'badge-celtos',  color:'#6c3dd4', icon:'suv' },
  { type:'스타리아', label:'스타리아',    cls:'badge-staria',  color:'#e8620a', icon:'van' },
  { type:'스타렉스', label:'스타렉스',   cls:'badge-starex',  color:'#a0522d', icon:'van' },
  { type:'포터',     label:'포터',       cls:'badge-porter',  color:'#4b5563', icon:'truck' }
];

// 차종 색을 한 곳에서 정함 (두 화면 공통)
document.write('<style>' + CAR_TYPES.map(function(t) {
  return '.' + t.cls + '{background:' + t.color + ';color:#fff}';
}).join('') + '.badge-reserve{background:#b0aca4;color:#fff}</style>');

function typeKey(s) { return String(s || '').replace(/[\s()]/g, '').toUpperCase(); }

function carTypeInfo(type) {
  var t = typeKey(type);
  for (var i = 0; i < CAR_TYPES.length; i++) {
    if (t && t.indexOf(typeKey(CAR_TYPES[i].type)) === 0) return CAR_TYPES[i];
  }
  return { type: type, label: type, cls: 'badge-reserve', color:'#b0aca4', icon: 'sedan' };
}

function typeToBadge(type) { return carTypeInfo(type).cls; }

function carIconSvg(type, size) {
  var s = size || 20;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    CAR_ICONS[carTypeInfo(type).icon] + '</svg>';
}

// ── 회사 차량 목록 ───────────────────────────
// 번호 · 전용 표기 · 차종 · 유종 · 차량 번호. 바꾸면 FLEET_VER를 올림(저장된 배차는 차량 번호 끝 4자리로 이어받음)
var FLEET_VER = 4;
var FLEET = [
  { no:'1호',  owner:'대표',           type:'소나타',      fuel:'휘발유', plate:'177하 5311' },
  { no:'2호',  owner:'경영본부장',     type:'K3',          fuel:'휘발유', plate:'177호 2457' },
  { no:'3호',  owner:'퐁당제작본부장', type:'K3',          fuel:'휘발유', plate:'177허 1440' },
  { no:'4호',  owner:'홍보단장',       type:'아반떼',      fuel:'휘발유', plate:'181호 1476' },
  { no:'5호',  owner:'', type:'셀토스',      fuel:'휘발유', plate:'177호 2459' },
  { no:'6호',  owner:'', type:'셀토스',      fuel:'휘발유', plate:'177호 2460' },
  { no:'7호',  owner:'', type:'셀토스',      fuel:'휘발유', plate:'177호 2461' },
  { no:'8호',  owner:'', type:'스타리아',    fuel:'경유',   plate:'177호 2526' },
  { no:'9호',  owner:'', type:'스타리아',    fuel:'경유',   plate:'177호 2527' },
  { no:'10호', owner:'', type:'스타리아',    fuel:'경유',   plate:'177호 2528' },
  { no:'11호', owner:'', type:'스타리아',    fuel:'경유',   plate:'177호 8423' },
  { no:'12호', owner:'', type:'스타렉스 밴', fuel:'경유',   plate:'95수 7338' },
  { no:'13호', owner:'', type:'포터2(탑차)', fuel:'경유',   plate:'81고 5210' }
];

function plateKey(plate) { return String(plate || '').replace(/\D/g, '').slice(-4); }

// 저장된 배차(부서·운전자·탑승인원)를 차량 번호 끝 4자리로 맞춰 새 목록에 옮김
function applyFleet(oldCars) {
  return FLEET.map(function(v) {
    var o = (oldCars || []).filter(function(c) { return plateKey(c.plate) === plateKey(v.plate); })[0] || {};
    return {
      no: v.no, owner: v.owner, type: v.type, fuel: v.fuel, plate: v.plate, badge: typeToBadge(v.type),
      dept: o.dept || '', driver: o.driver || '', count: o.count || 0, passengers: o.passengers || [], hidden: !!o.hidden
    };
  });
}

// 유종 표시 (휘발유 초록, 경유 주황)
function fuelChip(fuel, id) {
  var f = String(fuel || '').trim();
  var cls = f.indexOf('경유') >= 0 ? ' diesel' : (f.indexOf('휘발유') >= 0 ? ' gas' : '');
  return '<span class="car-fuel' + cls + '"' + (id ? ' id="' + id + '"' : '') + (f ? '' : ' style="display:none"') + '>' +
    f.replace(/&/g,'&amp;').replace(/</g,'&lt;') + '</span>';
}

// 배차 목적 → 기본 제목
var PURPOSES = ['장례조문', '방문', '워크숍', '회식', '기타'];
function purposeTitle(p) { return (p && p !== '기타') ? p + ' 차량배차' : '차량배차'; }

// ── 안내 항목 ─────────────────────────────────
// 항목 종류: text(글), map(지도·주소), tel(연락처), link(링크 버튼)
var ITEM_TYPES = [
  { key:'text', name:'글',     desc:'일시·장소·안내 문장',
    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h9"/></svg>' },
  { key:'map',  name:'지도',   desc:'주소와 길찾기 버튼이 나옴',
    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>' },
  { key:'tel',  name:'연락처', desc:'전화번호를 누르면 바로 전화',
    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>' },
  { key:'link', name:'링크',   desc:'누르면 열리는 버튼',
    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>' }
];
function itemTypeInfo(key) { return ITEM_TYPES.filter(function(t) { return t.key === key; })[0] || ITEM_TYPES[0]; }

// 처음 쓰는 안내 틀
function defaultInfoItems() {
  return [
    { type:'text', label:'목적',     value:'' },
    { type:'text', label:'일시',     value:'' },
    { type:'text', label:'장소',     value:'' },
    { type:'tel',  label:'연락처',   value:'' },
    { type:'map',  label:'주소',     value:'', url:'' },
    { type:'text', label:'대중교통', value:'' }
  ];
}

// 예전 순서로 저장된 자료는 연락처를 주소·길찾기 바로 위로 올려 읽음 (관리자가 한 번 저장하면 그 순서를 그대로 따름)
function telAboveMap(list) {
  var m = list.findIndex(function(it) { return it.type === 'map'; });
  if (m < 0) return list;
  var after = list.slice(m);
  return list.slice(0, m)
    .concat(after.filter(function(it) { return it.type === 'tel'; }))
    .concat(after.filter(function(it) { return it.type !== 'tel'; }));
}

// 저장된 안내 항목. 예전 저장본(funeral·date·place·addr·mapUrl)은 항목으로 바꿔 읽음
function infoItemsFrom(info) {
  info = info || {};
  if (info.items) {
    var arr = Array.isArray(info.items) ? info.items : Object.values(info.items);
    var list = arr.filter(function(it) { return it && typeof it === 'object'; }).map(function(it) {
      return { type: it.type || 'text', label: String(it.label || ''), value: String(it.value || ''), url: String(it.url || '') };
    });
    return info.itemsVer ? list : telAboveMap(list);
  }
  var funeral = (info.purpose || '장례조문') === '장례조문';
  return [
    { type:'text', label: funeral ? '장례' : '목적', value: info.funeral || '' },
    { type:'text', label:'일시', value: info.date  || '' },
    { type:'text', label:'장소', value: info.place || '' },
    { type:'tel',  label:'연락처',   value:'' },
    { type:'map',  label:'주소', value: info.addr  || '', url: info.mapUrl || '' },
    { type:'text', label:'대중교통', value:'' }
  ];
}

// ── 아래에서 올라오는 확인 창 (브라우저 기본 confirm 대신) ──
function appConfirm(msg, okLabel, danger) {
  return new Promise(function(resolve) {
    var w = document.createElement('div');
    w.className = 'sheet-wrap';
    w.innerHTML = '<div class="sheet" role="dialog" aria-modal="true"><div class="sheet-grip"></div>' +
      '<div class="sheet-msg"></div><div class="sheet-btns">' +
      '<button type="button" class="sheet-cancel">취소</button>' +
      '<button type="button" class="sheet-ok' + (danger ? ' danger' : '') + '"></button></div></div>';
    w.querySelector('.sheet-msg').textContent = msg;
    w.querySelector('.sheet-ok').textContent = okLabel || '확인';
    document.body.appendChild(w);
    requestAnimationFrame(function() { requestAnimationFrame(function() { w.classList.add('show'); }); });
    var bk = backOpen(function() { close(false, true); });
    var done = false;
    function close(v, fromBack) {
      if (done) return; done = true;
      if (!fromBack) backDone(bk);
      w.classList.remove('show');
      setTimeout(function() { w.remove(); }, 320);
      resolve(v);
    }
    w.querySelector('.sheet-cancel').onclick = function() { close(false); };
    w.querySelector('.sheet-ok').onclick = function() { close(true); };
    w.addEventListener('click', function(e) { if (e.target === w) close(false); });
  });
}


// ── 뒤로가기: 페이지를 떠나지 않고 직전 단계(창·펼친 카드·탭)부터 닫음 ──
// backOpen(닫는 함수) → 표시. 화면에서 직접 닫았으면 backDone(표시).
var _backStack = [], _backSilent = 0;
function backOpen(fn) {
  var e = { fn: fn, dead: false };
  _backStack.push(e);
  try { history.pushState({ appBack: _backStack.length }, ''); } catch (err) {}
  return e;
}
function backDone(e) {
  if (!e || e.dead) return;
  e.dead = true;
  if (_backStack[_backStack.length - 1] === e) { _backSilent++; history.back(); }
}
window.addEventListener('popstate', function() {
  var e = _backStack.pop();
  if (_backSilent) { _backSilent--; return; }
  if (!e) return;
  if (e.dead) { if (_backStack.length) history.back(); return; }
  e.dead = true;
  e.fn();
});

// ── 아래에서 올라오는 고르기 창 ──
// options: [{ key, name, desc, icon(svg 문자열) }]. 고른 key를, 닫으면 null을 돌려줌
function appPick(title, options, current) {
  return new Promise(function(resolve) {
    var w = document.createElement('div');
    w.className = 'sheet-wrap';
    w.innerHTML = '<div class="sheet" role="dialog" aria-modal="true"><div class="sheet-grip"></div>' +
      '<div class="sheet-title"></div><div class="pick-list"></div></div>';
    w.querySelector('.sheet-title').textContent = title;
    var list = w.querySelector('.pick-list');
    options.forEach(function(o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pick-row' + (o.key === current ? ' on' : '');
      b.innerHTML = '<span class="pick-icon">' + (o.icon || '') + '</span>' +
        '<span class="pick-text"><span class="pick-name"></span><span class="pick-desc"></span></span>' +
        '<span class="pick-check">' + (o.key === current ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>' : '') + '</span>';
      b.querySelector('.pick-name').textContent = o.name;
      b.querySelector('.pick-desc').textContent = o.desc || '';
      b.onclick = function() { close(o.key); };
      list.appendChild(b);
    });
    document.body.appendChild(w);
    requestAnimationFrame(function() { requestAnimationFrame(function() { w.classList.add('show'); }); });
    var bk = backOpen(function() { close(null, true); });
    var done = false;
    function close(v, fromBack) {
      if (done) return; done = true;
      if (!fromBack) backDone(bk);
      w.classList.remove('show');
      setTimeout(function() { w.remove(); }, 320);
      resolve(v);
    }
    w.addEventListener('click', function(e) { if (e.target === w) close(null); });
  });
}
