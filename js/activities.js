/* Each activity: start(stage, env) returns { key(), stop() }. No scores, no timers to beat, no losing. */
(function () {
  const LE = window.LE, { things, body } = LE.content, { render } = LE.art, audio = LE.audio;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  const all = () => [...things.animals, ...things.vehicles, ...things.nature];
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };

  function timers() {
    const ids = [];
    return { later: (fn, ms) => ids.push(setTimeout(fn, ms)), clear: () => ids.forEach(clearTimeout) };
  }

  function splash(stage, env) {
    let spoke = 0, last = 0, trail = 0;
    const t = timers();
    function add(x, y) {
      const now = Date.now();
      if (now - last < 120) return;
      last = now;
      const thing = pick(all());
      const n = el('div', 'sprite', render(thing.art));
      n.style.left = (x ?? 10 + Math.random() * 80) + '%';
      n.style.top = (y ?? 15 + Math.random() * 70) + '%';
      stage.append(n);
      while (stage.children.length > 30) stage.firstChild.remove();
      audio.pop();
      if (now - spoke > 1600) {
        spoke = now;
        audio.say(env.name(thing) + '. ' + (env.sound(thing) || ''));
      }
    }
    const down = e => add(e.clientX / innerWidth * 100, e.clientY / innerHeight * 100);
    const move = e => {
      if (Date.now() - trail < 90) return;
      trail = Date.now();
      const n = el('div', 'trail', pick(['🍃', '🌸', '✨']));
      n.style.left = e.clientX + 'px'; n.style.top = e.clientY + 'px';
      document.body.append(n);
      t.later(() => n.remove(), 900);
    };
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    return { key: () => add(), stop() { stage.removeEventListener('pointerdown', down); stage.removeEventListener('pointermove', move); document.querySelectorAll('.trail').forEach(n => n.remove()); t.clear(); } };
  }

  function find(stage, env) {
    const t = timers();
    let round = 0, target, misses, busy, last;
    const ask = () => audio.say(env.ask(target));
    function next() {
      const group = things[['animals', 'vehicles', 'nature'][round % 3]];
      const choices = shuffle(group.filter(x => x.id !== last)).slice(0, round < 3 ? 2 : 3);
      target = pick(choices); last = target.id; misses = 0; busy = false; round++;
      stage.replaceChildren();
      const q = el('button', 'question'); q.textContent = env.ask(target); q.onclick = ask;
      const row = el('div', 'cards');
      choices.forEach(thing => {
        const card = el('button', 'card', render(thing.art));
        card.dataset.id = thing.id;
        card.onclick = () => {
          if (busy) return;
          if (thing === target) {
            busy = true;
            card.classList.add('yes'); audio.chime();
            audio.say(env.yes(thing) + ' ' + (env.sound(thing) || ''));
            t.later(next, 3200);
          } else {
            misses++; card.classList.add('wiggle'); audio.boop();
            audio.say(env.name(thing) + '. ' + env.ask(target));
            t.later(() => card.classList.remove('wiggle'), 600);
            if (misses >= 2) row.querySelector(`[data-id="${target.id}"]`).classList.add('hint');
          }
        };
        row.append(card);
      });
      stage.append(q, row);
      t.later(ask, 300);
    }
    next();
    return { key: ask, stop: t.clear };
  }

  function face(stage, env) {
    const t = timers();
    let queue = [], target, busy;
    stage.innerHTML = `<button class="question"></button>
      <svg class="face" viewBox="0 0 200 200">
        <g data-id="ears"><circle cx="45" cy="50" r="28" fill="#a9713f"/><circle cx="155" cy="50" r="28" fill="#a9713f"/><circle cx="45" cy="50" r="15" fill="#f0c9a0"/><circle cx="155" cy="50" r="15" fill="#f0c9a0"/></g>
        <circle cx="100" cy="112" r="76" fill="#c58c55"/>
        <path d="M58 52 q42 -38 84 0z" fill="#f9b208"/><rect x="50" y="49" width="100" height="10" rx="5" fill="#e09e00"/>
        <g data-id="eyes"><circle cx="72" cy="92" r="17" fill="#fff"/><circle cx="128" cy="92" r="17" fill="#fff"/><circle cx="74" cy="94" r="9" fill="#2f3640"/><circle cx="126" cy="94" r="9" fill="#2f3640"/></g>
        <ellipse cx="100" cy="140" rx="42" ry="34" fill="#f0c9a0"/>
        <g data-id="nose"><ellipse cx="100" cy="124" rx="19" ry="14" fill="#4a3124"/></g>
        <g data-id="mouth"><path d="M74 148 q26 34 52 0z" fill="#c0392b"/></g>
      </svg>`;
    const q = stage.querySelector('.question');
    const ask = () => audio.say(env.ask(target));
    function next() {
      if (!queue.length) queue = shuffle(body.filter(b => b !== target));
      target = queue.pop(); busy = false;
      stage.querySelectorAll('.face g').forEach(g => g.classList.remove('yes', 'hint'));
      q.textContent = env.ask(target);
      t.later(ask, 300);
    }
    q.onclick = ask;
    stage.querySelectorAll('.face g').forEach(g => g.addEventListener('pointerdown', () => {
      if (busy) return;
      const part = body.find(b => b.id === g.dataset.id);
      if (part === target) { busy = true; g.classList.add('yes'); audio.chime(); audio.say(env.yes(part)); t.later(next, 2800); }
      else { audio.boop(); audio.say(env.name(part) + '. ' + env.ask(target)); stage.querySelector(`.face g[data-id="${target.id}"]`).classList.add('hint'); }
    }));
    next();
    return { key: ask, stop: t.clear };
  }

  function build(stage, env) {
    const t = timers();
    const pieces = ['base', 'wall left', 'wall right', 'door', 'window', 'roof'];
    let n = 0, last = 0;
    stage.innerHTML = `<div class="count"></div><div class="site"><div class="machine left">${render('🏗️')}</div><div class="house"></div><div class="machine right">${render('svg:digger')}</div></div><div class="ground"></div>`;
    const house = stage.querySelector('.house'), count = stage.querySelector('.count');
    function add() {
      const now = Date.now();
      if (now - last < 900 || n >= pieces.length) return;
      last = now;
      house.append(el('div', 'piece ' + pieces[n]));
      n++;
      count.textContent = n;
      audio.thunk(); audio.say(env.ui.numbers[n - 1]);
      if (n === pieces.length) {
        t.later(() => { house.classList.add('done'); audio.chime(); audio.say(env.ui.house); }, 1100);
        t.later(() => { house.classList.remove('done'); house.replaceChildren(); count.textContent = ''; n = 0; }, 5500);
      }
    }
    stage.addEventListener('pointerdown', add);
    return { key: add, stop() { stage.removeEventListener('pointerdown', add); t.clear(); } };
  }

  function garden(stage, env) {
    const t = timers();
    const blooms = ['🌻', '🌷', '🌹', '🌼', '🌳', '🍓', '🥕'];
    let last = 0, resetting = false;
    stage.innerHTML = `<div class="sky">☀️</div><div class="beds"></div>`;
    const beds = stage.querySelector('.beds');
    const plots = [0, 1, 2, 3].map(() => {
      const b = el('button', 'plot', '<span class="plant"></span><span class="soil"></span>');
      b.step = 0; beds.append(b); return b;
    });
    function grow(plot) {
      const now = Date.now();
      plot = plot && plot.step < 4 ? plot : plots.find(p => p.step < 4);
      if (!plot || resetting || now - last < 700) return;
      last = now;
      const [art, word] = [['🕳️', env.ui.dig], ['🌰', env.ui.seed], ['💧', env.ui.water], [pick(blooms), env.ui.grow]][plot.step];
      plot.step++;
      const span = plot.querySelector('.plant');
      span.textContent = art;
      span.classList.remove('sprout'); void span.offsetWidth; span.classList.add('sprout');
      plot.step === 4 ? audio.chime() : audio.pop();
      audio.say(word);
      if (plots.every(p => p.step === 4)) {
        resetting = true;
        const b = el('div', 'butterfly', '🦋'); stage.append(b);
        t.later(() => { plots.forEach(p => { p.step = 0; p.querySelector('.plant').textContent = ''; }); b.remove(); resetting = false; }, 6000);
      }
    }
    const down = e => grow(e.target.closest('.plot'));
    stage.addEventListener('pointerdown', down);
    return { key: () => grow(), stop() { stage.removeEventListener('pointerdown', down); t.clear(); } };
  }

  function road(stage, env) {
    const drivers = things.vehicles.filter(v => v.id !== 'crane');
    let going = false, x = 40, i = 0, last = 0, frame, then, engine = 0;
    stage.innerHTML = `<div class="light"><span class="red on"></span><span class="green"></span></div><div class="signal"></div>
      <div class="scenery">🌳 🌷 🌲 🌻 🌳</div><div class="road"><div class="driver"></div></div>`;
    const driver = stage.querySelector('.driver'), signal = stage.querySelector('.signal');
    const place = () => { driver.style.left = x + '%'; };
    const show = () => {
      const v = drivers[i % drivers.length];
      /* Vehicle emoji face left, our drawings face right: flip the emoji so all drive forward. */
      driver.innerHTML = render(v.art); driver.classList.toggle('flip', !v.art.startsWith('svg:'));
      return v;
    };
    function toggle() {
      const now = Date.now();
      if (now - last < 1200) return;
      last = now; going = !going;
      stage.querySelector('.green').classList.toggle('on', going);
      stage.querySelector('.red').classList.toggle('on', !going);
      signal.textContent = going ? env.ui.go : env.ui.stop;
      audio.say(signal.textContent);
      going ? audio.engine() : audio.horn();
    }
    function tick(now) {
      const dt = Math.min(now - (then || now), 50); then = now;
      if (going) {
        x += dt * 0.012;
        if (now - engine > 850) { engine = now; audio.engine(); }
        if (x > 105) { x = -20; i++; const v = show(); audio.say(env.name(v)); }
        place();
      }
      frame = requestAnimationFrame(tick);
    }
    show(); place(); signal.textContent = env.ui.stop;
    frame = requestAnimationFrame(tick);
    stage.addEventListener('pointerdown', toggle);
    return { key: toggle, stop() { cancelAnimationFrame(frame); stage.removeEventListener('pointerdown', toggle); } };
  }

  LE.activities = [
    { id: 'splash', icon: '🐶', color: '#ff8a5c', start: splash },
    { id: 'find', icon: '🔎', color: '#4db6ff', start: find },
    { id: 'build', icon: '🏗️', color: '#ffc531', start: build },
    { id: 'garden', icon: '🌻', color: '#66c86a', start: garden },
    { id: 'road', icon: '🚗', color: '#9b8cff', start: road },
    { id: 'face', icon: '🐻', color: '#ff7eb0', start: face }
  ];
})();
