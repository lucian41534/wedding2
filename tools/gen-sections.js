// Location · Contact 시안 비교 → 시안/Location.html · 시안/Contact.html
// 각 화면 = ../index.html?loc=N (또는 con=N) — 사이트 본체 하나로 미리보기, 복사본 없음
const fs = require('fs');
const path = require('path');

const SETS = {
  '인트로': { key: 'intro', anchor: '', note: '메인 첫 화면 전에 뜨는 인트로. 각 화면의 "다시 보기"로 처음부터 재생합니다. 화면을 누르면 건너뜁니다.', L: [
    ['1', 'Current', '지금: 검정 바탕에 로고 · We are getting married · JUN & YUNJI 가 차례로 떠오름.'],
    ['2', 'Curtain', '위아래 버밀리언 판에 JUN / YUNJI 가 양옆에서 밀려오고, 판이 위아래로 갈라지며 첫 화면이 열림.'],
    ['3', 'Date Roll', '16.10.2027 숫자가 슬롯처럼 굴러가 맞춰지고, 화면이 위로 걷힘.'],
    ['4', 'Shutter', '사진이 찰칵찰칵 플래시와 함께 넘어가다 마지막 컷에 이름.'],
    ['5', 'Stamp', '종이 바탕에 손그림 스탬프가 쾅 찍히고 잉크 원이 퍼짐.'],
    ['6', 'Typewriter', '> we are getting married 를 한 글자씩 타자.'],
    ['7', 'Bands', '버밀리언 · 흰 띠 세 줄이 엇갈려 흐르다 양옆으로 빠짐.'],
    ['8', 'Iris', '가운데 버밀리언 점이 원으로 퍼지며 뒤의 첫 화면이 열림.'],
    ['9', 'Meet & Zoom', 'JUN 과 YUNJI 가 양쪽에서 만나고 & 가 떨어진 뒤, 화면 속으로 확 줌.'],
    ['10', 'Envelope', '버밀리언 봉투의 스탬프가 떨어지고 덮개가 열린 뒤 화면이 위로 올라감.'],
    ['11', 'Film Leader', '흑백 필름 카운트다운 3 · 2 · 1 → A film by JUN & YUNJI.'],
    ['12', 'Word Flash', 'WE / ARE / GETTING / MARRIED 가 화면을 꽉 채우며 빠르게 바뀜.']
  ]},
  '푸터': { key: 'ft', anchor: '', note: '마지막 칸(사진 · 문구 · 링크 복사). 화면은 페이지 맨 아래에서 시작합니다.', L: [
    ['1', 'Billboard', '지금: 사진 두 장 사이 JUN / YUNJI + One day. One promise. Forever. 큰 글씨.'],
    ['2', 'Thank You', '작은 버밀리언 THANK YOU 스티커 + 함께해 주셔서 고맙습니다.'],
    ['3', 'One Photo', '사진 한 장을 꽉 채우고 그 위에 마무리 문구.'],
    ['4', 'Polaroids', '기울어진 폴라로이드 두 장 + 명조 문구.'],
    ['5', 'See You There', '버밀리언 바탕 SEE YOU THERE + 날짜 · 시간.'],
    ['6', 'Credits', '영화 크레딧처럼 Groom · Bride · Date · Venue → The end (스크롤하면 올라옴).'],
    ['7', 'Stamp', '손그림 스탬프 + 감사합니다 + with love.'],
    ['8', 'Ticker', '버밀리언 띠에 THANK YOU ✺ SEE YOU ON 2027.10.16 이 흐름.'],
    ['9', 'Ticket Stub', '절취선 있는 입장권 꼬리표 (ADMIT TWO · 날짜 · 시간 · 장소).'],
    ['10', 'Photo Booth', '흰 테두리 포토부스 스트립에 사진 두 장 + 이름.']
  ]},
  '스티커애니': { key: 'sa', anchor: 'location', note: 'Location · Contact 제목 스티커가 화면에 들어올 때의 움직임. 각 화면을 살짝 위로 올렸다 내리면 Contact 스티커도 볼 수 있습니다.', L: [
    ['1', 'Slap', '크게 날아와 탁 붙으며 튕김.'],
    ['2', 'Smooth On', '손으로 문질러 붙이듯 왼쪽부터 드러나며 들뜬 끝이 눌림.'],
    ['3', 'Hanging Tag', '왼쪽 위를 축으로 매달린 태그처럼 흔들리다 멈춤.'],
    ['4', 'Drop & Press', '위에서 떨어져 꾹 눌리며 그림자가 줄어듦.'],
    ['5', 'Slide In', '옆에서 미끄러져 들어와 기울어진 채 걸림.'],
    ['6', 'Scroll Turn', '스크롤하는 만큼 천천히 돌아가고 밀림.'],
    ['7', 'Breeze', '톡 붙은 뒤 바람에 살랑이듯 계속 흔들림.'],
    ['8', 'Flip Down', '위쪽을 축으로 넘어오며 붙음.'],
    ['9', 'Jelly', '말랑하게 눌렸다 늘어나며 자리 잡음.'],
    ['10', 'Glint', '붙은 뒤 광택이 반짝 지나감 (몇 초마다).']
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
    <a href="${src(n)}" target="_blank">새 창으로 열기 →</a> &nbsp; <button type="button" onclick="this.parentNode.querySelector('iframe').contentWindow.location.reload()">다시 보기</button>
  </article>`).join('')}
</main></body></html>`);
  });
};
