const MENU = [
  ['교회안내', 'about.html', [['교회소개', 'intro'], ['담임목사', 'pastor'], ['섬기는 분', 'staff'], ['오시는 길', 'location']]],
  ['예배와 말씀', 'worship.html', [['예배시간', 'time'], ['설교영상', 'sermon'], ['금요기도회', 'friday']]],
  ['사역', 'ministry.html', [['찬양', 'praise'], ['소그룹', 'group'], ['나눔', 'share']]],
  ['다음세대/청년', 'next.html', [['유아·유치부', 'infant'], ['아동부', 'kids'], ['청소년부', 'youth'], ['청년부', 'young']]],
];
const GUIDE = [['새가족안내', 'newcomer'], ['주차안내', 'parking'], ['주보', 'bulletin'], ['온라인신청', 'apply'], ['헌금안내', 'offering'], ['교우소식', 'news'], ['중보기도 요청', 'prayer']];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = location.pathname.split('/').pop() || 'index.html';
const val = v => v || '<span class="blank"></span>'; // 비어 있는 값은 밑줄 빈칸으로
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  play: '<circle cx="12" cy="12" r="10.6"/><path class="fill" d="M9.6 7.6v8.8l7-4.4z"/>',
};
const LOGO = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M18 2.5v13H4.5C6 8.500 11 3.700 18 2.500z" fill="#6f9fd8"/><path d="M22 2.500v13h13.500C34 8.500 29 3.700 22 2.500z" fill="#24357e"/><path d="M4 19.500h14V38H4z" fill="#24357e"/><path d="M22 19.500h14V38H22z" fill="#6f9fd8"/></svg><span>${CHURCH.name}</span>`;

const header = $('#header');
header.innerHTML = `<div class="bar">
  <a class="logo" href="index.html" aria-label="${CHURCH.name} 홈">${LOGO}</a>
  <nav id="nav" aria-label="주 메뉴"><ul>${MENU.map(([t, h, sub]) => `<li${h === page ? ' class="on"' : ''}><a href="${h}">${t}</a><ul>${sub.map(([n, id]) => `<li><a href="${h}#${id}">${n}</a></li>`).join('')}</ul></li>`).join('')}</ul></nav>
  <button class="search" aria-label="메뉴 검색">${icon(ICON.search)}</button>
  <button class="burger" aria-label="메뉴 열기" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button>
</div>`;

$('#footer').innerHTML = `<div class="wrap">
  <a class="logo" href="index.html" aria-label="${CHURCH.name} 홈">${LOGO}</a>
  <p>${GUIDE.slice(0, 4).map(([n, id]) => `<a href="guide.html#${id}">${n}</a>`).join('')}<small>COPYRIGHT(C) ${CHURCH.name}. ALL RIGHTS RESERVED</small></p>
  <address><b>${CHURCH.name}</b>TEL : ${val(CHURCH.tel)} | FAX : ${val(CHURCH.fax)}<br>주소 : ${val(CHURCH.address)}</address>
</div>`;

// 모바일 메뉴
const burger = $('.burger');
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};
burger.onclick = () => setMenu(!document.body.classList.contains('menu-open'));
$('#nav').onclick = e => e.target.closest('a') && setMenu(false);

// 메뉴 검색
const dlg = document.createElement('dialog');
dlg.className = 'finder';
dlg.innerHTML = '<form method="dialog"><label for="q">무엇을 찾으세요?</label><div><input id="q" type="search" autocomplete="off" placeholder="예: 주차, 새가족"><button aria-label="닫기">닫기</button></div></form><ul></ul>';
document.body.append(dlg);
const LINKS = [...MENU.flatMap(([, h, sub]) => sub.map(([n, id]) => [n, `${h}#${id}`])), ...GUIDE.map(([n, id]) => [n, `guide.html#${id}`])];
const find = () => {
  const q = $('#q').value.replace(/\s/g, '');
  const hit = LINKS.filter(([n]) => n.replace(/\s/g, '').includes(q));
  $('ul', dlg).innerHTML = hit.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('') || '<li>찾는 메뉴가 없습니다. 다른 말로 검색해 보세요.</li>';
};
$('#q').oninput = find;
$('#q').onkeydown = e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const a = $('ul a', dlg);
  if (a) a.click();
};
$('.search').onclick = () => { $('#q').value = ''; find(); dlg.showModal(); };
dlg.onclick = e => { if (e.target === dlg || e.target.closest('a')) dlg.close(); };

// config.js 값 채우기
$$('[data-church]').forEach(el => { el.innerHTML = val(CHURCH[el.dataset.church]); });
const bar = $('#sunday');
if (bar) bar.innerHTML = `<b>주일예배</b>${CHURCH.sunday.map(([n, t]) => `<span>${n} <strong>${val(t)}</strong></span>`).join('')}`;
const table = $('#services');
if (table) table.innerHTML = CHURCH.services.map(r => `<tr><th scope="row">${r[0]}</th><td>${val(r[1])}</td><td>${val(r[2])}</td></tr>`).join('');

const play = s => s.url ? `<a class="play" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.title || s.type} 영상 보기">${icon(ICON.play)}</a>` : `<a class="play" href="worship.html#sermon" aria-label="설교영상 목록 보기">${icon(ICON.play)}</a>`;
const words = s => `<p>[ ${s.type} ]</p><h3>${val(s.title)}</h3><p>${val(s.verse)}</p>${play(s)}`;
if ($('#sermon-slides')) {
  $('#sermon-slides').innerHTML = CHURCH.sermons.map(s => `<div class="slide">${words(s)}</div>`).join('');
  $('#friday-card').innerHTML = words(CHURCH.friday);
}
const list = $('#sermon-list');
if (list) list.innerHTML = [...CHURCH.sermons, CHURCH.friday].map(s => `<li><span>${s.type}</span><b>${val(s.title)}</b><span>${val(s.verse)}</span>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">영상 보기</a>` : '<em>영상 준비 중</em>'}</li>`).join('');

// 슬라이드
$$('[data-slider]').forEach(root => {
  const slides = $$('.slide', root), dots = $('.dots', root), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let now = 0, timer, paused = still;
  dots.innerHTML = slides.map((_, i) => `<button aria-label="${i + 1}번 슬라이드"></button>`).join('') + '<button class="pause"></button>';
  const btn = $('.pause', dots);
  const show = i => {
    now = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('on', k === now); s.inert = k !== now; });
    $$('button:not(.pause)', dots).forEach((b, k) => b.setAttribute('aria-current', k === now));
  };
  const run = () => {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => show(now + 1), +root.dataset.slider);
    btn.classList.toggle('stopped', paused);
    btn.setAttribute('aria-label', paused ? '자동 넘김 시작' : '자동 넘김 멈춤');
  };
  $$('button:not(.pause)', dots).forEach((b, k) => { b.onclick = () => { show(k); run(); }; });
  btn.onclick = () => { paused = !paused; run(); };
  $$('[data-step]', root).forEach(b => { b.onclick = () => { show(now + +b.dataset.step); run(); }; });
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) { show(now - Math.sign(d)); run(); } });
  show(0); run();
});

// 헤더가 스크립트로 그려진 뒤 앵커 위치를 다시 맞춤
if (location.hash) addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView());
