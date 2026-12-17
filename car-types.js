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
