// Location · Contact 시안 비교 → 시안/Location.html · 시안/Contact.html
// 각 화면 = ../index.html?loc=N (또는 con=N) — 사이트 본체 하나로 미리보기, 복사본 없음
const fs = require('fs');
const path = require('path');

const SETS = {
  '인트로': { key: 'intro', anchor: '', note: '사진이 들어가지 않는 인트로만 모았습니다. "다시 보기"로 처음부터 재생, 화면을 누르면 건너뜁니다. 지금 사이트는 4 셔터(사진).', L: [
    ['13', 'Line Draw', 'NEW · JUN & YUNJI 를 버밀리언 선으로 그린 뒤 색이 채워짐.'],
    ['14', 'Ticket Punch', 'NEW · 입장권이 미끄러져 들어오고 구멍이 톡 뚫림 (ADMIT TWO · 날짜 · 장소).'],
    ['1', 'Current', '처음 버전: 로고 · We are getting married · JUN & YUNJI 가 차례로 떠오름.'],
    ['2', 'Curtain', '위아래 버밀리언 판에 JUN / YUNJI, 판이 갈라지며 열림.'],
    ['3', 'Date Roll', '16.10.2027 숫자가 슬롯처럼 굴러가 맞춰짐.'],
    ['5', 'Stamp', '종이 바탕에 손그림 스탬프가 쾅.'],
    ['6', 'Typewriter', '> we are getting married 를 한 글자씩 타자.'],
    ['7', 'Bands', '버밀리언 · 흰 띠 세 줄이 엇갈려 흐르다 빠짐.'],
    ['8', 'Iris', '가운데 점이 원으로 퍼지며 첫 화면이 열림.'],
    ['9', 'Meet & Zoom', 'JUN 과 YUNJI 가 만나고 화면 속으로 줌.'],
    ['10', 'Envelope', '버밀리언 봉투가 열리고 화면이 위로 올라감.'],
    ['11', 'Film Leader', '흑백 필름 카운트다운 3 · 2 · 1 (갤러리 필름 스트립과 어울림).'],
    ['12', 'Word Flash', 'WE / ARE / GETTING / MARRIED 가 화면을 꽉 채우며 바뀜.']
  ]},
  'Gallery타이포': { key: 'gh', anchor: 'gallerySec', note: '필름 스트립(확정) 위 제목 글씨 시안. 3 은 지금 적용된 문장형.', L: [
    ['3', 'Sentence', '지금: 작은 GALLERY + 함께 걸어온 계절의 장면들. (크게)'],
    ['11', 'Edge Code', '필름 가장자리 인쇄처럼 ▸ 400TX GALLERY ▸ 2027 ▸ 04/17 (호박색 타자기 글씨) + 굵은 문장.'],
    ['12', 'Sticker', 'Location · Contact 와 같은 버밀리언 스티커, 핀에 매달려 흔들림 + 굵은 문장.'],
    ['13', 'Slate', '촬영 슬레이트(클래퍼보드): 줄무늬 띠 + SCENE 06 | GALLERY | TAKE 04.'],
    ['14', 'Roll Caption', '타자기 ROLL 01 — GALLERY + 깜빡이는 커서.'],
    ['15', 'Outline', '외곽선 대형 GALLERY 위에 굵은 문장.'],
    ['16', 'Masking Tape', '작은 GALLERY + 마스킹 테이프에 쓴 문장.'],
    ['17', 'Frame Count', '버밀리언 큰 숫자 04 + GALLERY · frames.'],
    ['18', 'Center', '가운데 넓은 자간 GALLERY + 짧은 버밀리언 줄 + 문장.']
  ]}
};

module.exports = function ({ OUT }) {
  const dir = path.join(OUT, '시안');
  fs.mkdirSync(dir, { recursive: true });
  Object.entries(SETS).forEach(([name, S]) => {
    const src = (n) => S.key === 'intro' ? `../index.html?intro=${n}` : S.key === 'ft' ? `../index.html?ft=${n}&nointro=1#end` : `../index.html?${S.key}=${n}&nointro=1#${S.anchor}`;
    fs.writeFileSync(path.join(dir, name + '.html'), `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${name} 시안</title>
<link rel="icon" href="../assets/favicon/favicon.ico" sizes="any" />
<style>
  body { margin: 0; background: #111; color: #F2F1EE; font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; }
  header { padding: 32px 32px 0; } header h1 { margin: 0 0 8px; font-weight: 400; letter-spacing: .2em; font-size: 14px; }
  header p { margin: 0; color: rgba(242,241,238,.6); font-size: 13px; line-height: 1.7; }
  nav { margin-top: 12px; display: flex; gap: 14px; } nav a { color: #F2F1EE; font-size: 12px; }
  main { display: flex; gap: 28px; overflow-x: auto; padding: 28px 32px; }
  article { flex: none; width: 375px; }
  iframe { width: 375px; height: 760px; border: 0; border-radius: 26px; background: #F2F1EE; box-shadow: 0 0 0 8px #222; }
  h2 { font-size: 14px; font-weight: 600; margin: 20px 0 6px; } p { font-size: 13px; color: rgba(242,241,238,.6); margin: 0 0 10px; line-height: 1.6; }
  a { color: #F2F1EE; font-size: 12px; }
  button { background: none; border: 1px solid rgba(242,241,238,.5); color: #F2F1EE; border-radius: 999px; padding: 4px 12px; font: inherit; font-size: 12px; cursor: pointer; }
</style></head>
<body><header><h1>${name.toUpperCase()} · ${S.L.length}</h1><p>${S.note || '작은 머리 · 작은 글씨의 부록 스타일. 9~16 이 새 시안입니다.'} 화면은 해당 섹션 위치에서 시작합니다.</p>
</header>
<main>${S.L.map(([n, t, mood]) => `
  <article>
    <iframe src="${src(n)}" title="${t}" loading="lazy"></iframe>
    <h2>${n} · ${t}</h2>
    <p>${mood}</p>
    <a href="${src(n)}" target="_blank">새 창으로 열기 →</a> &nbsp; <button type="button" class="rp">다시 보기</button>
  </article>`).join('')}
</main>
<script>
  // 다시 보기: 주소에 시각을 붙여 새로 불러옴 (내 컴퓨터에서 파일로 열었을 때도 동작)
  document.querySelectorAll('.rp').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.closest('article').querySelector('iframe');
      var u = f.getAttribute('src').replace(/([?&])r=\\d+&?/, '$1').replace(/[?&]$/, '');
      var hash = '', k = u.indexOf('#'); if (k > -1) { hash = u.slice(k); u = u.slice(0, k); }
      f.setAttribute('src', u + (u.indexOf('?') > -1 ? '&' : '?') + 'r=' + Date.now() + hash);
    });
  });
</script>
</body></html>`);
  });
};
