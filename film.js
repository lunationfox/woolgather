{
  const film = document.getElementById('film'), go = document.getElementById('go'), tall = matchMedia('(max-aspect-ratio: 4/5)');
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = () => { go.textContent = film.paused ? go.dataset.play : go.dataset.pause; };
  const play = () => film.play().catch(label);
  const load = () => { const n = tall.matches ? 'tall' : 'wide'; film.poster = `${film.dataset.img}hero-${n}.jpg`; film.src = `${film.dataset.img}hero-${n}.mp4`; if (!still) play(); label(); };
  film.onplay = film.onpause = label;
  go.onclick = () => { still = !film.paused; still ? film.pause() : play(); };
  tall.onchange = load;
  load();
}
