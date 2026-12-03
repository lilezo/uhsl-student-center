document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.getElementById('uh-video-wrapper');
  const note = document.getElementById('video-status-note');
  if (!wrapper) return;

  // YouTube rejects embedded players opened directly via file:// (Error 153) because browsers omit the Referer header.
  if (window.location.protocol !== 'file:') return;

  const videoId = 'rNZgb30ELr0';
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  wrapper.innerHTML = '';

  const link = document.createElement('a');
  link.href = watchUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.className = 'video-fallback-card';
  link.setAttribute('aria-label', 'Watch Why UH? - The College Tour at UH on YouTube');

  const thumb = document.createElement('img');
  thumb.src = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  thumb.alt = 'Why UH? - The College Tour at UH video preview';
  thumb.addEventListener('error', () => {
    thumb.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  }, { once: true });

  const overlay = document.createElement('div');
  overlay.className = 'video-play-overlay';

  const playBtn = document.createElement('div');
  playBtn.className = 'video-play-button';
  const triangle = document.createElement('span');
  triangle.className = 'video-play-triangle';
  playBtn.appendChild(triangle);

  const label = document.createElement('span');
  label.className = 'video-play-label';
  label.textContent = 'Watch "Why UH? - The College Tour at UH" on YouTube';

  overlay.append(playBtn, label);
  link.append(thumb, overlay);
  wrapper.appendChild(link);

  if (note) {
    note.textContent = '';
    const text1 = document.createTextNode('Opened from a local file (file://). Click the preview above to watch on YouTube, or open with VS Code Live Server to play embedded inline. ');
    const anchor = document.createElement('a');
    anchor.href = watchUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = 'Open on YouTube';
    note.append(text1, anchor);
  }
});
