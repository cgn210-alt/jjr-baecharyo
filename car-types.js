// 차종별 표시(색·아이콘). 공개 화면과 관리자 화면이 함께 씀. 같은 차종은 항상 같은 색·아이콘
var CAR_ICONS = {
  sedan: '<path d="M2.5 16v-3.2L5 9h8.5l3.6 3.4H20a1.5 1.5 0 0 1 1.5 1.5V16"/><path d="M2.5 16h19"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>',
  suv:   '<path d="M2.5 16V10l2-3.5h10L18 10h2a1.5 1.5 0 0 1 1.5 1.5V16"/><path d="M2.5 16h19"/><path d="M10 6.5V10M2.5 10H18"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>',
  van:   '<path d="M2.5 16V7.5a1.5 1.5 0 0 1 1.5-1.5h11l6.5 5.5V16"/><path d="M2.5 16h19"/><path d="M15 6v5.5h6.5M9 6v5.5M2.5 11.5H15"/><circle cx="7" cy="16.5" r="1.7"/><circle cx="17" cy="16.5" r="1.7"/>'
};

// 차종 → 색 클래스, 아이콘
var CAR_TYPES = [
  { type:'소나타',   cls:'badge-sonata', icon:'sedan' },
  { type:'K3',       cls:'badge-k3',     icon:'sedan' },
  { type:'아반떼',   cls:'badge-avante', icon:'sedan' },
  { type:'셀토스',   cls:'badge-celtos', icon:'suv' },
  { type:'스타리아', cls:'badge-staria', icon:'van' }
];

function carTypeInfo(type) {
  var t = String(type || '').trim().toUpperCase();
  for (var i = 0; i < CAR_TYPES.length; i++) {
    if (CAR_TYPES[i].type.toUpperCase() === t) return CAR_TYPES[i];
  }
  return { type: type, cls: 'badge-reserve', icon: 'sedan' };
}

function typeToBadge(type) { return carTypeInfo(type).cls; }

function carIconSvg(type, size) {
  var s = size || 20;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    CAR_ICONS[carTypeInfo(type).icon] + '</svg>';
}

// 배차 목적 → 기본 제목
var PURPOSES = ['장례조문', '방문', '워크숍', '회식', '기타'];
function purposeTitle(p) { return (p && p !== '기타') ? p + ' 차량배차' : '차량배차'; }

// ── 안내 항목 ─────────────────────────────────
// 항목 종류: text(글), map(지도·주소), tel(연락처), link(링크 버튼)
var ITEM_TYPES = [
  { key:'text', name:'글' },
  { key:'map',  name:'지도' },
  { key:'tel',  name:'연락처' },
  { key:'link', name:'링크' }
];

// 처음 쓰는 안내 틀
function defaultInfoItems() {
  return [
    { type:'text', label:'목적',     value:'' },
    { type:'text', label:'일시',     value:'' },
    { type:'text', label:'장소',     value:'' },
    { type:'map',  label:'주소',     value:'', url:'' },
    { type:'tel',  label:'연락처',   value:'' },
    { type:'text', label:'대중교통', value:'' }
  ];
}

// 저장된 안내 항목. 예전 저장본(funeral·date·place·addr·mapUrl)은 항목으로 바꿔 읽음
function infoItemsFrom(info) {
  info = info || {};
  if (info.items) {
    var arr = Array.isArray(info.items) ? info.items : Object.values(info.items);
    return arr.filter(function(it) { return it && typeof it === 'object'; }).map(function(it) {
      return { type: it.type || 'text', label: String(it.label || ''), value: String(it.value || ''), url: String(it.url || '') };
    });
  }
  var funeral = (info.purpose || '장례조문') === '장례조문';
  return [
    { type:'text', label: funeral ? '장례' : '목적', value: info.funeral || '' },
    { type:'text', label:'일시', value: info.date  || '' },
    { type:'text', label:'장소', value: info.place || '' },
    { type:'map',  label:'주소', value: info.addr  || '', url: info.mapUrl || '' },
    { type:'tel',  label:'연락처',   value:'' },
    { type:'text', label:'대중교통', value:'' }
  ];
}
