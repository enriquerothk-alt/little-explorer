(function () {
  const LE = window.LE, { ui, tips } = LE.content, audio = LE.audio;
  const $ = id => document.getElementById(id);
  const stage = $('stage'), menu = $('menu'), home = $('home'), bye = $('bye');
  const store = {
    get(k, d) { try { return localStorage.getItem('le.' + k) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('le.' + k, v); } catch { /* private window: not remembered */ } }
  };
  let lang = store.get('lang', 'en'), current = null, played = 0;
  if (!ui[lang]) lang = 'en';

  const env = {
    get ui() { return ui[lang]; },
    idx: () => LE.content.LANGS.indexOf(lang),
    name: thing => thing.names[env.idx()],
    sound: thing => thing.sounds && thing.sounds[env.idx()],
    ask: thing => ui[lang][thing.plural ? 'wherePlural' : 'where'].replace('{x}', env.name(thing)),
    yes: thing => ui[lang].yes.replace('{x}', env.name(thing))
  };

  function paint() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ui]').forEach(n => { n.textContent = ui[lang][n.dataset.ui]; });
    $('title').textContent = ui[lang].title;
    $('tip').textContent = '';
    $('tiles').replaceChildren(...LE.activities.map(a => {
      const b = document.createElement('button');
      b.className = 'tile'; b.style.background = a.color; b.dataset.id = a.id;
      b.innerHTML = `<span class="emoji">${a.icon}</span><span></span>`;
      b.lastChild.textContent = ui[lang][a.id];
      b.onpointerenter = b.onfocus = () => { $('tip').textContent = tips[lang][a.id]; };
      b.onclick = () => open(a);
      return b;
    }));
  }

  function close() {
    if (current) current.stop();
    current = null;
    stage.replaceChildren(); delete stage.dataset.activity;
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  function open(activity) {
    close();
    document.activeElement.blur();
    menu.hidden = true; home.hidden = false;
    stage.dataset.activity = activity.id;
    current = activity.start(stage, env);
  }
  function showMenu() { close(); menu.hidden = false; home.hidden = true; }

  /* The break screen needs a long press, so little fingers cannot skip the break. */
  function hold(button, done) {
    let id;
    const cancel = () => { clearTimeout(id); button.classList.remove('holding'); };
    button.addEventListener('pointerdown', e => {
      e.stopPropagation();
      button.classList.add('holding');
      id = setTimeout(() => { cancel(); done(); }, 1500);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => button.addEventListener(n, cancel));
  }
  home.addEventListener('click', showMenu);
  hold($('again'), () => { played = 0; bye.hidden = true; showMenu(); });

  /* Break reminder: counts only time spent inside an activity with the window visible. */
  setInterval(() => {
    const limit = Number($('timer').value) * 60;
    if (!current || document.hidden || !limit) return;
    if (++played >= limit) { close(); home.hidden = true; bye.hidden = false; audio.say(ui[lang].byeTitle); }
  }, 1000);

  addEventListener('keydown', e => {
    if (!current) return;            /* menu keeps normal keyboard use for grown-ups */
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (!e.repeat) current.key();
  });
  addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('dragstart', e => e.preventDefault());

  $('lang').value = lang;
  $('lang').onchange = e => { lang = e.target.value; store.set('lang', lang); audio.set({ lang }); paint(); };
  $('sound').checked = store.get('sound', '1') === '1';
  $('sound').onchange = e => { store.set('sound', e.target.checked ? '1' : '0'); audio.set({ on: e.target.checked }); };
  $('timer').value = store.get('timer', '10');
  $('timer').onchange = e => { store.set('timer', e.target.value); played = 0; };
  $('full').onclick = async () => {
    try {
      if (document.fullscreenElement) return await document.exitFullscreen();
      await document.documentElement.requestFullscreen();
      /* Chrome only: in full screen, keys such as Esc go to the game; hold Esc to leave. */
      if (navigator.keyboard && navigator.keyboard.lock) await navigator.keyboard.lock();
    } catch { /* full screen is optional */ }
  };

  audio.set({ lang, on: $('sound').checked });
  paint();
})();
