{
  const root = document.documentElement;

  const texts = {
    en: {
      quick: 'Quick Menu',
      nav_home: 'Home', nav_projects: 'Projects', nav_about: 'CV / About', nav_photos: 'Photos', nav_contact: 'Contact',
      hero_label: 'Computer Engineering · 2nd Year',
      hero_hi: "Hi, I'm",
      hero_intro: 'I build web and hardware projects and keep growing in cyber security. I use AI effectively in my projects.',
      btn_cv: 'Download CV', btn_contact: 'Contact',
      now_title: "What I'm Doing Now",
      projects_title: 'My Projects',
      p1_kind: 'AI',
      p1_text: 'A project that takes a photo of a whiteboard or notebook, detects the text, math expressions and images separately, and turns them into organized lecture notes. In our team of 3, I worked on data labeling and the data side.',
      t_label: 'Data Labeling', t_img: 'Image Processing',
      p2_text: "A platform for tracking afforestation efforts and reporting endangered forest areas. It is my individual project, and it won 3rd place in the İSTİKLAL'26 competition.",
      see_github: 'View on GitHub →',
      p3_title: 'Hardware & Network',
      p3_text: 'Prototypes with sensors and servo motors; Linux server setup and network configuration practice.',
      about_title: 'About & Experience',
      edu_title: 'Education & Programs',
      edu1: 'Computer Engineering · 2nd year · 3.50 GPA',
      edu2: 'Cyber security training program',
      edu3: 'Generative AI training',
      skills_title: 'Technical Skills',
      learning: '(learning)',
      photos_title: 'Journal / Photos',
      ph1: 'A day on campus', ph2: 'Arduino prototype', ph3: 'Team work',
      contact_title: 'Contact',
      contact_text: 'Write to me about an internship, a project, or just to say hi.',
      to_top: 'Back to top ↑',
      hint_move: 'move', hint_pick: 'select', hint_close: 'close',
      search: 'Search or type a command…',
      c_theme: 'Toggle dark / light mode', c_lang: 'Türkçe’ye geç', c_cv: 'Download CV', c_none: 'No results',
      g_go: 'Go', g_act: 'Action'
    },
    tr: {
      search: 'Ara veya komut yaz…',
      c_theme: 'Koyu / açık moda geç', c_lang: 'Switch to English', c_cv: 'CV indir', c_none: 'Sonuç yok',
      g_go: 'Git', g_act: 'Komut'
    }
  };
  document.querySelectorAll('[data-i18n]').forEach(el => { texts.tr[el.dataset.i18n] = el.textContent; });

  let lang = 'tr';
  const t = key => texts[lang][key] ?? texts.tr[key] ?? key;

  function setLang(l) {
    lang = l;
    root.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    document.getElementById('cmdkInput').placeholder = t('search');
    try { localStorage.setItem('dil', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  function toggleTheme() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('tema', next); } catch (e) {}
  }
  document.getElementById('themeBtn').addEventListener('click', toggleTheme);

  const navLinks = document.querySelectorAll('.bar-nav a');
  const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href')));
  function markActive() {
    let current = sections[0];
    sections.forEach(s => { if (s && window.scrollY >= s.offsetTop - 120) current = s; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
  }
  window.addEventListener('scroll', markActive, { passive: true });
  markActive();

  const modal = document.getElementById('cmdk');
  const input = document.getElementById('cmdkInput');
  const list = document.getElementById('cmdkList');
  let items = [];
  let sel = 0;

  function commands() {
    const go = id => () => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    return [
      { name: t('nav_home'), group: t('g_go'), run: go('anasayfa') },
      { name: t('nav_projects'), group: t('g_go'), run: go('projeler') },
      { name: t('nav_about'), group: t('g_go'), run: go('hakkimda') },
      { name: t('nav_contact'), group: t('g_go'), run: go('iletisim') },
      { name: 'DersAI', group: t('nav_projects'), run: go('projeler') },
      { name: 'Yeşil Vatan', group: t('nav_projects'), run: go('projeler') },
      { name: t('c_theme'), group: t('g_act'), run: toggleTheme },
      { name: t('c_lang'), group: t('g_act'), run: () => setLang(lang === 'tr' ? 'en' : 'tr') },
      { name: t('c_cv'), group: t('g_act'), run: () => document.querySelector('.btn.primary').click() },
      { name: 'GitHub', group: 'Link', run: () => window.open('https://github.com/ozlemnurdnc', '_blank') },
      { name: 'LinkedIn', group: 'Link', run: () => window.open('https://www.linkedin.com/in/ozlem-nur-dinc/', '_blank') }
    ];
  }

  function render() {
    const q = input.value.trim().toLocaleLowerCase(lang);
    items = commands().filter(c => c.name.toLocaleLowerCase(lang).includes(q));
    sel = Math.min(sel, Math.max(items.length - 1, 0));
    list.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = t('c_none');
      list.append(li);
      return;
    }
    items.forEach((c, i) => {
      const li = document.createElement('li');
      li.className = i === sel ? 'sel' : '';
      const name = document.createElement('span');
      name.textContent = c.name;
      const group = document.createElement('small');
      group.textContent = c.group;
      li.append(name, group);
      li.addEventListener('mouseenter', () => { sel = i; render(); });
      li.addEventListener('click', () => pick(i));
      list.append(li);
    });
    list.children[sel]?.scrollIntoView({ block: 'nearest' });
  }

  function open() { modal.hidden = false; input.value = ''; sel = 0; render(); input.focus(); }
  function close() { modal.hidden = true; }
  function pick(i) { const c = items[i]; close(); if (c) c.run(); }

  document.getElementById('cmdkBtn').addEventListener('click', open);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  input.addEventListener('input', () => { sel = 0; render(); });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.hidden ? open() : close();
      return;
    }
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % items.length; render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; render(); }
    else if (e.key === 'Enter') { e.preventDefault(); pick(sel); }
  });

  let saved = 'tr';
  try { saved = localStorage.getItem('dil') || 'tr'; } catch (e) {}
  setLang(saved);
}
