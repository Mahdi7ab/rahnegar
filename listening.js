import { cards, topics } from './interview-bank.js';
import { englishCards, sessions } from './angular-english.js';

import { clearSpeech } from './pronunciation.js';

const player = document.getElementById('listening-player');
const select = document.getElementById('listening-track');
const status = document.getElementById('listening-status');
const english = new URLSearchParams(location.search).get('mode') === 'english';
const labels = english ? sessions : topics;
const questions = new Map((english ? englishCards : cards).map(card => [card.id, card.qEn]));
let chapters;
let activeChapter;
let syncedChapter;

for (const [id, label] of Object.entries(labels)) select.add(new Option(label, id));
select.value = english ? 's1' : 'career';

function showChapter() {
  const track = chapters?.[select.value];
  if (!track?.length) return;
  const index = track.findLastIndex(chapter => chapter.start <= player.currentTime);
  const chapter = track[Math.max(index, 0)];
  if (!player.paused && chapter.id !== syncedChapter) {
    syncedChapter = chapter.id;
    player.dispatchEvent(new CustomEvent('listeningchapter', {detail: chapter.id}));
  }
  if (chapter.id === activeChapter) return;
  activeChapter = chapter.id;
  status.textContent = `${Math.max(index, 0) + 1} / ${track.length} · ${questions.get(chapter.id)}`;
}

function loadTrack() {
  activeChapter = syncedChapter = undefined;
  player.src = `./audio/${select.value}.mp3`;
  if ('mediaSession' in navigator && 'MediaMetadata' in window) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: labels[select.value], artist: 'Rahnegar · Interview Practice',
      artwork: [{ src: new URL('./icon-192.png', location.href).href, sizes: '192x192', type: 'image/png' }],
    });
  }
  showChapter();
}

select.addEventListener('change', loadTrack);
for (const event of ['timeupdate', 'seeked', 'play']) player.addEventListener(event, showChapter);
player.addEventListener('ended', () => { activeChapter = undefined; status.textContent = 'Playlist finished.'; });
player.addEventListener('error', () => { status.textContent = 'Audio unavailable. Open Rahnegar online to prepare offline audio.'; });
player.addEventListener('play', clearSpeech);
fetch('./audio/chapters.json').then(response => {
  if (!response.ok) throw new Error('Audio index unavailable');
  return response.json();
}).then(index => {
  chapters = index;
  select.disabled = false;
  loadTrack();
}).catch(() => { status.textContent = 'Playlist unavailable. Reopen this page online and try again.'; });


for (const id of ['play-en', 'play-fa', 'play-word']) {
  document.getElementById(id).addEventListener('click', () => player.pause());
}
