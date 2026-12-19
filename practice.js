import { cards, topics } from './interview-bank.js';
import './offline.js';

const $ = id => document.getElementById(id);
const fa = new Intl.NumberFormat('fa-IR');
const storageKey = 'rahnegar.interview.v1';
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

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
  ratings = new Map(cards.filter(({id}) => ['review', 'known'].includes(saved?.ratings?.[id]))
    .map(({id}) => [id, saved.ratings[id]]));
  if (['fa', 'en', 'both'].includes(saved?.language)) locale.value = saved.language;
  if (cards.some(card => card.id === saved?.currentId)) currentId = saved.currentId;
} catch {
  notice.textContent = 'خواندن پیشرفت قبلی ممکن نبود؛ هنوز می‌تونی کارت‌ها رو تمرین کنی.';
}

for (const [value, label] of Object.entries(topics)) topic.add(new Option(label, value));

function persist(nextRatings = ratings) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({language: locale.value, currentId, ratings: Object.fromEntries(nextRatings)}));
    return true;
  } catch {
    notice.textContent = 'پیشرفت ذخیره نشد؛ فضای ذخیره‌سازی یا تنظیمات مرورگر رو بررسی کن.';
    return false;
  }
}

function normalize(text) {
  return text.toLowerCase().replace(/ي|ى/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[\u200c\u200d]/g, ' ').replace(/[\u064b-\u065f]/g, '').trim();
}

function bilingual(node, persian, english) {
  const languages = locale.value === 'both' ? ['fa', 'en'] : [locale.value];
  const tag = node === question ? 'span' : 'p';
  node.replaceChildren(...languages.map(lang => {
    const part = document.createElement(tag);
    part.lang = lang;
    part.dir = lang === 'en' ? 'ltr' : 'rtl';
    part.textContent = lang === 'en' ? english : persian;
    return part;
  }));
}

function showSolution(show) {
  solution.hidden = !show;
  reveal.setAttribute('aria-expanded', String(show));
  reveal.textContent = show ? 'پنهان‌کردن پاسخ' : 'نمایش پاسخ نمونه';
}

function render({ reset = true, focus = false } = {}) {
  const previouslyShown = currentId;
  const tokens = normalize(search.value).split(/\s+/).filter(Boolean);
  $("advanced-active").hidden = !tokens.length && !reviewOnly.checked;
  visible = cards.filter(card => (!topic.value || card.topic === topic.value)
    && (!reviewOnly.checked || ratings.get(card.id) === 'review')
    && tokens.every(token => normalize(`${card.qFa} ${card.qEn} ${topics[card.topic]}`).includes(token)));
  const known = [...ratings.values()].filter(rating => rating === 'known').length;
  $('practice-progress').textContent = `${fa.format(cards.length)} سؤال · ${fa.format(known)} بلدم · ${fa.format(ratings.size - known)} نیاز به تکرار`;
  const empty = $('deck-empty');
  $('practice-card').hidden = !visible.length;
  empty.hidden = Boolean(visible.length);
  if (!visible.length) {
    empty.textContent = reviewOnly.checked && ![...ratings.values()].includes('review')
      ? 'هنوز سؤالی برای تکرار علامت نزدی. این فیلتر رو بردار و تمرین رو شروع کن.'
      : 'سؤالی با این فیلترها پیدا نشد. موضوع یا عبارت جست‌وجو رو عوض کن.';
    return;
  }
  let index = visible.findIndex(card => card.id === currentId);
  if (index < 0) index = 0;
  const card = visible[index];
  currentId = card.id;
  $('card-topic').textContent = topics[card.topic];
  $('card-count').textContent = `سؤال ${fa.format(index + 1)} از ${fa.format(visible.length)}`;
  bilingual(question, card.qFa, card.qEn);
  bilingual($('card-answer'), card.aFa, card.aEn);
  for (const id of ['review', 'known']) $(id).setAttribute('aria-pressed', String(ratings.get(card.id) === id));
  // aria-disabled keeps the activated control focusable when moving to a boundary.
  $('previous').setAttribute('aria-disabled', String(index === 0));
  $('next-card').setAttribute('aria-disabled', String(index === visible.length - 1));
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
reveal.onclick = () => showSolution(solution.hidden);
locale.onchange = () => { notice.textContent = ''; render({reset: false}); persist(); };
for (const input of [topic, search, reviewOnly]) input.addEventListener(input === search ? 'input' : 'change', () => {
  notice.textContent = '';
  render();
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
  if (!notice.textContent.startsWith('پیشرفت ذخیره نشد')) notice.textContent = id === 'review' ? 'برای تکرار علامت خورد.' : 'به‌عنوان «بلدم» ثبت شد.';
};
render();
