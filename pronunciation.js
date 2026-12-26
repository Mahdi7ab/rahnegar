import { englishToken, lookupWord } from './vocabulary.js';

const $ = id => document.getElementById(id);
const card = $('practice-card');
const player = $('answer-player');
const slow = $('speech-slow');
const wordPanel = $('word-lookup');
const tapButton = $('tap-lookup');
const speech = window.speechSynthesis;
const supported = Boolean(speech && window.SpeechSynthesisUtterance);
let active;
let tapMode = false;
let lastTap;
let lastLookup;
let speechNotice;

function stop() {
  const previous = active;
  active = undefined;
  if (!previous) return;
  previous.button.dataset.icon = 'sound';
  previous.button.textContent = previous.label;
  speech.cancel();
}

function listen(text, language, button, status) {
  const playing = active?.button === button;
  if (speechNotice) speechNotice.textContent = '';
  speechNotice = status;
  stop();
  status.textContent = '';
  if (playing) return;
  if (!supported) {
    status.textContent = 'This browser does not support read-aloud. Try opening the app in your phone’s browser.';
    return;
  }
  const lang = language === 'fa' ? 'fa-IR' : 'en-US';
  const voices = speech.getVoices().filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === language);
  const voice = voices.find(v => v.localService && v.lang === lang) || voices.find(v => v.localService)
    || (navigator.onLine && (voices.find(v => v.lang === lang) || voices[0]));
  if (!voice && (language === 'fa' || speech.getVoices().length)) {
    status.textContent = `No ${language === 'fa' ? 'Persian' : 'English'} voice is available here. Check your device’s speech settings for a downloadable voice.`;
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  if (voice) utterance.voice = voice;
  utterance.rate = slow.checked ? 0.75 : 0.95;
  function finish(error) {
    if (active?.utterance !== utterance) return;
    button.dataset.icon = 'sound';
    button.textContent = active.label;
    active = undefined;
    if (error) status.textContent = 'Audio could not play. Check that a voice for this language is installed on your device.';
  }
  utterance.onend = () => finish(false);
  utterance.onerror = () => finish(true);
  active = {utterance, button, label: button.textContent};
  button.dataset.icon = 'stop';
  button.textContent = 'Stop audio';
  try { speech.speak(utterance); } catch { finish(true); }
}

export function setSpeakableText(node, text, lang) {
  if (lang !== 'en') { node.textContent = text; return; }
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(englishToken)) {
    const [word] = match;
    const span = document.createElement('span');
    span.dataset.word = word;
    span.textContent = word;
    parts.push(text.slice(end, match.index), span);
    end = match.index + word.length;
  }
  node.replaceChildren(...parts, text.slice(end));
}

export function clearSpeech() {
  stop();
  if (speechNotice) speechNotice.textContent = '';
  $('answer-audio-status').textContent = '';
  $('word-audio-status').textContent = '';
  $('word-result').hidden = true;
  $('word-input').value = '';
  wordPanel.open = tapMode;
  lastTap = undefined;
  lastLookup = undefined;
}

export function updatePlayer(answer) {
  for (const [language, id] of [['en', 'play-en'], ['fa', 'play-fa']]) {
    const button = $(id);
    const text = answer.querySelector(`[lang=${language}]`)?.textContent;
    button.hidden = !text;
    button.onclick = () => { if (text) listen(text, language, button, $('answer-audio-status')); };
  }
  player.hidden = false;
}

function showWord(text, scroll = false) {
  const word = text.trim().slice(0, 60);
  if (!word) return;
  stop();
  document.getElementById("open-dictionary").href = `./dictionary.html?q=${encodeURIComponent(word)}`;
  wordPanel.open = true;
  $('word-input').value = word;
  $('word-audio-status').textContent = '';
  const entry = lookupWord(word);
  $('selected-word').textContent = word;
  $('word-ipa').textContent = entry?.ipa || '';
  $('word-meaning').textContent = entry?.meaning || '';
  $('word-missing').hidden = Boolean(entry);
  $('word-base').textContent = entry && entry.base !== word.toLowerCase().replace(/’/g, "'") ? `Base form: ${entry.base}` : '';
  $('word-result').hidden = false;
  if (scroll) $('word-result').scrollIntoView({block:'nearest'});
  $('play-word').onclick = () => listen(word, 'en', $('play-word'), $('word-audio-status'));
}

$('lookup-form').addEventListener('submit', event => {
  event.preventDefault();
  showWord($('word-input').value);
});
tapButton.onclick = () => {
  tapMode = !tapMode;
  tapButton.setAttribute('aria-pressed', String(tapMode));
  card.classList.toggle('tap-lookup', tapMode);
  $('lookup-hint').textContent = tapMode ? 'Tap an English word to look it up.' : 'Double-click or double-tap an English word.';
};
function pick(event) {
  return event.target instanceof Element ? event.target.closest('[data-word]') : null;
}
function pickWord(span) {
  const now = performance.now();
  if (lastLookup?.span === span && now - lastLookup.at < 280) return;
  lastLookup = {span, at: now};
  showWord(span.dataset.word, true);
}
card.addEventListener('dblclick', event => {
  const span = pick(event);
  if (span) pickWord(span);
});
card.addEventListener('click', event => {
  const span = pick(event);
  if (!span) { lastTap = undefined; return; }
  if (tapMode) { pickWord(span); return; }
  if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
  const now = performance.now();
  if (lastTap?.span === span && now - lastTap.at < 450) {
    lastTap = undefined;
    pickWord(span);
  } else lastTap = {span, at:now};
});
window.addEventListener('pagehide', stop);
