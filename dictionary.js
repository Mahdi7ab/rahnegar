import { dictionaryEntries, searchDictionary } from './vocabulary.js';
import './offline.js';

const $ = id => document.getElementById(id);
const query = $('dictionary-query');
const list = $('dictionary-results');
const status = $('dictionary-status');
const audio = $('dictionary-audio');
const more = $('dictionary-more');
const speech = window.speechSynthesis;
const supported = Boolean(speech && window.SpeechSynthesisUtterance);
const batch = 15;
const savedKey = 'rahnegar.dictionary.saved.v1';
const savedOnly = $('saved-only');
const words = new Set(dictionaryEntries.map(entry => entry.word));
let saved = new Set();
let showingSaved = false;
try {
  const data = JSON.parse(localStorage.getItem(savedKey) || '[]');
  if (Array.isArray(data)) saved = new Set(data.filter(word => words.has(word)));
} catch { /* The searchable dictionary still works if browser storage is unavailable. */ }

function updateSavedButton() {
  savedOnly.textContent = 'Saved words (' + saved.size + ')';
  savedOnly.setAttribute('aria-pressed', String(showingSaved));
}
function updateBookmark(button, word) {
  const marked = saved.has(word);
  button.textContent = marked ? 'Saved' : 'Save';
  button.setAttribute('aria-pressed', String(marked));
}
let matches = [], shown = 0, active;

function stop() {
  if (!active) return;
  active.button.dataset.icon = 'sound';
  active.button.textContent = 'Play';
  active = undefined;
  speech.cancel();
}
function play(word, button) {
  const wasPlaying = active?.button === button;
  stop();
  audio.textContent = '';
  if (wasPlaying) return;
  if (!supported) { audio.textContent = 'Read-aloud is unavailable in this browser.'; return; }
  const voices = speech.getVoices();
  const english = voices.filter(v => /^en(?:[-_]|$)/i.test(v.lang));
  const voice = english.find(v => v.localService && v.lang === 'en-US') || english.find(v => v.localService)
    || (navigator.onLine && (english.find(v => v.lang === 'en-US') || english[0]));
  if (!voice && (!navigator.onLine || voices.length)) {
    audio.textContent = 'No English voice is available. Install an English voice in your device’s speech settings for offline playback.';
    return;
  }
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = voice?.lang || 'en-US';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  active = {utterance, button};
  button.dataset.icon = 'stop';
  button.textContent = 'Stop';
  const finish = failed => {
    if (active?.utterance !== utterance) return;
    active = undefined;
    button.dataset.icon = 'sound';
    button.textContent = 'Play';
    if (failed) audio.textContent = 'Audio could not play. Check the English voice on your device.';
  };
  utterance.onend = () => finish(false);
  utterance.onerror = () => finish(true);
  try { speech.speak(utterance); } catch { finish(true); }
}
function item({word, meaning, ipa}) {
  const li = document.createElement('li');
  const term = document.createElement('h2');
  term.textContent = word;
  const definition = document.createElement('p');
  definition.lang = 'fa';
  definition.dir = 'rtl';
  definition.textContent = meaning;
  const button = document.createElement('button');
  button.className = 'ghost';
  button.type = 'button';
  button.textContent = 'Play';
  button.dataset.icon = 'sound';
  button.setAttribute('aria-label', `Play or stop pronunciation of ${word}`);
  button.onclick = () => play(word, button);
  const text = document.createElement('div');
  text.append(term);
  if (ipa) {
    const phonetic = document.createElement('p');
    phonetic.className = 'muted';
    phonetic.textContent = ipa;
    text.append(phonetic);
  }
  const actions = document.createElement('div');
  actions.className = 'dictionary-actions';
  const bookmark = document.createElement('button');
  bookmark.type = 'button';
  bookmark.className = 'ghost';
  bookmark.dataset.icon = 'bookmark';
  bookmark.setAttribute('aria-label', 'Save ' + word + ' for review');
  updateBookmark(bookmark, word);
  bookmark.onclick = () => {
    const next = new Set(saved);
    if (next.has(word)) next.delete(word); else next.add(word);
    try { localStorage.setItem(savedKey, JSON.stringify([...next])); }
    catch { audio.textContent = 'Could not save your words. Check your browser storage settings.'; return; }
    saved = next;
    updateSavedButton();
    if (showingSaved) { search(); savedOnly.focus(); }
    else updateBookmark(bookmark, word);
  };
  actions.append(button, bookmark);
  li.append(text, actions, definition);
  return li;
}
function appendResults() {
  const last = shown;
  list.append(...matches.slice(shown, shown + batch).map(item));
  shown = list.children.length;
  if (last > 0) list.children[last]?.querySelector('button').focus();
  more.hidden = shown >= matches.length;
}
function search() {
  stop();
  audio.textContent = '';
  const text = query.value.trim();
  matches = text ? searchDictionary(text) : showingSaved ? dictionaryEntries.filter(entry => saved.has(entry.word)).sort((a,b) => a.word.localeCompare(b.word,'en')) : [];
  if (text && showingSaved) matches = matches.filter(entry => saved.has(entry.word));
  $('dictionary-clear').hidden = !text;
  $('dictionary-examples').hidden = showingSaved || Boolean(text);
  list.replaceChildren();
  shown = 0;
  status.textContent = showingSaved && !matches.length ? (text ? 'No saved words match this search.' : 'No saved words yet. Search for a word and select Save.')
    : !text && !showingSaved ? `${dictionaryEntries.length} entries. Try “architecture” or “معماری”.`
    : !matches.length ? 'No match in the offline dictionary. Try a shorter word or a related term.'
    : `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`;
  appendResults();
}
$('dictionary-search').addEventListener('submit', event => { event.preventDefault(); search(); });
query.addEventListener('input', event => { if (!event.isComposing) search(); });
query.addEventListener('compositionend', search);
savedOnly.onclick = () => { showingSaved = !showingSaved; updateSavedButton(); search(); };
$('dictionary-clear').onclick = () => { query.value = ''; search(); query.focus(); };
for (const example of $('dictionary-examples').querySelectorAll('[data-query]')) example.onclick = () => {
  query.value = example.dataset.query;
  search();
  query.focus();
};
updateSavedButton();
more.addEventListener('click', appendResults);
window.addEventListener('pagehide', stop);
const requestedWord = new URLSearchParams(location.search).get('q');
if (requestedWord) query.value = requestedWord.slice(0,80);
search();
