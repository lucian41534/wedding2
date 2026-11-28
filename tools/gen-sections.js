// Location · Contact 시안 비교 → 시안/Location.html · 시안/Contact.html
// 각 화면 = ../index.html?loc=N (또는 con=N) — 사이트 본체 하나로 미리보기, 복사본 없음
const fs = require('fs');
const path = require('path');

const SETS = {
  Gallery: { key: 'gal', anchor: 'gallerySec', note: '갤러리 배치 시안 (4칸 · 각 칸 사진은 차례로 바뀜). 5 는 지금 사이트에 적용된 매거진. 10~16 이 새 시안. 13 은 아래로 스크롤해야 움직입니다.', L: [
    ['10', 'Stagger', 'NEW · 두 줄로, 오른쪽 줄이 반 칸 내려온 엇갈림. 둥근 모서리.'],
    ['11', 'Circle', 'NEW · 큰 원 안의 사진 한 장 + 아래 작은 정사각 세 장.'],
    ['12', 'Prints', 'NEW · 검정 바탕에 흰 테두리 인화지 네 장이 기울어져 겹친 콜라주.'],
    ['13', 'Side Scroll', 'NEW · 섹션이 고정되고, 내려가는 만큼 사진이 옆으로 흘러감.'],
    ['14', 'Editorial', 'NEW · 한 장씩 크게, 사진 아래 번호와 얇은 줄. 가로 · 세로 사진 번갈아.'],
    ['15', 'Mat Frame', 'NEW · 버밀리언 바탕에 흰 매트 액자 2×2.'],
    ['16', 'Arches', 'NEW · 위 · 아래로 둥근 아치 창 네 개.'],
    ['1', 'Grid', '2×2 같은 크기.'],
    ['2', 'Hero + Three', '큰 한 장 + 아래 정사각 세 장.'],
    ['3', 'Film Strip', '검정 필름 위 3:2 네 컷.'],
    ['4', 'Polaroids', '기울어진 폴라로이드 네 장.'],
    ['5', 'Magazine', '지금 적용: 비대칭 네 칸 + 큰 번호 01~04.'],
    ['6', 'Contact Sheet', '검정 밀착 인화지 + 붉은 그리스펜슬.'],
    ['7', 'Swipe Cards', '옆으로 넘기는 둥근 카드.'],
    ['8', 'Stacking', '스크롤하면 한 장씩 쌓임.'],
    ['9', 'Vermilion Zigzag', '버밀리언 바탕 지그재그.']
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
