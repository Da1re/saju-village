{
const $ = (id) => document.getElementById(id);
const STEMS = '갑을병정무기경신임계';
const BRANCHES = '자축인묘진사오미신유술해';
const PAIRS = ['EI', 'SN', 'TF', 'JP'];
const DATE_IDS = ['y', 'm', 'd'];
const SECTIONS = { ride: 'ride', form: 'start', arrive: 'arrive', card: 'home', map: 'map' };
const LAST = QUESTIONS.length + 3;
const EMPTY = { view: 'ride', mode: 'ride', step: 0, y: '', m: '', d: '', letters: ['', '', '', ''], pose: 0, spot: '', who: 0 };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let state = { ...EMPTY };
let typing = 0;

// ---------- 계산 ----------
// new Date('YYYY-MM-DD')는 시간대 때문에 하루 밀릴 수 있어 숫자로만 계산한다
const birth = () => ({ y: Number(state.y), m: Number(state.m), d: Number(state.d) });
const dayNumber = ({ y, m, d }) => Date.UTC(y, m - 1, d) / 86400000 + 2440588;
const stemIndex = () => (dayNumber(birth()) + 9) % 10;
const dayName = () => STEMS[stemIndex()] + BRANCHES[(dayNumber(birth()) + 1) % 12];
const myCat = () => CATS[stemIndex()];
const myType = () => state.letters.join('');
const src = (cat, pose) => `img/${cat.id}/${cat.poses[pose][0]}.webp`;
const villageName = (type) => VILLAGES[type] ?? '사주 마을';

function firstPose(cat, type) {
  if (!type) return 0;
  return cat.mood[type[0] + type[2]];
}

function checkYear() {
  const { y } = birth();
  if (y < 1900) return '태어난 해를 네 자리로 써 주세요. 1900년부터 돼요.';
  if (y > new Date().getFullYear()) return '아직 안 온 해예요. 다시 확인해 주세요.';
  return '';
}

function checkDay() {
  const { y, m, d } = birth();
  if (!m || !d) return '태어난 월과 일을 써 주세요.';
  const t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return '달력에 없는 날짜예요. 월과 일을 확인해 주세요.';
  if (new Date(y, m - 1, d) > new Date()) return '아직 안 온 날이에요. 다시 확인해 주세요.';
  return '';
}

function checkType() {
  const count = myType().length;
  if (count > 0 && count < 4) return '성격유형은 네 글자를 다 고르거나 비워 주세요.';
  return '';
}

function warn(id, message) {
  $(id).textContent = message;
  $(id).hidden = !message;
  return Boolean(message);
}

// ---------- 택시 ----------
// 띠는 음력 설과 입춘 사이에 해가 바뀌어서, 그 무렵 생일은 띠를 말하지 않는다
function zodiacLine() {
  const { y, m, d } = birth();
  if (m === 1 || (m === 2 && d <= 20)) return '한겨울에 태어났구나. 귤 좋아하겠네.';
  return ZODIAC[(y - 4) % 12];
}

function reaction(question) {
  const picked = QUESTIONS[question].choices.find(([, c]) => c === state.letters[question]);
  return picked ? picked[2] : '';
}

const input = (id, max, hint) => `<input id="r${id}" data-k="${id}" value="${state[id]}" inputmode="numeric" maxlength="${max}" placeholder="${hint}" autocomplete="off">`;
const choice = ([label, c = '']) => `<button type="button" class="pick" data-c="${c}">${label}</button>`;
const send = '<button class="go">대답하기</button>';

function scene() {
  const { step } = state;
  if (step === 0) return { say: '어서 타. 새 마을로 이사 가는 거지? 덜컹.', reply: choice(['네, 맞아요!']) + choice(['어… 그럴걸요?']) };
  if (step === 1) return { say: '반가워. 가는 동안 몇 개만 물어볼게.\n몇 년생이야?', reply: `<label class="ask">${input('y', 4, '1998')}년생이요</label>${send}`, check: checkYear };
  if (step === 2) return { say: '생일은 언제야?\n양력으로 말해 줘.', reply: `<div class="ask"><label>${input('m', 2, '3')}월</label><label>${input('d', 2, '14')}일이요</label></div>${send}`, check: checkDay };
  if (step === LAST) return { say: `${reaction(3)}\n자, 다 왔다. 저기 누가 마중 나왔는데?`, reply: '<button class="go">내리기</button>' };
  const q = step - 3;
  const lead = q === 0 ? zodiacLine() : reaction(q - 1);
  return { say: `${lead}\n${QUESTIONS[q].ask}`, reply: QUESTIONS[q].choices.map(choice).join('') };
}

function hush() {
  clearInterval(typing);
  $('talk').classList.remove('open');
}

function speak(text) {
  hush();
  $('say').setAttribute('aria-label', text);
  $('say').textContent = calm ? text : '';
  if (calm) return;
  let n = 0;
  typing = setInterval(() => {
    n += 1;
    $('say').textContent = text.slice(0, n);
    $('talk').classList.toggle('open', n % 8 < 4);
    if (n >= text.length) hush();
  }, 36);
}

function showRide() {
  const now = scene();
  warn('oops', '');
  speak(now.say);
  $('reply').innerHTML = now.reply;
  // 처음 열 때 초점을 주면 첫 대답이 이미 골라진 것처럼 보인다
  if (state.step > 0) $('reply').querySelector('input, button').focus({ preventScroll: true });
}

function answer(letter) {
  const step = state.step + 1;
  if (!letter) return go({ step });
  return go({ step, letters: state.letters.with(state.step - 3, letter) });
}

// ---------- 신청서 ----------
function drawType() {
  $('type').innerHTML = PAIRS.map((pair, i) => {
    const letters = [...pair].map((c) => `<button type="button" data-i="${i}" data-c="${c}" aria-pressed="${state.letters[i] === c}">${c}</button>`);
    return `<div class="pair">${letters.join('')}</div>`;
  }).join('');
}

function showForm() {
  DATE_IDS.forEach((id) => { $(id).value = state[id]; });
  drawType();
}

// ---------- 도착 ----------
function showArrive() {
  const cat = myCat();
  const type = myType();
  const [x, y] = SPOTS[type] ?? [0.5, 0.5];
  $('zoom').style.setProperty('--x', x);
  $('zoom').style.setProperty('--y', y);
  $('village').textContent = villageName(type).replaceAll(' ', '\u00a0');
  $('friend').src = src(cat, state.pose);
  $('friend').alt = cat.name;
  $('met').textContent = `${TYPES[type] ?? ''} ${cat.name}가 마중 나왔어요`.trim();
}

function getOff() {
  hush();
  myCat().poses.forEach((_, i) => { new Image().src = src(myCat(), i); });
  go({ view: 'arrive', pose: firstPose(myCat(), myType()) });
}

// ---------- 주민증 ----------
function showMate() {
  const type = mateType(myType());
  const index = mateCat(stemIndex());
  const cat = CATS[index];
  $('mateImg').src = src(cat, firstPose(cat, type));
  $('mateImg').alt = cat.name;
  $('mateImg').style.background = cat.photo;
  $('mateAdj').textContent = TYPES[type] ?? '';
  $('mateName').textContent = cat.name;
  $('mateHome').textContent = type ? `${VILLAGES[type]}, ${type}` : cat.stem;
  $('bond').textContent = `${CAT_BONDS[index % 5]} ${TYPE_BONDS[type.slice(1, 3)] ?? ''}`.trim();
}

function showCard() {
  const cat = myCat();
  const { y, m, d } = birth();
  const type = myType();
  $('where').textContent = `${villageName(type)} 주민증`;
  $('no').textContent = cat.stem;
  $('pic').src = src(cat, state.pose);
  $('pic').alt = cat.name;
  $('adj').textContent = TYPES[type] ?? '';
  $('name').textContent = cat.name;
  $('line').textContent = cat.poses[state.pose][1];
  $('born').textContent = `${y}년 ${m}월 ${d}일, ${dayName()}일`;
  $('about').textContent = cat.about;
  $('habitRow').hidden = !type;
  $('kind').textContent = type;
  $('habits').innerHTML = [...type].map((c) => `<li>${HABITS[c]}</li>`).join('');
  showMate();
}

function nextPose() {
  state.pose = (state.pose + 1) % myCat().poses.length;
  showCard();
  $('pic').className = '';
  void $('pic').offsetWidth;
  $('pic').className = 'swap';
}

// ---------- 지도 ----------
const standing = (index, label) => `<img src="img/lineup/${CATS[index].id}.webp" width="400" height="480" alt=""><i>${label}</i>`;

// 내 고양이와 단짝이 자기 마을에 서 있게 한다
function lodger(type) {
  if (type === myType()) return ['mine', standing(stemIndex(), '나')];
  if (type === mateType(myType())) return ['mate', standing(mateCat(stemIndex()), '단짝')];
  return ['', ''];
}

function homeCat(type) {
  if (type === myType()) return stemIndex();
  if (type === mateType(myType())) return mateCat(stemIndex());
  return 0;
}

function drawSpots() {
  $('spots').innerHTML = Object.entries(SPOTS).map(([type, [x, y]]) => {
    const [kind, cat] = lodger(type);
    return `<button class="spot ${kind}" data-t="${type}" aria-pressed="${type === state.spot}" style="left:${x * 100}%;top:${y * 100}%">${cat}<b>${VILLAGES[type]}</b></button>`;
  }).join('');
}

function drawTown() {
  const { spot, who } = state;
  const cat = CATS[who];
  $('town').textContent = VILLAGES[spot];
  $('townType').textContent = spot;
  $('townSay').textContent = `${TYPES[spot]} 고양이들이 살아요`;
  $('folk').innerHTML = CATS.map((c, i) => `<button data-n="${i}" aria-pressed="${i === who}" aria-label="${c.name}" style="background:${c.photo}"><img src="${src(c, firstPose(c, spot))}" width="640" height="640" alt=""></button>`).join('');
  $('folkSay').innerHTML = `<b>${cat.name}</b> ${cat.poses[firstPose(cat, spot)][1]}`;
}

function centerOn(type) {
  const spot = $('spots').querySelector(`[data-t=${type}]`);
  const view = $('pan');
  view.scrollTo({ left: spot.offsetLeft - view.clientWidth / 2, top: spot.offsetTop - view.clientHeight / 2 });
}

function showWho() {
  const b = $('folk').children[state.who];
  $('folk').scrollLeft = b.offsetLeft - ($('folk').clientWidth - b.offsetWidth) / 2;
}

function showMap() {
  drawSpots();
  drawTown();
  showWho();
  centerOn(state.spot);
}

// ---------- 화면 바꾸기 ----------
function paint() {
  const root = document.documentElement.style;
  const found = state.view === 'card';
  root.setProperty('--check', found ? myCat().check : '#f6b0b6');
  root.setProperty('--photo', found ? myCat().photo : '#fff');
  document.body.dataset.view = state.view;
  Object.entries(SECTIONS).forEach(([view, id]) => { $(id).hidden = view !== state.view; });
  $('bar').hidden = !['ride', 'form'].includes(state.view);
  $('prev').hidden = state.view !== 'ride' || state.step === 0;
  $('toggle').textContent = state.view === 'ride' ? '바로 쓰기' : '택시 타고 가기';
}

const VIEWS = { ride: showRide, form: showForm, arrive: showArrive, card: showCard, map: showMap };
function go(change) {
  state = { ...state, ...change };
  paint();
  VIEWS[state.view]();
  scrollTo(0, 0);
}

// ---------- 누르고 쓰기 ----------
const numbersOnly = (el) => { el.value = el.value.replace(/\D/g, ''); };

$('reply').addEventListener('input', (e) => {
  numbersOnly(e.target);
  state[e.target.dataset.k] = e.target.value;
  warn('oops', '');
  if (e.target.id === 'rm' && e.target.value.length === 2) $('rd').focus();
});

$('reply').addEventListener('click', (e) => {
  const b = e.target.closest('.pick');
  if (b) answer(b.dataset.c);
});

$('reply').addEventListener('submit', (e) => {
  e.preventDefault();
  if (warn('oops', scene().check?.() ?? '')) return;
  if (state.step === LAST) return getOff();
  go({ step: state.step + 1 });
});

$('box').addEventListener('click', () => {
  hush();
  $('say').textContent = scene().say;
});

$('prev').addEventListener('click', () => go({ step: state.step - 1 }));

// 대화에서 이미 대답한 것은 신청서에도 채워져 있어야 한다
$('toggle').addEventListener('click', () => {
  hush();
  const view = state.view === 'ride' ? 'form' : 'ride';
  go({ view, mode: view });
});

$('type').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const { i, c } = b.dataset;
  state.letters = state.letters.with(Number(i), state.letters[i] === c ? '' : c);
  warn('err', '');
  drawType();
  $('type').querySelector(`[data-c=${c}]`).focus();
});

DATE_IDS.forEach((id, i) => $(id).addEventListener('input', (e) => {
  numbersOnly(e.target);
  state[id] = e.target.value;
  warn('err', '');
  const after = DATE_IDS[i + 1];
  if (after && e.target.value.length === e.target.maxLength) $(after).focus();
}));

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (warn('err', checkYear() || checkDay() || checkType())) return;
  getOff();
});

$('cat').addEventListener('click', nextPose);
$('pose').addEventListener('click', nextPose);
$('toCard').addEventListener('click', () => go({ view: 'card' }));
$('back').addEventListener('click', () => go({ view: 'card' }));
$('again').addEventListener('click', () => go({ ...EMPTY, view: state.mode, mode: state.mode }));
$('toMap').addEventListener('click', () => {
  const spot = myType() || 'INFP';
  go({ view: 'map', spot, who: homeCat(spot) });
});

$('spots').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const spot = b.dataset.t;
  state = { ...state, spot, who: homeCat(spot) };
  drawSpots();
  drawTown();
  showWho();
});

$('folk').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const left = $('folk').scrollLeft;
  state.who = Number(b.dataset.n);
  drawTown();
  $('folk').scrollLeft = left;
});

$('peek').innerHTML = [2, 0, 9].map((i) => `<img src="img/lineup/${CATS[i].id}.webp" width="400" height="480" alt="">`).join('');

const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
const start = (data) => go(data?.view ? data : {});
if (hot?.ready) hot.ready(start);
else start(hot?.data);
}
