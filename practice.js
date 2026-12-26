import { cards as bankCards, topics as bankTopics } from './interview-bank.js';
import { englishCards, sessions } from './angular-english.js';
import './offline.js';
import { clearSpeech, setSpeakableText, updatePlayer } from './pronunciation.js';

const $ = id => document.getElementById(id);
const number = new Intl.NumberFormat('en-US');
const english = new URLSearchParams(location.search).get('mode') === 'english';
const cards = english ? englishCards : bankCards;
const topics = english ? sessions : bankTopics;
const sessionIds = Object.keys(sessions);
const storageKey = english ? 'rahnegar.interview.english.v1' : 'rahnegar.interview.v1';
const locale = $('language');
const topic = $('topic');
const search = $('search');
const reviewOnly = $('review-only');
const solution = $('solution');
const reveal = $('reveal');
const notice = $('practice-notice');
const question = $('card-question');
let ratings = new Map();
let currentId;
let visible = [];
let explicitLanguage = false;

$(english ? 'english-link' : 'bank-link').setAttribute('aria-current', 'page');
if (english) {
  document.title = 'English Interview Sessions | Rahnegar';
  $('practice-title').textContent = 'English Interview Sessions';
  $('practice-intro').textContent = 'Practice for a Senior Angular interview. Answer aloud in English, or choose English + Persian for a translation.';
  $('topic-label').textContent = 'Session';
  topic.options[0].textContent = 'All sessions';
  locale.replaceChildren(new Option('English', 'en'), new Option('English + Persian', 'both'));
}
const sessionOptions = ['1 · Fundamentals', '2 · Components', '3 · RxJS and APIs', '4 · Testing and speed', '5 · Architecture', '6 · Routing', '7 · Production'];
for (const [index, [value, label]] of Object.entries(topics).entries()) {
  topic.add(new Option(english ? sessionOptions[index] : value === 'career' ? 'Intro & Behavioral' : label, value));
}
topic.value = english ? sessionIds[0] : 'career';

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
  ratings = new Map(cards.filter(({id}) => ['review', 'known'].includes(saved?.ratings?.[id]))
    .map(({id}) => [id, saved.ratings[id]]));
  explicitLanguage = saved?.explicitLanguage === true || (english && saved?.language === 'both');
  if (explicitLanguage && [...locale.options].some(option => option.value === saved?.language)) locale.value = saved.language;
  if (english && (saved?.session === '' || sessionIds.includes(saved?.session))) topic.value = saved.session;
  if (cards.some(card => card.id === saved?.currentId)) currentId = saved.currentId;
} catch {
  notice.textContent = 'Could not read your saved progress. You can still practice.';
}

function persist(nextRatings = ratings) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({language: locale.value, explicitLanguage, currentId, session: english ? topic.value : undefined, ratings: Object.fromEntries(nextRatings)}));
    return true;
  } catch {
    notice.textContent = 'Progress was not saved. Check your browser storage settings.';
    return false;
  }
}

function normalize(text) {
  return text.toLowerCase().replace(/ي|ى/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[\u200c\u200d]/g, ' ').replace(/[\u064b-\u065f]/g, '').trim();
}

function bilingual(node, persianText, englishText) {
  const languages = locale.value === 'both' ? ['en', 'fa'] : [locale.value];
  const tag = node === question ? 'span' : 'p';
  node.replaceChildren(...languages.map(lang => {
    const part = document.createElement(tag);
    part.lang = lang;
    part.dir = lang === 'en' ? 'ltr' : 'rtl';
    setSpeakableText(part, lang === 'en' ? englishText : persianText, lang);
    return part;
  }));
}

function showSolution(show) {
  if (!show) clearSpeech();
  solution.hidden = !show;
  reveal.setAttribute('aria-expanded', String(show));
  reveal.textContent = show ? 'Hide answer' : 'Show sample answer';
}

function render({ reset = true, focus = false } = {}) {
  clearSpeech();
  const previouslyShown = currentId;
  const tokens = normalize(search.value).split(/\s+/).filter(Boolean);
  $("advanced-active").hidden = !tokens.length && !reviewOnly.checked;
  visible = cards.filter(card => (!topic.value || card.topic === topic.value)
    && (!reviewOnly.checked || ratings.get(card.id) === 'review')
    && tokens.every(token => normalize(`${card.qFa} ${card.qEn} ${topics[card.topic]}`).includes(token)));
  const known = [...ratings.values()].filter(rating => rating === 'known').length;
  $('practice-progress').textContent = `${number.format(cards.length)} questions · ${number.format(known)} known · ${number.format(ratings.size - known)} to review`;
  const empty = $('deck-empty');
  $('practice-card').hidden = !visible.length;
  empty.hidden = Boolean(visible.length);
  if (!visible.length) {
    empty.textContent = reviewOnly.checked && ![...ratings.values()].includes('review')
      ? 'No questions are marked for review. Clear this filter to start practicing.'
      : 'No questions match. Try a different selection or search term.';
    return;
  }
  let index = visible.findIndex(card => card.id === currentId);
  if (index < 0) index = 0;
  const card = visible[index];
  currentId = card.id;
  $('card-topic').textContent = topics[card.topic];
  $('card-count').textContent = `Question ${number.format(index + 1)} of ${number.format(visible.length)}`;
  bilingual(question, card.qFa, card.qEn);
  bilingual($('card-answer'), card.aFa, card.aEn);
  updatePlayer($('card-answer'));
  for (const id of ['review', 'known']) $(id).setAttribute('aria-pressed', String(ratings.get(card.id) === id));
  // aria-disabled keeps the activated control focusable when moving to a boundary.
  $('previous').setAttribute('aria-disabled', String(index === 0));
  $('next-card').setAttribute('aria-disabled', String(index === visible.length - 1));
  const atSessionEnd = english && topic.value && index === visible.length - 1
    && !tokens.length && !reviewOnly.checked && sessionIds.indexOf(topic.value) < sessionIds.length - 1;
  $('next-session').hidden = !atSessionEnd;
  $('next-card').hidden = Boolean(atSessionEnd);
  if (reset || currentId !== previouslyShown) showSolution(false);
  if (focus) question.focus();
}

function move(delta) {
  const card = visible[visible.findIndex(card => card.id === currentId) + delta];
  if (!card || card.id === currentId) return;
  notice.textContent = '';
  currentId = card.id;
  render({focus: true});
  persist();
}

$('previous').onclick = () => move(-1);
$('next-card').onclick = () => move(1);
$('next-session').onclick = () => {
  if ($('next-session').hidden) return;
  topic.value = sessionIds[sessionIds.indexOf(topic.value) + 1];
  notice.textContent = '';
  render({focus: true});
  persist();
};
reveal.onclick = () => showSolution(solution.hidden);
locale.onchange = () => { explicitLanguage = true; notice.textContent = ''; render({reset: false}); persist(); };
for (const input of [topic, search, reviewOnly]) input.addEventListener(input === search ? 'input' : 'change', () => {
  notice.textContent = '';
  render();
  if (english && input === topic) persist();
});
for (const id of ['review', 'known']) $(id).onclick = () => {
  notice.textContent = '';
  const next = new Map(ratings);
  next.set(currentId, id);
  if (!persist(next)) return;
  ratings = next;
  const removed = reviewOnly.checked && id === 'known';
  render({reset: removed, focus: removed});
  if (removed && !visible.length) (reviewOnly.closest("details").open ? reviewOnly : reviewOnly.closest("details").querySelector("summary")).focus();
  if (removed && visible.length) persist();
  if (!notice.textContent.startsWith('Progress was not saved')) notice.textContent = id === 'review' ? 'Marked for review.' : 'Marked as known.';
};
render();
