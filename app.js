import {
  EDU_EVENTS,
  ScreenManager,
  QuestionPool,
  ChoiceQuestion,
  ScoreManager,
  ComboManager,
  Challenge60,
  CountdownTimer,
  RankCalculator,
  NewRecordJudge,
  StorageManager,
  ProgressManager,
  AchievementManager,
  BadgeManager,
  RetryWrong
} from 'https://tt-sensei.github.io/edu-components/index.js';

import { QUESTIONS, MODES } from './questions.js';

const $ = (selector) => document.querySelector(selector);
const NAVI_IDS = ['riku', 'sora', 'kai', 'saku', 'tsuki', 'nami'];
const NAVI_ROOT = 'https://tt-sensei.github.io/navi-character-/assets/web/characters';
const BADGE_ROOT = 'https://tt-sensei.github.io/edu-assets/assets/web/badges';

const BADGES = [
  { id: 'first-step', name: 'はじめの一歩', image: BADGE_ROOT + '/common/first-step/badge.webp' },
  { id: 'combo', name: 'コンボ名人', image: BADGE_ROOT + '/common/combo/badge.webp' },
  { id: 'speed', name: 'スピード', image: BADGE_ROOT + '/common/speed/badge.webp' },
  { id: 'perfect', name: 'パーフェクト', image: BADGE_ROOT + '/common/perfect/badge.webp' },
  { id: 'government', name: '政治のしくみ', image: BADGE_ROOT + '/social/government/badge.webp' },
  { id: 'mission-complete', name: '全ミッション', image: BADGE_ROOT + '/common/mission-complete/badge.webp' }
];

const ACHIEVEMENT_BADGES = {
  'first-run': 'first-step',
  'combo-five': 'combo',
  'speed-run': 'speed',
  'perfect-run': 'perfect',
  'government-pro': 'government',
  'all-modes': 'mission-complete'
};

const ACHIEVEMENT_NAMES = {
  'first-run': 'はじめての挑戦',
  'combo-five': '5コンボ達成',
  'speed-run': '20問正解',
  'perfect-run': 'ノーミス達成',
  'government-pro': '国のしくみを攻略',
  'all-modes': '全ミッションに挑戦'
};

const storage = new StorageManager('seiji-mission', { eventTarget: document });
const screenManager = new ScreenManager({ eventTarget: document });

['home', 'game', 'result', 'review'].forEach((id) => {
  screenManager.register('screen-' + id, $('#screen-' + id));
});

const achievementManager = new AchievementManager({
  storage,
  storageKey: 'achievements',
  eventTarget: document,
  achievements: Object.keys(ACHIEVEMENT_NAMES).map((id) => ({ id, name: ACHIEVEMENT_NAMES[id] }))
});

const badgeManager = new BadgeManager({
  storage,
  storageKey: 'badges',
  eventTarget: document,
  badges: BADGES
});

const progressManager = new ProgressManager({
  storage,
  storageKey: 'mission-progress',
  eventTarget: document,
  ids: ['national', 'local', 'mix'],
  total: 3
});

const retryWrong = new RetryWrong({ eventTarget: document });
const storedWrong = storage.load('pending-wrong', []);
if (Array.isArray(storedWrong)) storedWrong.forEach((question) => retryWrong.record(question));

document.addEventListener(EDU_EVENTS.WRONG, () => {
  storage.save('pending-wrong', retryWrong.getItems());
});

const rankCalculator = new RankCalculator({ eventTarget: document });
const recordJudge = new NewRecordJudge({ eventTarget: document });

let currentMode = 'national';
let currentPool = null;
let currentSession = null;
let currentScore = null;
let currentCombo = null;
let currentChoice = null;
let currentQuestion = null;
let gameActive = false;
let autoAdvanceTimer = null;
let gameHandlers = null;
let toastTimer = null;

let reviewPool = null;
let reviewItems = [];
let reviewPassed = new Set();
let reviewChoice = null;
let reviewQuestion = null;
let reviewHandlers = null;
let reviewAdvanceTimer = null;

function pickNaviUrl(pose) {
  const id = NAVI_IDS[Math.floor(Math.random() * NAVI_IDS.length)];
  return NAVI_ROOT + '/' + id + '/fullbody/' + pose + '.webp';
}

function setNaviImage(image, pose) {
  if (!image) return;
  image.hidden = false;
  image.src = pickNaviUrl(pose);
  image.onerror = () => { image.hidden = true; };
}

function showToast(message, imageUrl) {
  const toast = $('#app-toast');
  toast.replaceChildren();
  if (imageUrl) {
    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = '';
    image.onerror = () => image.remove();
    toast.append(image);
  }
  const text = document.createElement('span');
  text.textContent = message;
  toast.append(text);
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function getRecords() {
  return storage.load('records', {});
}

function renderBadges() {
  const grid = $('#badge-grid');
  grid.replaceChildren();
  BADGES.forEach((badge) => {
    const earned = badgeManager.has(badge.id);
    const item = document.createElement('div');
    item.className = 'badge-item' + (earned ? '' : ' is-locked');
    const image = document.createElement('img');
    image.src = badge.image;
    image.alt = '';
    image.loading = 'lazy';
    image.onerror = () => { image.hidden = true; };
    const name = document.createElement('span');
    name.textContent = earned ? badge.name : '???';
    item.append(image, name);
    item.title = earned ? badge.name : 'まだ獲得していません';
    grid.append(item);
  });
  $('#badge-count').textContent = badgeManager.getAwardedCount() + ' / ' + BADGES.length;
}

function renderHome() {
  const records = getRecords();
  const totals = storage.load('totals', { plays: 0, correct: 0 });
  const bestScores = Object.values(records).map((record) => Number(record?.bestScore || 0));
  const best = bestScores.length ? Math.max(0, ...bestScores) : 0;

  $('#home-plays').textContent = String(totals.plays || 0);
  $('#home-best').textContent = best ? best.toLocaleString('ja-JP') : '---';
  $('#home-progress').textContent = progressManager.getCompletedCount() + ' / 3';

  document.querySelectorAll('[data-best]').forEach((element) => {
    const record = records[element.dataset.best];
    element.textContent = record && Number(record.bestScore) > 0
      ? 'BEST ' + Number(record.bestScore).toLocaleString('ja-JP') + ' PT'
      : 'BEST ---';
  });

  renderBadges();
}

function buildAnswerButtons(container, choices, handler, mode) {
  container.replaceChildren();
  container.classList.toggle('is-three', choices.length === 3);
  container.classList.toggle('edu-answer-grid-2', choices.length === 4);
  container.classList.toggle('edu-answer-grid-4', choices.length === 4);

  choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option edu-choice';
    button.dataset.choice = choice;
    button.dataset.key = String(index + 1);
    button.setAttribute('aria-label', (index + 1) + '番 ' + choice);

    const key = document.createElement('span');
    key.className = 'answer-key';
    key.textContent = String(index + 1).padStart(2, '0');

    const label = document.createElement('span');
    label.className = 'answer-label';
    label.textContent = choice;

    const arrow = document.createElement('span');
    arrow.className = 'answer-arrow';
    arrow.textContent = '→';

    button.append(key, label, arrow);
    button.addEventListener('click', () => handler(choice));
    container.append(button);
  });
}

function clearAutoAdvance() {
  window.clearTimeout(autoAdvanceTimer);
  autoAdvanceTimer = null;
}

function attachGameHandlers() {
  detachGameHandlers();
  gameHandlers = {
    correct: (event) => handleGameCorrect(event),
    wrong: (event) => handleGameWrong(event),
    complete: (event) => {
      if (event.detail?.type === 'timeattack') finishRound(event.detail.result);
    },
    combo: () => updateGameHud(),
    warning: () => $('#timer-box').classList.add('edu-timer-warning')
  };
  document.addEventListener(EDU_EVENTS.CORRECT, gameHandlers.correct);
  document.addEventListener(EDU_EVENTS.WRONG, gameHandlers.wrong);
  document.addEventListener(EDU_EVENTS.COMPLETE, gameHandlers.complete);
  document.addEventListener(EDU_EVENTS.COMBO, gameHandlers.combo);
  document.addEventListener(EDU_EVENTS.TIMER_WARNING, gameHandlers.warning);
}

function detachGameHandlers() {
  if (!gameHandlers) return;
  document.removeEventListener(EDU_EVENTS.CORRECT, gameHandlers.correct);
  document.removeEventListener(EDU_EVENTS.WRONG, gameHandlers.wrong);
  document.removeEventListener(EDU_EVENTS.COMPLETE, gameHandlers.complete);
  document.removeEventListener(EDU_EVENTS.COMBO, gameHandlers.combo);
  document.removeEventListener(EDU_EVENTS.TIMER_WARNING, gameHandlers.warning);
  gameHandlers = null;
}

function setFeedback(type, title, message, pose) {
  const panel = $('#game-feedback');
  panel.hidden = false;
  panel.classList.toggle('is-wrong', type === 'wrong');
  $('#feedback-title').textContent = title;
  $('#feedback-text').textContent = message;
  setNaviImage($('#feedback-navi'), pose);
}

function animateQuestion(className) {
  const panel = $('#question-panel');
  panel.classList.remove('effect-correct-pop', 'effect-wrong-shake');
  void panel.offsetWidth;
  panel.classList.add(className);
}

function updateTimer(seconds) {
  const value = Math.max(0, Number(seconds) || 0);
  $('#timer-value').textContent = String(value).padStart(2, '0');
  $('#timer-fill').style.width = Math.max(0, Math.min(100, (value / 60) * 100)) + '%';
  $('#timer-box').classList.toggle('edu-timer-warning', value <= 15 && value > 5);
  $('#timer-box').classList.toggle('edu-timer-danger', value <= 5);
  $('#timer-fill').classList.toggle('is-warning', value <= 15 && value > 5);
  $('#timer-fill').classList.toggle('is-danger', value <= 5);
}

function updateGameHud() {
  if (!currentSession) return;
  const result = currentSession.getResult();
  const score = result.score || { score: 0, correct: 0, total: 0, accuracy: 0 };
  const combo = result.combo || { current: 0, max: 0 };

  $('#score-value').textContent = Number(score.score || 0).toLocaleString('ja-JP');
  $('#correct-count').textContent = String(result.correct || 0);
  $('#answered-count').textContent = String(result.questionsAnswered || 0);
  $('#accuracy-value').textContent = (score.total ? score.accuracy : 0) + '%';
  $('#combo-value').textContent = String(combo.current || 0);
  $('#combo-meter-fill').style.width = Math.min(100, (combo.current / 10) * 100) + '%';

  const messages = [
    [10, '10連続！そのまま突き進め。'],
    [5, 'いい流れ！コンボボーナス発生中。'],
    [3, 'コンボ成立！正解を重ねよう。'],
    [1, '連続正解を伸ばそう。'],
    [0, 'まずは1問、正解しよう。']
  ];
  const line = messages.find((item) => combo.current >= item[0]);
  $('#combo-message').textContent = line ? line[1] : messages[messages.length - 1][1];

  const comboCard = $('.combo-card');
  comboCard.classList.toggle('effect-combo-fire', combo.current >= 5);
  const comboValue = $('#combo-value');
  comboValue.classList.remove('effect-combo-number');
  void comboValue.offsetWidth;
  comboValue.classList.add('effect-combo-number');
}

function renderGameQuestion(question) {
  if (!question || !gameActive) return;
  currentQuestion = question;
  currentChoice = new ChoiceQuestion(question, { eventTarget: document, shuffle: true });

  $('#question-track').textContent = question.track === 'national' ? '国のしくみ' : '地方のしごと';
  $('#question-counter').textContent = 'QUESTION ' + String((currentSession?.getResult().questionsAnswered || 0) + 1).padStart(2, '0');
  $('#question-text').textContent = question.prompt;
  $('#game-feedback').hidden = true;
  $('#hint-panel').hidden = true;
  $('#next-question').hidden = true;

  buildAnswerButtons($('#answer-grid'), currentChoice.getChoices(), chooseGameAnswer);
  updateGameHud();
}

function chooseGameAnswer(choice) {
  if (!gameActive || !currentChoice || currentChoice.answered) return;
  currentChoice.choose(choice);
}

function handleGameCorrect() {
  if (!gameActive || !currentQuestion) return;
  const combo = currentCombo.getCurrent();
  const bonus = combo >= 3 ? Math.min(100, (combo - 2) * 10) : 0;
  if (bonus > 0) currentScore.add(bonus);

  document.querySelectorAll('#answer-grid .answer-option').forEach((button) => {
    button.disabled = true;
    if (button.dataset.choice === currentQuestion.answer) button.classList.add('is-correct');
  });

  const text = bonus > 0 ? '+100 PT ＋ コンボボーナス ' + bonus + ' PT' : '+100 PT';
  setFeedback('correct', '正解！', text, 'correct');
  animateQuestion('effect-correct-pop');
  updateGameHud();
  $('#next-question').hidden = true;
  clearAutoAdvance();
  autoAdvanceTimer = window.setTimeout(nextGameQuestion, 330);
}

function handleGameWrong(event) {
  if (!gameActive || !currentQuestion) return;
  const selected = event.detail?.answer;
  document.querySelectorAll('#answer-grid .answer-option').forEach((button) => {
    button.disabled = true;
    if (button.dataset.choice === currentQuestion.answer) button.classList.add('is-correct');
    if (button.dataset.choice === selected) button.classList.add('is-wrong');
  });

  setFeedback('wrong', 'おしい！', '正解は「' + currentQuestion.answer + '」。' + currentQuestion.explanation, 'retry');
  animateQuestion('effect-wrong-shake');
  $('#next-question').hidden = false;
  updateGameHud();
  clearAutoAdvance();
  autoAdvanceTimer = window.setTimeout(nextGameQuestion, 1700);
}

function nextGameQuestion() {
  clearAutoAdvance();
  if (!gameActive || !currentPool || !currentSession) return;
  if (currentPool.remaining === 0) currentPool.reset();
  const next = currentSession.nextQuestion();
  if (!next) {
    currentSession.finish();
    return;
  }
  renderGameQuestion(next);
}

function startGame(mode) {
  clearAutoAdvance();
  if (currentSession) currentSession.destroy();
  detachGameHandlers();

  currentMode = MODES[mode] ? mode : 'national';
  const modeInfo = MODES[currentMode];
  const selectedQuestions = QUESTIONS.filter((question) => currentMode === 'mix' || question.track === currentMode);
  currentPool = new QuestionPool(selectedQuestions, { mode: 'random' });
  currentPool.reset();

  currentScore = new ScoreManager({ eventTarget: document });
  currentCombo = new ComboManager({ eventTarget: document, milestones: [5, 10, 15, 20] });
  const timer = new CountdownTimer(60, {
    eventTarget: document,
    warningAt: [15, 5],
    onTick: updateTimer
  });

  currentSession = new Challenge60({
    duration: 60,
    eventTarget: document,
    questionPool: currentPool,
    scoreManager: currentScore,
    comboManager: currentCombo,
    timer,
    points: 100,
    warningAt: [15, 5]
  });

  $('#game-mode-tag').textContent = modeInfo.tag;
  $('#game-title').textContent = modeInfo.title;
  $('#timer-box').classList.remove('edu-timer-warning', 'edu-timer-danger');
  $('#timer-fill').classList.remove('is-warning', 'is-danger');
  $('#timer-fill').style.width = '100%';
  $('#combo-value').textContent = '0';
  $('#score-value').textContent = '0';
  $('#correct-count').textContent = '0';
  $('#answered-count').textContent = '0';
  $('#accuracy-value').textContent = '—%';

  gameActive = true;
  attachGameHandlers();
  screenManager.show('screen-game');
  currentSession.start();
  renderGameQuestion(currentSession.currentQuestion);
  updateTimer(60);
}

function saveAchievement(id, sessionAchievements) {
  if (!achievementManager.achieve(id)) return;
  const badgeId = ACHIEVEMENT_BADGES[id];
  if (badgeId) badgeManager.award(badgeId);
  sessionAchievements.push(ACHIEVEMENT_NAMES[id] || id);
}

function finishRound(result) {
  if (!gameActive) return;
  gameActive = false;
  clearAutoAdvance();
  detachGameHandlers();

  if (currentSession) {
    currentSession.destroy();
    currentSession = null;
  }

  const round = result || {
    duration: 60,
    timeRemaining: 0,
    questionsAnswered: 0,
    correct: 0,
    score: { score: 0, wrong: 0, accuracy: 0 },
    combo: { current: 0, max: 0 }
  };

  const score = round.score || { score: 0, wrong: 0, accuracy: 0 };
  const accuracy = Number(score.accuracy || 0);
  const maxCombo = Number(round.combo?.max || 0);
  const bestBefore = Number(getRecords()[currentMode]?.bestScore || 0);
  const recordResult = recordJudge.judge(Number(score.score || 0), bestBefore || null);
  const rank = rankCalculator.calculate({
    correct: Number(round.correct || 0),
    questionsAnswered: Number(round.questionsAnswered || 0),
    accuracy
  });

  const records = getRecords();
  const previous = records[currentMode] || { bestScore: 0, runs: 0, bestAccuracy: 0 };
  records[currentMode] = {
    bestScore: recordResult.isNewRecord ? Number(score.score || 0) : Number(previous.bestScore || 0),
    bestAccuracy: Math.max(Number(previous.bestAccuracy || 0), accuracy),
    runs: Number(previous.runs || 0) + 1,
    lastScore: Number(score.score || 0)
  };
  storage.save('records', records);

  const totals = storage.load('totals', { plays: 0, correct: 0 });
  totals.plays = Number(totals.plays || 0) + 1;
  totals.correct = Number(totals.correct || 0) + Number(round.correct || 0);
  totals.bestCombo = Math.max(Number(totals.bestCombo || 0), maxCombo);
  storage.save('totals', totals);

  progressManager.complete(currentMode);
  const sessionAchievements = [];
  saveAchievement('first-run', sessionAchievements);
  if (maxCombo >= 5) saveAchievement('combo-five', sessionAchievements);
  if (Number(round.correct || 0) >= 20) saveAchievement('speed-run', sessionAchievements);
  if (Number(round.questionsAnswered || 0) >= 8 && Number(score.wrong || 0) === 0) saveAchievement('perfect-run', sessionAchievements);
  if (currentMode === 'national' && Number(round.correct || 0) >= 12) saveAchievement('government-pro', sessionAchievements);
  if (progressManager.getPercent() === 100) saveAchievement('all-modes', sessionAchievements);

  $('#result-rank').textContent = rank.rank;
  $('#result-score').textContent = Number(score.score || 0).toLocaleString('ja-JP');
  $('#result-correct').textContent = String(round.correct || 0);
  $('#result-answered').textContent = String(round.questionsAnswered || 0);
  $('#result-accuracy').textContent = accuracy + '%';
  $('#result-combo').textContent = String(maxCombo);
  $('#result-subtitle').textContent = MODES[currentMode].title + (Number(round.timeRemaining || 0) > 0 ? '／途中終了時点の記録' : '／60秒間の挑戦結果');
  $('#result-record').textContent = recordResult.isNewRecord ? 'NEW RECORD！ このミッションの最高記録を更新！' : 'このミッションのベスト ' + Number(records[currentMode].bestScore || 0).toLocaleString('ja-JP') + ' PT';
  $('#result-achievements').textContent = sessionAchievements.length ? 'NEW BADGE：' + sessionAchievements.join(' ／ ') : '';
  $('#result-review-note').textContent = retryWrong.count() ? 'まちがえた問題は、ここから特訓できるよ。' : '今回のまちがいは0問。すばらしい！';
  $('#result-wrong-count').textContent = '(' + retryWrong.count() + ')';
  $('#result-review').hidden = retryWrong.count() === 0;

  screenManager.show('screen-result');
  renderHome();
}

function attachReviewHandlers() {
  detachReviewHandlers();
  reviewHandlers = {
    correct: () => handleReviewCorrect(),
    wrong: (event) => handleReviewWrong(event)
  };
  document.addEventListener(EDU_EVENTS.CORRECT, reviewHandlers.correct);
  document.addEventListener(EDU_EVENTS.WRONG, reviewHandlers.wrong);
}

function detachReviewHandlers() {
  if (!reviewHandlers) return;
  document.removeEventListener(EDU_EVENTS.CORRECT, reviewHandlers.correct);
  document.removeEventListener(EDU_EVENTS.WRONG, reviewHandlers.wrong);
  reviewHandlers = null;
}

function renderReviewQuestion(question) {
  if (!question) {
    finishReview();
    return;
  }
  reviewQuestion = question;
  reviewChoice = new ChoiceQuestion(question, { eventTarget: document, shuffle: true });
  $('#review-track').textContent = question.track === 'national' ? '国のしくみ' : '地方のしごと';
  $('#review-question').textContent = question.prompt;
  $('#review-progress').textContent = (reviewItems.length - reviewPool.remaining) + ' / ' + reviewItems.length;
  $('#review-feedback').hidden = true;

  buildAnswerButtons($('#review-answer-grid'), reviewChoice.getChoices(), chooseReviewAnswer);
}

function chooseReviewAnswer(choice) {
  if (!reviewChoice || reviewChoice.answered || !reviewQuestion) return;
  reviewChoice.choose(choice);
}

function scheduleReviewNext(delay) {
  window.clearTimeout(reviewAdvanceTimer);
  reviewAdvanceTimer = window.setTimeout(nextReviewQuestion, delay);
}

function handleReviewCorrect() {
  if (!reviewQuestion) return;
  reviewPassed.add(reviewQuestion.id);
  document.querySelectorAll('#review-answer-grid .answer-option').forEach((button) => {
    button.disabled = true;
    if (button.dataset.choice === reviewQuestion.answer) button.classList.add('is-correct');
  });
  $('#review-feedback').hidden = false;
  $('#review-feedback').classList.remove('is-wrong');
  $('#review-feedback-title').textContent = 'できた！';
  $('#review-feedback-text').textContent = '「' + reviewQuestion.answer + '」で正解。';
  setNaviImage($('#review-navi'), 'correct');
  $('#review-next').hidden = true;
  scheduleReviewNext(430);
}

function handleReviewWrong(event) {
  if (!reviewQuestion) return;
  const selected = event.detail?.answer;
  document.querySelectorAll('#review-answer-grid .answer-option').forEach((button) => {
    button.disabled = true;
    if (button.dataset.choice === reviewQuestion.answer) button.classList.add('is-correct');
    if (button.dataset.choice === selected) button.classList.add('is-wrong');
  });
  $('#review-feedback').hidden = false;
  $('#review-feedback').classList.add('is-wrong');
  $('#review-feedback-title').textContent = 'ここを確認！';
  $('#review-feedback-text').textContent = '正解は「' + reviewQuestion.answer + '」。' + reviewQuestion.explanation;
  setNaviImage($('#review-navi'), 'retry');
  $('#review-next').hidden = false;
  scheduleReviewNext(1800);
}

function nextReviewQuestion() {
  window.clearTimeout(reviewAdvanceTimer);
  if (!reviewPool) return;
  const next = reviewPool.next();
  renderReviewQuestion(next);
}

function persistReviewRemainder() {
  const outstanding = reviewItems.filter((question) => !reviewPassed.has(question.id));
  retryWrong.clear();
  outstanding.forEach((question) => retryWrong.record(question));
  storage.save('pending-wrong', outstanding);
  return outstanding;
}

function finishReview() {
  detachReviewHandlers();
  window.clearTimeout(reviewAdvanceTimer);
  const outstanding = persistReviewRemainder();
  $('#review-run').hidden = true;
  $('#review-complete').hidden = false;
  $('#review-complete-title').textContent = outstanding.length ? 'あと少し！' : '特訓クリア！';
  $('#review-complete-text').textContent = outstanding.length
    ? outstanding.length + '問が残っているよ。もう一度チャレンジしよう。'
    : 'まちがえた問題を全部正解できたよ！';
  $('#result-review').hidden = outstanding.length === 0;
  $('#result-wrong-count').textContent = '(' + outstanding.length + ')';
  $('#result-review-note').textContent = outstanding.length ? '残りの問題も特訓できるよ。' : 'まちがいを克服したよ！';
  if (!outstanding.length) showToast('まちがいを全部克服！', BADGES.find((badge) => badge.id === 'mission-complete')?.image);
}

function startReview() {
  reviewItems = retryWrong.getItems();
  if (!reviewItems.length) return;
  reviewPassed = new Set();
  reviewPool = retryWrong.createPool({ mode: 'sequential' });
  $('#review-run').hidden = false;
  $('#review-complete').hidden = true;
  attachReviewHandlers();
  screenManager.show('screen-review');
  renderReviewQuestion(reviewPool.next());
}

function exitReview() {
  window.clearTimeout(reviewAdvanceTimer);
  detachReviewHandlers();
  if (reviewItems.length) persistReviewRemainder();
  $('#review-review-note');
  $('#review-run').hidden = true;
  $('#review-complete').hidden = false;
  screenManager.show('screen-result');
  $('#result-review').hidden = retryWrong.count() === 0;
  $('#result-wrong-count').textContent = '(' + retryWrong.count() + ')';
  $('#result-review-note').textContent = retryWrong.count() ? '残りの問題は、また特訓できるよ。' : 'まちがいを克服したよ！';
}

$('#answer-grid').addEventListener('click', (event) => {
  const button = event.target.closest('[data-choice]');
  if (button) chooseGameAnswer(button.dataset.choice);
});

$('#review-answer-grid').addEventListener('click', (event) => {
  const button = event.target.closest('[data-choice]');
  if (button) chooseReviewAnswer(button.dataset.choice);
});

$('#hint-button').addEventListener('click', () => {
  if (!gameActive || !currentQuestion) return;
  $('#hint-panel').hidden = false;
  $('#hint-text').textContent = currentQuestion.hint;
  setNaviImage($('#hint-navi'), 'hint');
});

$('#next-question').addEventListener('click', nextGameQuestion);
$('#review-next').addEventListener('click', nextReviewQuestion);
$('#game-exit').addEventListener('click', () => {
  if (currentSession && gameActive) currentSession.finish();
});
$('#review-exit').addEventListener('click', exitReview);
$('#review-return').addEventListener('click', () => screenManager.show('screen-result'));
$('#result-review').addEventListener('click', startReview);
$('#result-again').addEventListener('click', () => startGame(currentMode));
$('#result-home').addEventListener('click', () => {
  screenManager.show('screen-home');
  renderHome();
});

document.querySelectorAll('[data-mode]').forEach((button) => {
  button.addEventListener('click', () => startGame(button.dataset.mode));
});

document.addEventListener('keydown', (event) => {
  if (!['1', '2', '3', '4'].includes(event.key)) return;
  const screen = screenManager.getCurrent();
  const container = screen === 'screen-game' ? $('#answer-grid') : screen === 'screen-review' ? $('#review-answer-grid') : null;
  if (!container) return;
  const button = container.querySelector('[data-key="' + event.key + '"]');
  if (button && !button.disabled) {
    event.preventDefault();
    button.click();
  }
});

document.addEventListener(EDU_EVENTS.BADGE, (event) => {
  const badge = event.detail?.badge;
  if (badge?.name) showToast(badge.name + ' を獲得！', badge.image);
  renderBadges();
});

document.addEventListener(EDU_EVENTS.SCREEN_CHANGE, (event) => {
  if (event.detail?.to === 'screen-home') renderHome();
});

window.addEventListener('beforeunload', () => {
  if (currentSession) currentSession.destroy();
  retryWrong.destroy();
  detachGameHandlers();
  detachReviewHandlers();
});

renderHome();
screenManager.show('screen-home');
