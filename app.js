/* ВетПанель · компоненты и экраны карточки пациента.
   Каждый экран собирается из одних и тех же функций-компонентов ниже.
   Экран выбирается параметром ?s=doctor|admin|vaccines|weight|drawer|new|active|archive|loading|noaccess|tablet|kit */

/* ============ Иконки ============ */
const ICONS = {
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  paw: '<circle cx="5.5" cy="10.5" r="2"/><circle cx="9.3" cy="5.5" r="2"/><circle cx="14.7" cy="5.5" r="2"/><circle cx="18.5" cy="10.5" r="2"/><path d="M12 12.5c-2.7 0-5.2 3-5.2 5.5 0 1.6 1.2 2.6 2.7 2.6.9 0 1.6-.45 2.5-.45s1.6.45 2.5.45c1.5 0 2.7-1 2.7-2.6 0-2.5-2.5-5.5-5.2-5.5Z"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  chevDown: '<path d="m6 9 6 6 6-6"/>',
  chevRight: '<path d="m9 18 6-6-6-6"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  critical: '<path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z"/><path d="M12 8v4M12 16h.01"/>',
  warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  cat: '<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5M16 14v.5M11.25 16.25h1.5L12 17l-.75-.75Z"/>',
  dog: '<path d="M10 5.17C10 3.78 8.42 2.68 6.5 3c-2.82.47-4.11 6.01-4 7 .08.7 1.73 1.72 3.66 1 1.26-.47 1.96-1.45 2.34-2.5"/><path d="M14.27 5.17c0-1.39 1.57-2.49 3.5-2.17 2.82.47 4.11 6.01 4 7-.08.7-1.73 1.72-3.66 1-1.26-.47-1.86-1.45-2.24-2.5"/><path d="M8 14v.5M16 14v.5M11.25 16.25h1.5L12 17l-.75-.75Z"/><path d="M4.42 11.25A13.15 13.15 0 0 0 4 14.56C4 18.73 7.58 21 12 21s8-2.27 8-6.44a11.7 11.7 0 0 0-.49-3.31"/>',
  syringe: '<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  scale: '<path d="M12 3v18M7 21h10M3 7h18M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  play: '<path d="m6 3 14 9-14 9V3z"/>',
  stetho: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 12 0v-4"/><circle cx="20" cy="10" r="2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  flask: '<path d="M9 2v6l-5 9a3 3 0 0 0 2.6 4.5h10.8A3 3 0 0 0 20 17l-5-9V2M8 2h8M6.5 15h11"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
};
const icon = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ============ Фото ============ */
const photoImg = src => `<img class="photo" src="${src}" alt="">`;
const ava = o => `<span class="avatar">${o.photo ? photoImg(o.photo) : o.ini}</span>`;

/* ============ Данные ============ */
const TODAY = '28.11.2026';
const DOCTORS = {
  kuz: { name: 'Кузнецова Е. В.', full: 'Елена Кузнецова', role: 'Терапевт, нефролог', ini: 'ЕК', photo: 'img/kuznetsova.jpg' },
  orl: { name: 'Орлов Д. С.', full: 'Дмитрий Орлов', role: 'Хирург', ini: 'ДО', photo: 'img/orlov.jpg' },
};
const STAFF = {
  doctor: { name: 'Елена Кузнецова', role: 'Врач-терапевт', ini: 'ЕК', photo: 'img/kuznetsova.jpg' },
  admin: { name: 'Ольга Морозова', role: 'Администратор', ini: 'ОМ', photo: 'img/olga.jpg' },
  intern: { name: 'Илья Петров', role: 'Стажёр', ini: 'ИП', photo: 'img/ilya.jpg' },
};

const BUBLIK = {
  name: 'Бублик', species: 'cat', photo: 'img/bublik.jpg', speciesLabel: 'Кот', breed: 'британская короткошёрстная',
  sex: 'Самец, кастрирован', age: '7 лет', born: '12.03.2019',
  weight: '6,2 кг', weightDelta: '+0,4 кг', weightPrev: 'было 5,8 кг 03.09.2026',
  chip: '643 094 100 123 456', card: '№ 2417',
  alerts: [
    { level: 'critical', text: 'Аллергия на пенициллин' },
    { level: 'warning', text: 'ХБП 2 стадии' },
    { level: 'info', text: 'Стрессует, нужен второй ассистент' },
  ],
};

const OWNER = {
  name: 'Анна Смирнова', ini: 'АС', photo: 'img/anna.jpg', phone: '+7 912 345-67-89', pref: 'Telegram',
  since: 'Клиент с 2019 года',
  pets: [
    { name: 'Бублик', sub: 'Кот, 7 лет', species: 'cat', photo: 'img/bublik.jpg', current: true },
    { name: 'Лайма', sub: 'Собака, бигль, 4 года', species: 'dog', photo: 'img/laima.jpg' },
  ],
  debt: '1 850 ₽', debtNote: 'Анализы от 12.11.2026',
};

const VISITS = [
  { d: '12.11.2026', y: 'Ср', doc: 'kuz', type: 'Повторный', reason: 'Контроль ХБП', dx: 'ХБП, 2 стадия по IRIS. Стабильно', dot: '',
    rx: ['Ренальная диета, постоянно', 'Ипакитине 1 г × 2 р/д до 12.12.2026'],
    sum: '3 650 ₽', paid: 'debt',
    anamnesis: 'Аппетит хороший, пьёт умеренно. Владелец отмечает, что кот стал спокойнее после перехода на диету.',
    exam: 'T 38,4 °C · ЧСС 180 · вес 6,2 кг · слизистые розовые, обезвоживания нет',
    labs: 'Креатинин 198 мкмоль/л (было 214) · SDMA 16 мкг/дл · фосфор 1,6 ммоль/л',
    rec: 'Повторный контроль креатинина и фосфора через 3 недели. Измерить давление.',
    files: ['Биохимия 12.11.pdf', 'SDMA 12.11.pdf'] },
  { d: '03.09.2026', y: 'Чт', doc: 'orl', type: 'Вакцинация', reason: 'Вакцинация и обработка', dx: 'Клинически здоров', dot: '',
    rx: ['Nobivac Tricat Trio', 'Бравекто Плюс'], sum: '2 900 ₽', paid: 'ok' },
  { d: '18.07.2026', y: 'Сб', doc: 'kuz', type: 'Первичный', reason: 'Рвота, отказ от корма 2 дня', dx: 'Острый гастрит', dot: '',
    rx: ['Серения 1 мг/кг 3 дня', 'Гастроинтестинал 7 дней'], sum: '4 200 ₽', paid: 'ok' },
  { d: '27.05.2026', y: 'Ср', doc: 'kuz', type: 'Повторный', reason: 'Контроль после постановки ХБП', dx: 'ХБП, 2 стадия. Без ухудшения', dot: '',
    rx: ['Ренальная диета'], sum: '3 100 ₽', paid: 'ok' },
  { d: '22.04.2026', y: 'Ср', doc: 'kuz', type: 'Первичный', reason: 'Много пьёт, частое мочеиспускание', dx: 'ХБП, 2 стадия по IRIS. Впервые', dot: 'warning',
    rx: ['Ренальная диета', 'Контроль через месяц'], sum: '6 450 ₽', paid: 'ok' },
  { d: '15.12.2025', y: 'Пн', doc: 'orl', type: 'Первичный', reason: 'Абсцесс в области шеи', dx: 'Абсцесс. Реакция на амоксициллин: отёк морды, крапивница', dot: 'critical',
    rx: ['Вскрытие и санация абсцесса', 'Отмена амоксициллина, замена на доксициклин'], sum: '5 300 ₽', paid: 'ok' },
];

const VACCINES = [
  { group: 'Прививки' },
  { name: 'Nobivac Rabies', sub: 'Бешенство', last: '18.11.2025', next: '18.11.2026', status: ['critical', 'Просрочена на 10 дней'], row: 'critical', doc: 'Орлов Д. С.' },
  { name: 'Nobivac Tricat Trio', sub: 'Панлейкопения, калицивироз, ринотрахеит', last: '03.09.2026', next: '03.09.2027', status: ['success', 'Действует'], doc: 'Орлов Д. С.' },
  { group: 'Обработки' },
  { name: 'Бравекто Плюс', sub: 'Блохи, клещи, гельминты · раз в 3 месяца', last: '03.09.2026', next: '03.12.2026', status: ['warning', 'Через 5 дней'], row: 'warning', doc: 'Орлов Д. С.' },
  { name: 'Мильбемакс', sub: 'Гельминты', last: '25.10.2026', next: '25.01.2027', status: ['success', 'Действует'], doc: 'Самостоятельно' },
];

const WEIGHTS = [
  { d: '15.12.2025', m: 'дек', v: 5.6 }, { d: '22.04.2026', m: 'апр', v: 5.4 }, { d: '27.05.2026', m: 'май', v: 5.5 },
  { d: '18.07.2026', m: 'июл', v: 5.3 }, { d: '03.09.2026', m: 'сен', v: 5.8 }, { d: '12.11.2026', m: 'ноя', v: 6.2 },
];

/* ============ Базовые компоненты ============ */
function btn({ label = '', variant = 'secondary', ic, size, state, iconOnly, aria, trailing } = {}) {
  const cls = ['btn', `btn--${variant}`];
  if (size) cls.push(`btn--${size}`);
  if (iconOnly) cls.push('btn--icon');
  if (state) cls.push(`is-${state}`);
  const dis = state === 'disabled' ? ' disabled' : '';
  const a = aria || (iconOnly ? label : '');
  return `<button class="${cls.join(' ')}"${dis}${a ? ` aria-label="${a}" title="${a}"` : ''}>${ic ? icon(ic) : ''}${iconOnly ? '' : label}${trailing ? icon(trailing) : ''}</button>`;
}
const iconBtn = (ic, label, extra = {}) => btn({ ic, label, iconOnly: true, variant: extra.variant || 'icon', ...extra });
const badge = (text, tone = 'neutral', plain = false) => `<span class="badge badge--${tone}${plain ? ' badge--plain' : ''}">${text}</span>`;
const LEVEL_LABEL = { critical: 'Критично', warning: 'Внимание', info: 'Информация' };
const alertChip = (a, { muted } = {}) =>
  `<span class="alert alert--${muted ? 'muted' : a.level}" title="${LEVEL_LABEL[a.level]}"><span class="alert__icon">${icon(a.level)}</span>${a.text}</span>`;
const alerts = (list, opts = {}) => `<div class="alerts${opts.stack ? ' alerts--stack' : ''}" role="list" aria-label="Предупреждения">${list.map(a => alertChip(a, opts)).join('')}</div>`;

/* ============ Каркас ============ */
function shell({ role = 'doctor', active = 'patients', collapsed = false, content, financeLocked = false, page = true }) {
  const u = STAFF[role];
  const nav = [
    ['schedule', 'calendar', 'Расписание'], ['patients', 'paw', 'Пациенты'],
    ['cash', 'wallet', 'Касса'], ['analytics', 'chart', 'Аналитика'],
  ];
  const navItem = ([k, ic, l]) => {
    const locked = financeLocked && (k === 'cash' || k === 'analytics');
    return `<a class="nav-item${k === active ? ' is-active' : ''}${locked ? ' is-locked' : ''}" href="#" title="${l}">${icon(ic, 'icon--lg')}<span>${l}</span>${locked ? `<i class="nav-item__lock">${icon('lock')}</i>` : ''}</a>`;
  };
  return `<div class="app${collapsed ? ' app--collapsed' : ''}">
  <aside class="sidebar">
    <div class="sidebar__brand"><span class="sidebar__logo">${icon('paw')}</span><span class="sidebar__brand-text">Лапа<div class="sidebar__clinic">Ветклиника на Гагарина</div></span></div>
    ${nav.map(navItem).join('')}
    <div class="sidebar__spacer"></div>
    ${navItem(['settings', 'settings', 'Настройки'])}
  </aside>
  <div class="main">
    <header class="topbar">
      <div class="search">${icon('search')}<span>Поиск клиента или пациента</span><kbd class="kbd">⌘K</kbd></div>
      <div class="topbar__spacer"></div>
      ${btn({ label: 'Новая запись', variant: 'primary', ic: 'plus' })}
      <span class="bell">${iconBtn('bell', 'Уведомления')}</span>
      <div class="user">${ava(u)}${collapsed ? '' : `<div><div class="user__name">${u.name}</div><div class="user__role">${u.role}</div></div>`}</div>
    </header>
    ${page ? `<div class="page">${content}</div>` : content}
  </div>
</div>`;
}
const crumbs = (name) => `<nav class="crumbs" aria-label="Навигация"><a href="#">Пациенты</a>${icon('chevRight')}<span>${name}</span></nav>`;

/* ============ Шапка сущности ============ */
function entityHeader(p, { variant = 'default', role = 'doctor', status, compact = false, actions } = {}) {
  const cls = ['entity'];
  if (variant === 'active') cls.push('entity--active');
  if (variant === 'archived') cls.push('entity--archived');
  if (compact) cls.push('entity--compact');
  const sp = p.species === 'dog' ? 'dog' : 'cat';
  const facts = [
    `${p.speciesLabel}, ${p.breed}`, p.sex,
    `<span title="Дата рождения ${p.born}">${p.age}</span>`,
    p.weight ? `<span class="weight">${icon('scale')} ${p.weight}${p.weightDelta ? ` <span class="trend" title="${p.weightPrev}">${icon('arrowUp')}${p.weightDelta}</span>` : ''}</span>` : '',
  ].filter(Boolean).join('<span class="sep">·</span>');
  let acts = actions;
  if (acts === undefined) {
    if (variant === 'active') acts = [btn({ label: 'Продолжить приём', variant: 'primary', ic: 'play' }), iconBtn('more', 'Ещё', { variant: 'icon', })];
    else if (variant === 'archived') acts = [btn({ label: 'Выгрузить историю', variant: 'secondary', ic: 'download' })];
    else if (role === 'admin') acts = [btn({ label: 'Записать на приём', variant: 'primary', ic: 'calendar' }), btn({ label: 'Начать приём', variant: 'secondary', ic: 'stetho' }), iconBtn('more', 'Ещё', { variant: 'icon' })];
    else acts = [btn({ label: 'Записать на приём', variant: 'secondary', ic: 'calendar' }), btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' }), iconBtn('more', 'Ещё', { variant: 'icon' })];
    acts = acts.map(a => a.replace('btn btn--icon', 'btn btn--icon btn--bordered'));
  }
  const statusBar = status ? `<div class="entity__status">${status}</div>` : '';
  const alertList = p.alerts && p.alerts.length ? alerts(p.alerts, { muted: variant === 'archived' }) : '';
  return `<section class="${cls.join(' ')}" aria-label="Пациент ${p.name}">
    ${statusBar}
    <div class="entity__row">
      <div class="entity__avatar">${p.photo ? photoImg(p.photo) : icon(sp)}</div>
      <div class="entity__main">
        <div class="entity__title"><h1 class="entity__name">${p.name}</h1>${p.titleBadge || ''}</div>
        <div class="entity__facts">${facts}</div>
        <div class="entity__ids"><span>Карта <b class="num">${p.card}</b></span>${p.chip ? `<span>Чип <b class="num">${p.chip}</b></span>` : '<span>Чип не указан</span>'}${p.extraId || ''}</div>
      </div>
      ${compact ? '' : `<div class="entity__actions">${acts.join('')}</div>`}
    </div>
    ${alertList}
  </section>`;
}

/* ============ Карточка контакта (владелец) ============ */
function ownerCard(o, { finance = 'show', title = 'Владелец', layout = 'card' } = {}) {
  const fin = finance === 'show'
    ? `<div class="contact__row"><div class="balance balance--debt"><div><div class="section-label">Долг</div><div class="balance__sum num">${o.debt}</div><div class="summary__meta">${o.debtNote}</div></div>${btn({ label: 'Принять оплату', variant: 'secondary', size: 'sm', ic: 'wallet' })}</div></div>`
    : finance === 'locked'
      ? `<div class="contact__row">${lockedNote('Баланс скрыт', 'У стажёра нет доступа к финансам. Попросите администратора')}</div>`
      : '';
  return `<section class="panel contact" aria-label="${title}">
    <div class="panel__head"><span class="panel__title">${title}</span>${iconBtn('external', 'Открыть карточку клиента', { size: 'sm' })}</div>
    <div class="contact__row"><div class="contact__person">${ava(o)}<div><div class="contact__name">${o.name}</div><div class="summary__meta">${o.since}</div></div></div></div>
    <div class="contact__row"><span class="contact__phone num">${o.phone}</span>${iconBtn('phone', 'Позвонить', { size: 'sm', variant: 'icon' }).replace('btn--icon', 'btn--icon btn--bordered')}${iconBtn('send', 'Написать в Telegram', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}</div>
    <div class="contact__row"><span class="pref">${icon('send')} Предпочитает <b>&nbsp;${o.pref}</b></span></div>
    <div class="contact__row"><div class="pets"><div class="section-label" style="margin-bottom:4px">Животные владельца</div>${o.pets.map(petRow).join('')}</div></div>
    ${fin}
  </section>`;
}
const petRow = (p) => `<a class="pet${p.current ? ' is-current' : ''}" href="#"${p.current ? ' aria-current="page"' : ''}><span class="pet__ava">${p.photo ? photoImg(p.photo) : icon(p.species)}</span><span class="pet__name">${p.name}<small>${p.sub}</small></span>${p.current ? badge('Открыт', 'primary', true) : icon('chevRight', 'muted')}</a>`;
const lockedNote = (t, d) => `<div class="locked"><span class="locked__icon">${icon('lock')}</span><div><b>${t}</b>${d}</div></div>`;

/* ============ Сводка «Сейчас важно» ============ */
const vaccItem = (ic, name, status) => `<div class="summary__item">${icon(ic, 'muted')}<div><div>${name}</div>${status}</div></div>`;
const SUM_CELLS = {
  next: `<div class="summary__cell"><span class="section-label">Ближайший визит</span><div class="summary__value num">5 декабря, 10:30</div><div class="summary__meta">Кузнецова Е. В. · контроль креатинина</div></div>`,
  vacc: `<div class="summary__cell summary__cell--alert"><span class="section-label">Прививки и обработки</span>
      ${vaccItem('syringe', 'Бешенство', badge('Просрочена с 18.11', 'critical'))}
      ${vaccItem('shield', 'Бравекто', badge('Через 5 дн.', 'warning'))}</div>`,
  rx: `<div class="summary__cell"><span class="section-label">Текущие назначения</span>
      <div class="summary__line"><span>Ипакитине</span><span class="summary__meta num">до 12.12</span></div>
      <div class="summary__line"><span>Ренальная диета</span><span class="summary__meta">постоянно</span></div></div>`,
  dx: `<div class="summary__cell"><span class="section-label">Последний диагноз</span><div class="summary__value">ХБП, 2 стадия по IRIS</div><div class="summary__meta">Стабильно · 12.11.2026, Кузнецова</div></div>`,
  // для администратора
  nextAdmin: `<div class="summary__cell"><span class="section-label">Ближайший визит</span><div class="summary__value num">5 декабря, 10:30</div><div class="summary__meta">Кузнецова Е. В. · каб. 2 · подтверждён в Telegram</div><div style="display:flex;gap:4px;margin-top:4px">${btn({ label: 'Перенести', variant: 'secondary', size: 'sm' })}${btn({ label: 'Отменить', variant: 'text', size: 'sm' })}</div></div>`,
  remind: `<div class="summary__cell summary__cell--alert"><span class="section-label">Напомнить владельцу</span>
      <div class="summary__line"><span>Бешенство</span>${badge('Просрочена 10 дн.', 'critical')}</div>
      <div class="summary__line"><span>Бравекто Плюс</span>${badge('Через 5 дн.', 'warning')}</div>
      <div style="margin-top:4px">${btn({ label: 'Записать на прививку', variant: 'secondary', size: 'sm', ic: 'calendar' })}</div></div>`,
  visits: `<div class="summary__cell"><span class="section-label">Визиты за год</span><div class="summary__value num">6 визитов · 25 600 ₽</div><div class="summary__meta">Последний 12.11.2026 · не пропускал записи</div></div>`,
};
function summary(keys, { layout = '', title = 'Сейчас важно', head = true } = {}) {
  const mod = layout === 'stack' ? ' summary--stack' : keys.length === 3 ? ' summary--3' : '';
  return `<section class="panel" aria-label="${title}">${head ? `<div class="panel__head"><span class="panel__title">${title}</span><span class="summary__meta">на ${TODAY}</span></div>` : ''}<div class="summary${mod}">${keys.map(k => SUM_CELLS[k]).join('')}</div></section>`;
}

/* ============ Вкладки ============ */
const TABS = [
  ['visits', 'История визитов', '6'], ['vacc', 'Прививки и обработки', '1', true],
  ['files', 'Анализы и файлы', '8'], ['weight', 'Вес'], ['notes', 'Заметки', '3'],
];
function tabs(active, { disabled = [], list = TABS } = {}) {
  return `<div class="tabs" role="tablist">${list.map(([k, l, c, al]) => `<button class="tab${k === active ? ' is-active' : ''}${disabled.includes(k) ? ' is-disabled' : ''}" role="tab" aria-selected="${k === active}">${l}${c ? `<span class="tab__count${al ? ' tab__count--alert' : ''}">${c}</span>` : ''}</button>`).join('')}</div>`;
}

/* ============ Элемент таймлайна ============ */
function timelineItem(v, { open = false, role = 'doctor', state = '' } = {}) {
  const d = DOCTORS[v.doc];
  const dot = v.dot === 'critical' ? ' tl__dot--critical' : v.dot === 'muted' ? ' tl__dot--muted' : '';
  const pay = v.paid === 'debt' ? badge(`Долг ${v.debt || '1 850 ₽'}`, 'critical') : badge('Оплачено', 'success');
  const meta = role === 'admin'
    ? `<div class="tl__meta"><span>${icon('user')}${d.name}</span><span>${v.type}</span><span class="num">${icon('receipt')}${v.sum}</span></div>`
    : `<div class="tl__meta"><span>${icon('user')}${d.name}</span><span class="tl__dx">${v.dx}</span></div>
       <div class="chips" style="margin-top:6px">${v.rx.map(r => `<span class="chip">${icon('pill')}<span>${r}</span></span>`).join('')}</div>`;
  const details = open && v.exam ? `<div class="tl__details">
      <div class="tl__full"><div class="section-label">Анамнез</div><p>${v.anamnesis}</p></div>
      <div><div class="section-label">Осмотр</div><p>${v.exam}</p></div>
      ${v.labs ? `<div><div class="section-label">Анализы</div><p>${v.labs}</p></div>` : ''}
      <div><div class="section-label">Назначения</div><ul class="rx">${(v.rxFull || ['Ренальная диета Royal Canin Renal, постоянно', 'Ипакитине 1 г на 5 кг × 2 раза в день с кормом, до 12.12.2026']).map(r => `<li>${r}</li>`).join('')}</ul></div>
      <div><div class="section-label">Рекомендации</div><p>${v.rec}</p></div>
      <div class="tl__full chips">${(v.files || []).map(f => `<span class="chip">${icon('file')}${f}</span>`).join('')}${v.sum ? `<span class="chip">${icon('receipt')}Счёт ${v.sum}</span>` : ''}</div>
    </div>` : '';
  const cls = ['tl', open ? 'is-open' : '', state ? `is-${state}` : ''].filter(Boolean).join(' ');
  return `<li class="${cls}">
    <div class="tl__date num">${v.d.slice(0, 5)}<small>${v.d.slice(6)} · ${v.y}</small></div>
    <div class="tl__rail"><span class="tl__dot${dot}"></span></div>
    <div class="tl__body" tabindex="0" aria-expanded="${open}">
      <div class="tl__head"><span class="tl__reason">${v.reason}</span>${role === 'admin' ? pay : badge(v.type, 'neutral', true)}${icon('chevDown', 'chevron')}</div>
      ${meta}${details}
    </div>
  </li>`;
}
function visitsTab({ role = 'doctor', openFirst = true, filters = true } = {}) {
  const tb = filters ? `<div class="toolbar">
      <span class="select"><span class="muted">Врач:</span> Все ${icon('chevDown')}</span>
      <span class="select"><span class="muted">Тип:</span> Все ${icon('chevDown')}</span>
      <span class="select"><span class="muted">Период:</span> 12 месяцев ${icon('chevDown')}</span>
      <div class="topbar__spacer"></div>
      ${role === 'admin' ? btn({ label: 'Счета и оплаты', variant: 'text', size: 'sm', ic: 'receipt' }) : btn({ label: 'Свернуть все', variant: 'text', size: 'sm' })}
    </div>` : '';
  return `${tb}<ol class="timeline">${VISITS.map((v, i) => timelineItem(v, { open: openFirst && i === 0, role })).join('')}</ol>`;
}

/* ============ Таблица со статусами ============ */
function vaccinesTable({ density = 'normal' } = {}) {
  const rows = VACCINES.map(r => r.group
    ? `<tr class="group-row"><td colspan="5">${r.group}</td></tr>`
    : `<tr class="${r.row ? 'row--' + r.row : ''}">
        <td><div class="cell-main">${r.name}</div><div class="cell-sub">${r.sub}</div></td>
        <td><div class="num">${r.last}</div><div class="cell-sub">${r.doc}</div></td><td class="num">${r.next}</td>
        <td>${badge(r.status[1], r.status[0])}</td>
        <td class="t-right">${r.row === 'critical' ? btn({ label: 'Записать', variant: 'primary', size: 'sm' }) : r.row === 'warning' ? btn({ label: 'Напомнить', variant: 'secondary', size: 'sm', ic: 'send' }) : iconBtn('more', 'Действия', { size: 'sm' })}</td>
      </tr>`).join('');
  return `<table class="table${density === 'compact' ? ' table--compact' : ''}">
    <thead><tr><th style="width:38%">Препарат</th><th>Сделано</th><th>Следующая</th><th>Статус</th><th class="t-right"></th></tr></thead>
    <tbody>${rows}</tbody></table>`;
}
function vaccinesTab({ density = 'normal' } = {}) {
  return `<div class="toolbar">
      <span class="select"><span class="muted">Показать:</span> Все ${icon('chevDown')}</span>
      <div class="segmented" role="group" aria-label="Плотность таблицы"><button class="${density === 'normal' ? 'is-active' : ''}">Обычная</button><button class="${density === 'compact' ? 'is-active' : ''}">Компактная</button></div>
      <div class="topbar__spacer"></div>
      ${btn({ label: 'Добавить запись', variant: 'secondary', size: 'sm', ic: 'plus' })}
    </div>${vaccinesTable({ density })}`;
}

/* ============ Графики ============ */
function weightChart({ w = 860, h = 280, data = WEIGHTS, band = [5.5, 6.5] } = {}) {
  const pad = { l: 40, r: 24, t: 20, b: 32 };
  const min = 5.0, max = 6.6;
  const x = i => pad.l + 28 + (i / (data.length - 1)) * (w - pad.l - pad.r - 56);
  const y = v => pad.t + (1 - (v - min) / (max - min)) * (h - pad.t - pad.b);
  const ticks = [5.0, 5.4, 5.8, 6.2, 6.6];
  const pts = data.map((d, i) => [x(i), y(d.v)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = `${line} L ${pts.at(-1)[0]} ${h - pad.b} L ${pts[0][0]} ${h - pad.b} Z`;
  const fmt = v => v.toFixed(1).replace('.', ',');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Вес Бублика за год: от 5,6 до 6,2 кг">
    <rect class="band" x="${pad.l}" y="${y(band[1])}" width="${w - pad.l - pad.r}" height="${y(band[0]) - y(band[1])}" rx="4"/>
    <text x="${pad.l + 8}" y="${y(band[1]) + 16}" text-anchor="start" style="fill:var(--c-success-text)">Целевой вес 5,5–6,5 кг</text>
    ${ticks.map(t => `<line class="grid" x1="${pad.l}" x2="${w - pad.r}" y1="${y(t)}" y2="${y(t)}"/><text x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end">${fmt(t)}</text>`).join('')}
    <path class="line" d="${line}"/>
    ${pts.map((p, i) => `<circle class="pt${i === pts.length - 1 ? ' pt--last' : ''}" cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 5 : 4}"/>
      <text class="lbl" x="${p[0]}" y="${p[1] - 12}" text-anchor="middle">${fmt(data[i].v)}</text>
      <text x="${p[0]}" y="${h - 10}" text-anchor="middle">${data[i].d.slice(0, 5)}</text>`).join('')}
  </svg>`;
}
function sparkline({ w = 96, h = 28, data = WEIGHTS } = {}) {
  const vs = data.map(d => d.v), mn = Math.min(...vs), mx = Math.max(...vs);
  const pts = vs.map((v, i) => [2 + i * (w - 4) / (vs.length - 1), 2 + (1 - (v - mn) / (mx - mn)) * (h - 4)]);
  return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path class="line" style="fill:none;stroke:var(--c-primary-600);stroke-width:2" d="${pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ')}"/><circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="3" fill="var(--c-primary-600)"/></svg>`;
}
function weightTab() {
  return `<div class="toolbar"><div class="segmented" role="group" aria-label="Период"><button>3 мес.</button><button>6 мес.</button><button class="is-active">Год</button><button>Всё время</button></div>
    <div class="topbar__spacer"></div>${btn({ label: 'Добавить взвешивание', variant: 'secondary', size: 'sm', ic: 'plus' })}</div>
    <div class="chart">${weightChart()}</div>
    <div class="stats">
      <div class="stat"><div class="section-label">Сейчас</div><div class="stat__v num">6,2 кг</div><div class="summary__meta">12.11.2026</div></div>
      <div class="stat"><div class="section-label">С прошлого визита</div><div class="stat__v num">+0,4 кг</div><div class="summary__meta">+7% за 2 месяца</div></div>
      <div class="stat"><div class="section-label">За год</div><div class="stat__v num">+0,6 кг</div><div class="summary__meta">min 5,3 · max 6,2</div></div>
      <div class="stat"><div class="section-label">Оценка упитанности</div><div class="stat__v num">5 из 9</div><div class="summary__meta">Идеальная, BCS</div></div>
    </div>`;
}

/* ============ Пустое состояние, скелетон ============ */
const emptyState = ({ ic = 'stetho', title, text, actions = [], sm = false }) =>
  `<div class="empty${sm ? ' empty--sm' : ''}"><span class="empty__icon">${icon(ic, 'icon--xl')}</span><div class="empty__title">${title}</div><p class="empty__text">${text}</p>${actions.length ? `<div class="empty__actions">${actions.join('')}</div>` : ''}</div>`;
const sk = (cls, style = '') => `<span class="sk ${cls}" style="${style}"></span>`;
function skeletonHeader() {
  return `<section class="entity" aria-busy="true" aria-label="Загрузка карточки"><div class="entity__row">${sk('sk--avatar')}
    <div class="entity__main" style="gap:10px">${sk('sk--title', 'width:180px')}${sk('sk--text', 'width:420px')}${sk('sk--text', 'width:260px')}</div>
    <div class="entity__actions">${sk('sk--btn', 'width:160px')}${sk('sk--btn', 'width:140px')}</div></div>
    <div class="alerts">${sk('sk--pill', 'width:220px')}${sk('sk--pill', 'width:150px')}${sk('sk--pill', 'width:260px')}</div></section>`;
}
const skeletonLines = (n = 3) => Array.from({ length: n }, (_, i) => sk('sk--text', `width:${[70, 90, 55, 80][i % 4]}%;margin-top:10px`)).join('');

/* ============ Экраны ============ */
function patientCard({ role = 'doctor', tab = 'visits', header = {}, patient = BUBLIK, owner = OWNER, finance = 'show', tabContent, sum = ['next', 'vacc', 'rx', 'dx'], summaryBlock }) {
  const content = tabContent || (tab === 'visits' ? visitsTab({ role }) : tab === 'vacc' ? vaccinesTab() : tab === 'weight' ? weightTab() : '');
  return `${crumbs(patient.name)}${entityHeader(patient, { role, ...header })}
    <div class="card-layout">
      <div class="card-layout__main">
        ${summaryBlock !== undefined ? summaryBlock : summary(sum)}
        <section class="panel">${tabs(tab)}${content}</section>
      </div>
      <aside class="card-layout__aside">${ownerCard(owner, { finance })}</aside>
    </div>`;
}

const SCREENS = {
  doctor: () => shell({ role: 'doctor', content: patientCard({}) }),

  admin: () => {
    const strip = `<section class="panel" style="display:grid;grid-template-columns:1.1fr 1fr 1fr;margin-top:16px">
      <div style="padding:16px;border-right:1px solid var(--c-border)"><div class="section-label" style="margin-bottom:8px">Владелец</div>
        <div class="contact__person">${ava(OWNER)}<div><div class="contact__name">${OWNER.name}</div><div class="summary__meta">${OWNER.since}</div></div></div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:12px"><span class="contact__phone num">${OWNER.phone}</span>${iconBtn('phone', 'Позвонить', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}${iconBtn('send', 'Написать в Telegram', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}</div>
        <div class="pref" style="margin-top:8px">${icon('send')} Предпочитает <b>&nbsp;Telegram</b></div></div>
      <div style="padding:16px;border-right:1px solid var(--c-border)"><div class="pets"><div class="section-label" style="margin-bottom:4px">Животные владельца</div>${OWNER.pets.map(petRow).join('')}</div></div>
      <div style="padding:16px;background:var(--c-critical-bg);border-radius:0 12px 12px 0"><div class="section-label" style="color:var(--c-critical-text)">Долг</div>
        <div class="balance__sum num" style="color:var(--c-critical-text);font-size:24px;line-height:32px">${OWNER.debt}</div>
        <div class="summary__meta" style="color:var(--c-critical-text)">${OWNER.debtNote} · счёт № 5531</div>
        <div style="display:flex;gap:8px;margin-top:12px">${btn({ label: 'Принять оплату', variant: 'primary', ic: 'wallet' })}${btn({ label: 'Отправить счёт', variant: 'secondary', ic: 'send' })}</div></div>
    </section>`;
    return shell({ role: 'admin', content: `${crumbs('Бублик')}${entityHeader(BUBLIK, { role: 'admin' })}${strip}
      <div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">
        ${summary(['nextAdmin', 'remind', 'visits'], { title: 'Визиты и напоминания' })}
        <section class="panel">${tabs('visits')}${visitsTab({ role: 'admin', openFirst: false })}</section>
      </div>` });
  },

  vaccines: () => shell({ role: 'doctor', content: patientCard({ tab: 'vacc' }) }),
  weight: () => shell({ role: 'doctor', content: patientCard({ tab: 'weight' }) }),

  drawer: () => {
    const docs = [['Кузнецова Е. В.', 'Терапевт · каб. 2'], ['Орлов Д. С.', 'Хирург · каб. 1'], ['Белова А. И.', 'Дерматолог · каб. 3'], ['Седов П. А.', 'Терапевт · каб. 4']];
    const times = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30'];
    const appts = { '0-0': ['Мурка', 'Кошка · вакцинация', 'done'], '0-1': ['Рекс', 'Собака · осмотр', 'done'], '0-3': ['Бублик', 'Кот · контроль ХБП', 'sel alert'], '0-5': ['Тоша', 'Шпиц · зубы', ''], '0-8': ['Ириска', 'Кошка · УЗИ', ''],
      '1-0': ['Граф', 'Доберман · швы', 'done'], '1-2': ['Пуля', 'Такса · операция', ''], '1-7': ['Ника', 'Кошка · стерилизация', ''],
      '2-1': ['Арчи', 'Лабрадор · зуд', 'done'], '2-4': ['Сёма', 'Кот · дерматит', ''], '2-9': ['Луна', 'Хаски · осмотр', ''],
      '3-2': ['Барсик', 'Кот · рвота', ''], '3-3': ['Ричи', 'Йорк · прививка', ''], '3-6': ['Тайсон', 'Стафф · хромота', 'alert'], '3-10': ['Зефир', 'Кролик · когти', ''] };
    let grid = `<div class="schedule"><div class="schedule__col-head" style="border-left:0"></div>${docs.map(d => `<div class="schedule__col-head">${d[0]}<small>${d[1]}</small></div>`).join('')}`;
    times.forEach((t, r) => { grid += `<div class="schedule__time num">${t}</div>`; docs.forEach((_, c) => { const a = appts[`${c}-${r}`]; grid += `<div class="schedule__slot">${a ? `<div class="appt ${a[2].split(' ').filter(Boolean).map(x => 'appt--' + x).join(' ')}"><b>${a[0]}</b>${a[1]}</div>` : ''}</div>`; }); });
    grid += '</div>';
    const page = `<div style="display:flex;align-items:center;gap:12px;padding:16px 0"><h1 style="font-size:20px;line-height:28px">Расписание</h1>${badge('Сегодня, 28 ноября', 'neutral', true)}<div class="topbar__spacer"></div><div class="segmented"><button class="is-active">День</button><button>Неделя</button></div></div>${grid}`;
    const p = { ...BUBLIK };
    const drawer = `<div class="overlay"></div><aside class="drawer" role="dialog" aria-label="Карточка пациента Бублик">
      <div class="drawer__head"><span class="panel__title">Приём в 10:30 · каб. 2</span>${iconBtn('x', 'Закрыть')}</div>
      <div class="drawer__body">
        ${entityHeader(p, { compact: true })}
        <div class="drawer__section" style="padding:0">${summary(['vacc', 'rx', 'dx'], { layout: 'stack', head: false }).replace('class="panel"', 'class=""')}</div>
        <div class="drawer__section" style="display:flex;align-items:center;gap:12px">${ava(OWNER)}<div style="flex:1"><div style="font-weight:600">Анна Смирнова</div><div class="summary__meta num">+7 912 345-67-89 · Telegram</div></div>${iconBtn('phone', 'Позвонить', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}${iconBtn('send', 'Написать', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}</div>
        <div class="drawer__section drawer__last" style="border-bottom:0"><span class="section-label">Последний визит</span><span class="num">${VISITS[0].d} · ${VISITS[0].reason} · ${DOCTORS[VISITS[0].doc].name}</span></div>
      </div>
      <div class="drawer__foot">${btn({ label: 'Открыть полностью', variant: 'secondary', ic: 'external' })}${btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' })}</div>
    </aside>`;
    return shell({ role: 'doctor', active: 'schedule', content: page }) + drawer;
  },

  new: () => {
    const p = { name: 'Сима', species: 'cat', photo: 'img/sima.jpg', speciesLabel: 'Кошка', breed: 'метис', sex: 'Самка, не стерилизована', age: '3 мес.', born: '≈ 25.08.2026', weight: '1,1 кг', card: '№ 2584', chip: '', alerts: [], titleBadge: badge('Новый пациент', 'info') };
    const owner = { ...OWNER, name: 'Мария Лебедева', ini: 'МЛ', photo: 'img/maria.jpg', phone: '+7 922 610-44-17', pref: 'Звонок', since: 'Новый клиент · сегодня', pets: [{ name: 'Сима', sub: 'Кошка, 3 мес.', species: 'cat', photo: 'img/sima.jpg', current: true }] };
    const noAlerts = `<div class="banner" style="margin-top:0">${icon('info', 'muted')}<span>Аллергии и особенности не указаны. Спросите владельца перед первым приёмом.</span>${btn({ label: 'Добавить предупреждение', variant: 'text', size: 'sm', ic: 'plus' })}</div>`;
    const header = entityHeader(p).replace('</section>', noAlerts + '</section>');
    const empty = emptyState({ title: 'Истории визитов пока нет', text: 'Здесь появятся приёмы, диагнозы и назначения. Начните первый приём или запишите Симу на вакцинацию: котятам первую прививку делают в 8–9 недель.', actions: [btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' }), btn({ label: 'Записать на вакцинацию', variant: 'secondary', ic: 'calendar' })] });
    const sum = `<section class="panel"><div class="panel__head"><span class="panel__title">Сейчас важно</span></div>${emptyState({ ic: 'syringe', sm: true, title: 'Нет данных о прививках', text: 'Если у котёнка есть ветпаспорт, перенесите прививки из него, чтобы клиника напоминала о следующих.', actions: [btn({ label: 'Перенести из паспорта', variant: 'secondary', size: 'sm', ic: 'plus' })] })}</section>`;
    const owBody = ownerCard(owner, { finance: 'hide' });
    return shell({ role: 'doctor', content: `${crumbs('Сима')}${header}<div class="card-layout"><div class="card-layout__main">${sum}<section class="panel">${tabs('visits', { list: TABS.map(t => [t[0], t[1]]) })}${empty}</section></div><aside class="card-layout__aside">${owBody}</aside></div>` });
  },

  active: () => shell({ role: 'doctor', content: patientCard({ header: { variant: 'active', status: `<span class="pulse"></span>На приёме с 10:32 · каб. 2 · Кузнецова Е. В.<span style="margin-left:auto;opacity:.9" class="num">идёт 18 мин</span>` } }) }),

  archive: () => {
    const p = { name: 'Маркиз', species: 'cat', photo: 'img/markiz.jpg', speciesLabel: 'Кот', breed: 'мейн-кун', sex: 'Самец, кастрирован', age: '2011–2026', born: '04.05.2011', weight: '', card: '№ 0388', chip: '643 094 100 087 210',
      alerts: [{ level: 'warning', text: 'Сахарный диабет' }, { level: 'info', text: 'Боялся переносок' }], titleBadge: badge('Архив', 'neutral', true) };
    const status = `${icon('archive')}Карточка в архиве с 14.10.2026. Только просмотр, напоминания отключены`;
    const v = [
      { d: '14.10.2026', y: 'Ср', doc: 'kuz', type: 'Повторный', reason: 'Паллиативный приём', dx: 'Хроническая почечная недостаточность, 4 стадия', dot: 'muted', rx: ['Обезболивание'], sum: '', paid: 'ok' },
      { d: '30.09.2026', y: 'Ср', doc: 'kuz', type: 'Повторный', reason: 'Контроль диабета', dx: 'Сахарный диабет, компенсирован', dot: 'muted', rx: ['Инсулин гларгин 2 ЕД × 2'], sum: '', paid: 'ok' },
      { d: '02.08.2026', y: 'Вс', doc: 'orl', type: 'Первичный', reason: 'Снижение веса, слабость', dx: 'ХПН, 3 стадия', dot: 'muted', rx: ['Инфузионная терапия'], sum: '', paid: 'ok' },
    ];
    const sumBlock = `<section class="panel"><div class="panel__head"><span class="panel__title">Сводка</span></div><div class="summary summary--3">
      <div class="summary__cell"><span class="section-label">Наблюдался в клинике</span><div class="summary__value">11 лет, 64 визита</div><div class="summary__meta">С 2015 по 2026 год</div></div>
      <div class="summary__cell"><span class="section-label">Лечащий врач</span><div class="summary__value">Кузнецова Е. В.</div><div class="summary__meta">Терапевт</div></div>
      <div class="summary__cell"><span class="section-label">Последний диагноз</span><div class="summary__value">ХПН, 4 стадия</div><div class="summary__meta">14.10.2026</div></div></div></section>`;
    const owner = { ...OWNER, name: 'Сергей Волков', ini: 'СВ', photo: 'img/volkov.jpg', phone: '+7 950 228-31-05', pref: 'Звонок', since: 'Клиент с 2015 года', pets: [{ name: 'Маркиз', sub: 'Кот, архив', species: 'cat', photo: 'img/markiz.jpg', current: true }] };
    const tl = `<ol class="timeline" style="padding-top:12px">${v.map(x => timelineItem(x)).join('')}</ol>`;
    return shell({ role: 'doctor', content: `${crumbs('Маркиз')}${entityHeader(p, { variant: 'archived', status })}<div class="card-layout"><div class="card-layout__main">${sumBlock}<section class="panel">${tabs('visits', { list: [['visits', 'История визитов', '64'], ['vacc', 'Прививки и обработки'], ['files', 'Анализы и файлы', '41'], ['weight', 'Вес'], ['notes', 'Заметки', '5']] })}${tl}</section></div><aside class="card-layout__aside">${ownerCard(owner, { finance: 'hide' }).replace(/btn--bordered/g, 'btn--bordered is-disabled').replace('Предпочитает', 'Предпочитал(а)').replace(/Предпочитал\(а\)/, 'Связь:')}</aside></div>` });
  },

  loading: () => {
    const sumSk = `<section class="panel"><div class="panel__head">${sk('sk--text', 'width:120px')}</div><div class="summary">${[0, 1, 2, 3].map(() => `<div class="summary__cell">${sk('sk--text', 'width:60%')}${sk('sk--text', 'width:90%;height:16px')}${sk('sk--text', 'width:70%')}</div>`).join('')}</div></section>`;
    const tl = `<ol class="timeline" style="padding-top:12px">${[0, 1, 2, 3].map(() => `<li class="tl"><div class="tl__date" style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">${sk('sk--text', 'width:44px')}${sk('sk--text', 'width:60px')}</div><div class="tl__rail"><span class="tl__dot tl__dot--muted"></span></div><div class="tl__body">${sk('sk--text', 'width:40%;height:16px')}${skeletonLines(2)}</div></li>`).join('')}</ol>`;
    const own = `<section class="panel"><div class="panel__head">${sk('sk--text', 'width:80px')}</div><div class="contact__row" style="gap:12px">${sk('sk--circle')}<div style="flex:1">${sk('sk--text', 'width:70%')}${sk('sk--text', 'width:50%;margin-top:8px')}</div></div><div class="contact__row">${sk('sk--text', 'width:60%')}</div><div class="contact__row" style="flex-direction:column;align-items:stretch;gap:8px">${sk('sk--pill', 'height:44px')}${sk('sk--pill', 'height:44px')}</div></section>`;
    return shell({ role: 'doctor', content: `${crumbs('Загрузка…')}${skeletonHeader()}<div class="card-layout"><div class="card-layout__main">${sumSk}<section class="panel">${tabs('visits', { list: TABS.map(t => [t[0], t[1]]) })}${tl}</section></div><aside class="card-layout__aside">${own}</aside></div>` });
  },

  noaccess: () => {
    const locked = `<div class="toolbar" style="padding-bottom:0"></div>${emptyState({ ic: 'lock', title: 'Нет доступа к счетам и оплатам', text: 'Раздел видят врачи и администраторы. Если он нужен для работы, попросите администратора клиники выдать доступ «Финансы: просмотр».', actions: [btn({ label: 'Запросить доступ', variant: 'secondary', ic: 'send' })] })}`;
    const list = [['visits', 'Визиты', '6'], ['vacc', 'Прививки', '1', true], ['files', 'Файлы', '8'], ['weight', 'Вес'], ['pay', 'Счета и оплаты'], ['notes', 'Заметки', '3']];
    const content = `${crumbs('Бублик')}${entityHeader(BUBLIK, { role: 'doctor', actions: [btn({ label: 'Записать на приём', variant: 'secondary', ic: 'calendar' }), btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' }), iconBtn('more', 'Ещё', { variant: 'icon' }).replace('btn--icon', 'btn--icon btn--bordered')] })}
      <div class="card-layout"><div class="card-layout__main">${summary(['next', 'vacc', 'rx', 'dx'])}<section class="panel">${tabs('pay', { list })}${locked}</section></div>
      <aside class="card-layout__aside">${ownerCard(OWNER, { finance: 'locked' })}</aside></div>`;
    return shell({ role: 'intern', content, financeLocked: true });
  },

  tablet: () => {
    const ownerRow = `<section class="panel" style="display:flex;align-items:center;gap:12px;padding:12px 16px">${ava(OWNER)}<div style="flex:1;min-width:0"><div style="font-weight:600">Анна Смирнова</div><div class="summary__meta num">+7 912 345-67-89 · предпочитает Telegram</div></div>
      ${iconBtn('phone', 'Позвонить').replace('btn--icon', 'btn--icon btn--bordered')}${iconBtn('send', 'Написать в Telegram').replace('btn--icon', 'btn--icon btn--bordered')}
      <span style="width:1px;align-self:stretch;background:var(--c-border)"></span>
      <a class="pet" href="#" style="border:0;padding:0 4px"><span class="pet__ava">${photoImg('img/laima.jpg')}</span><span class="pet__name">Лайма<small>Собака, бигль</small></span></a>
      <span style="width:1px;align-self:stretch;background:var(--c-border)"></span>
      <div><div class="section-label">Долг</div><div class="num" style="font-weight:700;color:var(--c-critical-text)">1 850 ₽</div></div></section>`;
    const sumT = summary(['next', 'vacc', 'rx', 'dx']).replace('class="summary"', 'class="summary" style="grid-template-columns:1fr 1fr"').replace(/summary__cell"/g, 'summary__cell" style="border-top:1px solid var(--c-border)"');
    const header = entityHeader(BUBLIK, { actions: [btn({ label: 'Записать', variant: 'secondary', ic: 'calendar' }), btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' }), iconBtn('more', 'Ещё').replace('btn--icon', 'btn--icon btn--bordered')] });
    return shell({ role: 'doctor', collapsed: true, content: `${crumbs('Бублик')}${header}<div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">${ownerRow}${sumT}<section class="panel">${tabs('visits')}${visitsTab({ openFirst: true })}</section></div>` });
  },

  kit: () => kitPage(),
};

/* ============ Витрина компонентов ============ */
function kitPage() {
  const states = ['default', 'hover', 'focus', 'disabled'];
  const stHead = `<span></span>${states.map(s => `<span class="kit__label">${s}</span>`).join('')}`;
  const row = (label, fn) => `<span class="kit__label">${label}</span>${states.map(s => `<div>${fn(s === 'default' ? '' : s)}</div>`).join('')}`;
  const sw = (n, v) => `<div class="swatch"><i style="background:var(${v})"></i><span><b>${n}</b><br><span class="muted">${v}</span></span></div>`;
  const tlStates = ['', 'hover', 'focus'].map(s => `<div><div class="kit__label" style="margin-bottom:8px">${s || 'default'}</div><ol class="timeline" style="padding:0;width:560px">${timelineItem(VISITS[2], { state: s })}</ol></div>`).join('');
  return `<div class="kit">
  <div><h1 style="font-size:28px;line-height:36px">ВетПанель · компоненты</h1><p class="secondary" style="margin-top:4px">Все экраны карточки собраны из этих компонентов. Цвета, отступы, радиусы и типографика берутся только из токенов.</p></div>

  <section class="kit__section"><h2 class="kit__title">Токены</h2><p class="kit__desc">Основной цвет бирюзовый, чтобы не спорить с красным «критично» и жёлтым «внимание». Текстовые пары проходят WCAG AA: основной текст 16,5:1, вторичный 6,9:1, приглушённый 4,9:1, бирюзовый на белом 5,5:1.</p>
    <div class="kit__row">${sw('Primary 600', '--c-primary-600')}${sw('Primary 700', '--c-primary-700')}${sw('Primary 50', '--c-primary-50')}${sw('Text', '--c-text')}${sw('Text secondary', '--c-text-secondary')}${sw('Border', '--c-border')}${sw('Bg', '--c-bg')}</div>
    <div class="kit__row" style="margin-top:16px">${sw('Critical', '--c-critical-solid')}${sw('Critical bg', '--c-critical-bg')}${sw('Warning icon', '--c-warning-icon')}${sw('Warning bg', '--c-warning-bg')}${sw('Info icon', '--c-info-icon')}${sw('Info bg', '--c-info-bg')}${sw('Success', '--c-success-icon')}</div>
    <div class="kit__row" style="margin-top:24px;align-items:flex-end;gap:24px">
      ${[4, 8, 12, 16, 24, 32, 48].map(s => `<div class="kit__item" style="align-items:center"><i style="display:block;width:${s}px;height:${s}px;background:var(--c-primary-200);border-radius:2px"></i><span class="muted num" style="font-size:12px">${s}</span></div>`).join('')}
      <span style="width:24px"></span>
      ${[['sm', 4], ['md', 6], ['lg', 8], ['xl', 12]].map(([n, r]) => `<div class="kit__item" style="align-items:center"><i style="display:block;width:48px;height:48px;border:2px solid var(--c-primary-600);border-radius:${r}px"></i><span class="muted" style="font-size:12px">r-${n} ${r}</span></div>`).join('')}
      <span style="width:24px"></span>
      <div><div style="font-size:24px;line-height:32px;font-weight:700">Бублик 24/32</div><div style="font-size:16px;line-height:24px;font-weight:600">Заголовок 16/24</div><div>Основной 14/20</div><div style="font-size:13px;line-height:18px" class="secondary">Мелкий 13/18</div><div class="section-label">Подпись 12/16</div></div>
    </div></section>

  <section class="kit__section"><h2 class="kit__title">Кнопки</h2><p class="kit__desc">Основная, вторичная, текстовая, иконка. Два размера: 36 и 28 px. Фокус видимым кольцом 2 px с отступом, чтобы администратор видел, где он, при работе с клавиатуры.</p>
    <div class="kit__grid">${stHead}
      ${row('Основная', s => btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho', state: s }))}
      ${row('Вторичная', s => btn({ label: 'Записать на приём', variant: 'secondary', ic: 'calendar', state: s }))}
      ${row('Текстовая', s => btn({ label: 'Свернуть все', variant: 'text', state: s }))}
      ${row('Иконка', s => iconBtn('phone', 'Позвонить', { state: s }).replace('btn--icon', 'btn--icon btn--bordered') + ' ' + iconBtn('more', 'Ещё', { state: s }))}
      ${row('Малая 28', s => btn({ label: 'Принять оплату', variant: 'secondary', size: 'sm', ic: 'wallet', state: s }))}
    </div></section>

  <section class="kit__section"><h2 class="kit__title">Плашка предупреждения</h2><p class="kit__desc">Три уровня отличаются не только цветом, но и формой иконки: восьмиугольник, треугольник, круг. «Критично» единственная залитая плашка на экране. В архиве все уровни становятся нейтральными.</p>
    <div class="kit__row">${alertChip({ level: 'critical', text: 'Аллергия на пенициллин' })}${alertChip({ level: 'warning', text: 'ХБП 2 стадии' })}${alertChip({ level: 'info', text: 'Стрессует, нужен второй ассистент' })}</div>
    <div class="kit__row" style="margin-top:12px">${alertChip({ level: 'critical', text: 'Агрессивен, нужен намордник' })}${alertChip({ level: 'warning', text: 'Сахарный диабет' }, { muted: true })}${alertChip({ level: 'info', text: 'Боялся переносок' }, { muted: true })}<span class="muted" style="align-self:center;font-size:12px">← архив</span></div></section>

  <section class="kit__section"><h2 class="kit__title">Бейдж статуса</h2><p class="kit__desc">Точка плюс текст. Статус всегда назван словами, цвет только усиливает.</p>
    <div class="kit__row">${badge('Действует', 'success')}${badge('Через 5 дней', 'warning')}${badge('Просрочена на 10 дней', 'critical')}${badge('Подтверждён', 'info')}${badge('Отменён', 'neutral')}${badge('Новый пациент', 'info')}${badge('Повторный', 'neutral', true)}${badge('Открыт', 'primary', true)}${badge('Архив', 'neutral', true)}</div></section>

  <section class="kit__section"><h2 class="kit__title">Вкладки</h2><p class="kit__desc">Счётчик на вкладке с проблемой окрашен: видно, что в «Прививках» есть просрочка, не открывая её.</p>
    <div style="max-width:820px;border:1px solid var(--c-border);border-radius:8px">${tabs('visits').replace('>Анализы и файлы', ' is-hover">Анализы и файлы').replace('class="tab" role="tab" aria-selected="false">Вес', 'class="tab is-focus" role="tab" aria-selected="false">Вес').replace('class="tab" role="tab" aria-selected="false">Заметки', 'class="tab is-disabled" role="tab" aria-selected="false">Заметки')}</div>
    <p class="muted" style="font-size:12px;margin-top:8px">Слева направо: active, default, hover, focus, disabled</p></section>

  <section class="kit__section"><h2 class="kit__title">Шапка сущности</h2><p class="kit__desc">Один компонент, четыре варианта: обычная, на приёме, архив, компактная для боковой панели.</p>
    <div style="display:flex;flex-direction:column;gap:16px;max-width:1100px">
      ${entityHeader(BUBLIK).replace('class="entity"', 'class="entity" style="position:static"')}
      ${entityHeader(BUBLIK, { variant: 'active', status: '<span class="pulse"></span>На приёме с 10:32 · каб. 2' }).replace('class="entity entity--active"', 'class="entity entity--active" style="position:static"')}
      ${entityHeader({ ...BUBLIK, name: 'Маркиз', photo: 'img/markiz.jpg', breed: 'мейн-кун', age: '2011–2026', weight: '', chip: '643 094 100 087 210', card: '№ 0388', alerts: [{ level: 'warning', text: 'Сахарный диабет' }, { level: 'info', text: 'Боялся переносок' }], titleBadge: badge('Архив', 'neutral', true) }, { variant: 'archived', status: icon('archive') + 'Карточка в архиве с 14.10.2026. Только просмотр, напоминания отключены' }).replace('class="entity entity--archived"', 'class="entity entity--archived" style="position:static"')}
      <div style="width:420px;border:1px solid var(--c-border);border-radius:12px;overflow:hidden">${entityHeader(BUBLIK, { compact: true })}</div>
    </div></section>

  <section class="kit__section"><h2 class="kit__title">Карточка контакта</h2><p class="kit__desc">Варианты финансового блока: долг, нет прав, скрыт.</p>
    <div class="kit__row">${['show', 'locked', 'hide'].map(f => `<div style="width:340px">${ownerCard(OWNER, { finance: f })}</div>`).join('')}</div></section>

  <section class="kit__section"><h2 class="kit__title">Элемент таймлайна</h2><p class="kit__desc">Свёрнутый: причина, врач, диагноз, назначения. Раскрытый: анамнез, осмотр, анализы, рекомендации, файлы. Красная точка отмечает визит, где выявлена аллергия.</p>
    <div class="kit__row">${tlStates}</div>
    <div class="kit__label" style="margin:16px 0 8px">open · admin</div>
    <div class="kit__row"><ol class="timeline" style="padding:0;width:760px">${timelineItem(VISITS[0], { open: true })}</ol><ol class="timeline" style="padding:0;width:520px">${timelineItem(VISITS[0], { role: 'admin' })}${timelineItem(VISITS[1], { role: 'admin' })}</ol></div></section>

  <section class="kit__section"><h2 class="kit__title">Таблица со статусами</h2><p class="kit__desc">Обычная плотность: строка 44 px, подписи под названием. Компактная: 32 px, подписи скрыты. Проблемная строка подсвечена полосой слева и фоном.</p>
    <div class="kit__row"><div style="width:820px;border:1px solid var(--c-border);border-radius:8px;overflow:hidden"><div class="toolbar kit__label">Обычная</div>${vaccinesTable()}</div>
    <div style="width:820px;border:1px solid var(--c-border);border-radius:8px;overflow:hidden"><div class="toolbar kit__label">Компактная</div>${vaccinesTable({ density: 'compact' })}</div></div></section>

  <section class="kit__section"><h2 class="kit__title">Графики</h2><p class="kit__desc">Линейный график веса с целевым коридором и мини-график для сводок и списков.</p>
    <div class="kit__row" style="align-items:center"><div class="chart" style="width:640px;border:1px solid var(--c-border);border-radius:8px">${weightChart({ w: 600, h: 220 })}</div>
    <div class="kit__item"><span class="kit__label">Мини-график</span><div style="display:flex;align-items:center;gap:12px"><b class="num">6,2 кг</b>${sparkline()}</div></div></div></section>

  <section class="kit__section"><h2 class="kit__title">Пустое состояние и скелетон</h2>
    <div class="kit__row"><div class="panel" style="width:520px">${emptyState({ title: 'Истории визитов пока нет', text: 'Здесь появятся приёмы, диагнозы и назначения.', actions: [btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' })] })}</div>
    <div class="panel" style="width:360px">${emptyState({ ic: 'lock', sm: true, title: 'Нет доступа', text: 'Раздел доступен врачам и администраторам.' })}</div>
    <div class="panel" style="width:420px;padding:16px">${sk('sk--title', 'width:50%')}${skeletonLines(4)}<div style="display:flex;gap:8px;margin-top:16px">${sk('sk--pill', 'width:120px')}${sk('sk--pill', 'width:90px')}</div></div></div></section>

  <section class="kit__section"><h2 class="kit__title">Боковая панель</h2><p class="kit__desc">420 px поверх расписания. Шапка с контекстом приёма, компактная карточка, внизу два действия. Закрывается по Esc и клику по затемнению.</p>
    <div style="position:relative;width:420px;height:300px;border:1px solid var(--c-border);border-radius:12px;overflow:hidden;box-shadow:var(--shadow-lg)">
      <div class="drawer__head"><span class="panel__title">Приём в 10:30 · каб. 2</span>${iconBtn('x', 'Закрыть')}</div>
      <div style="padding:16px">${skeletonLines(4)}</div>
      <div class="drawer__foot" style="position:absolute;left:0;right:0;bottom:0">${btn({ label: 'Открыть полностью', variant: 'secondary', ic: 'external' })}${btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' })}</div>
    </div></section>
</div>`;
}

/* ============ Запуск ============ */
if (!window.VET_PROTO) {
const s = new URLSearchParams(location.search).get('s') || 'doctor';
document.getElementById('root').innerHTML = (SCREENS[s] || SCREENS.doctor)();
document.title = 'ВетПанель · ' + s;
}

/* Показать только часть витрины: ?s=kit&only=1,2,3 */
(function () {
  if (window.VET_PROTO) return;
  const only = new URLSearchParams(location.search).get('only');
  if (!only) return;
  const keep = only.split(',').map(Number);
  const kit = document.querySelector('.kit');
  kit.firstElementChild.style.display = 'none';
  kit.querySelectorAll('.kit__section').forEach((el, i) => { if (!keep.includes(i)) el.style.display = 'none'; });
})();
