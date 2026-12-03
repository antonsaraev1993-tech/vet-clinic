/* ВетПанель · интерактивный прототип.
   Экраны собираются теми же компонентами, что и макеты (app.js), поверх добавлены состояние,
   два сценария (врач и администратор) и подсказки. app.js должен быть подключён раньше. */

/* ============ Данные прототипа ============ */
// Подробности для визитов, у которых в макетах были только свёрнутые строки
Object.assign(VISITS[0], { debt: '1 850 ₽', debtNum: 1850 });
Object.assign(VISITS[1], { anamnesis: 'Плановая вакцинация. Жалоб нет, аппетит хороший.', exam: 'T 38,2 °C · вес 5,8 кг · клинически здоров',
  rxFull: ['Nobivac Tricat Trio, подкожно', 'Бравекто Плюс на холку, следующая обработка 03.12.2026'], rec: 'Следующая обработка от паразитов через 3 месяца.' });
Object.assign(VISITS[2], { anamnesis: 'Два дня рвота и отказ от корма. Воду пьёт. Новый корм не давали.', exam: 'T 38,9 °C · вес 5,3 кг · живот болезненный в эпигастрии, обезвоживание 5%',
  rxFull: ['Серения 1 мг/кг подкожно, 3 дня', 'Hill’s Gastrointestinal, 7 дней'], rec: 'Кормить часто и понемногу. Если рвота вернётся, приехать на УЗИ.' });
Object.assign(VISITS[3], { anamnesis: 'На ренальной диете месяц, ест охотно. Жажда уменьшилась.', exam: 'T 38,3 °C · вес 5,5 кг · обезвоживания нет',
  labs: 'Креатинин 214 мкмоль/л · SDMA 18 мкг/дл', rxFull: ['Ренальная диета, постоянно'], rec: 'Контроль анализов через 3–6 месяцев.' });
Object.assign(VISITS[4], { anamnesis: 'Месяц много пьёт и часто ходит в лоток. Похудел.', exam: 'T 38,4 °C · вес 5,4 кг · почки уменьшены при пальпации',
  labs: 'Креатинин 231 мкмоль/л · SDMA 21 мкг/дл · удельный вес мочи 1,018', rxFull: ['Ренальная диета', 'Контроль через месяц'], rec: 'Перевести на ренальный корм за 7–10 дней.', files: ['Биохимия 22.04.pdf', 'Анализ мочи 22.04.pdf'] });
Object.assign(VISITS[5], { anamnesis: 'Неделю назад подрался с котом во дворе. Припухлость на шее, вялый.', exam: 'T 39,6 °C · абсцесс 2 см в области шеи слева',
  rxFull: ['Вскрытие и санация абсцесса', 'Амоксициллин отменён после реакции: отёк морды, крапивница', 'Доксициклин 5 мг/кг × 2 р/д, 7 дней'], rec: 'В карту внесена аллергия на пенициллины.' });

const ORIG = JSON.parse(JSON.stringify({ VISITS, VACCINES, OWNER }));
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const rub = n => n.toLocaleString('ru-RU') + ' ₽';

const DRUGS = [
  { id: 'ipak', name: 'Ипакитине', short: 'Ипакитине до 12.01.2027', full: 'Ипакитине 1 г на 5 кг × 2 раза в день с кормом, до 12.01.2027', until: 'до 12.01' },
  { id: 'diet', name: 'Ренальная диета', short: 'Ренальная диета, постоянно', full: 'Ренальная диета Royal Canin Renal, постоянно', until: 'постоянно' },
  { id: 'semintra', name: 'Семинтра', short: 'Семинтра 1 мг/кг × 1 р/д', full: 'Семинтра 1 мг/кг 1 раз в день, контроль давления через 2 недели', until: 'до 12.12' },
  { id: 'amox', name: 'Амоксиклав', short: 'Амоксиклав 12,5 мг/кг × 2 р/д', full: 'Амоксиклав 12,5 мг/кг × 2 раза в день, 7 дней', until: '7 дней', penicillin: true },
  { id: 'doxy', name: 'Доксициклин', short: 'Доксициклин 5 мг/кг × 2 р/д', full: 'Доксициклин 5 мг/кг × 2 раза в день, 7 дней', until: '7 дней' },
];
const DX = ['ХБП, 2 стадия по IRIS. Стабильно', 'ХБП, 2 стадия. Ухудшение', 'ХБП, 3 стадия по IRIS'];
const TPL = {
  anamnesis: 'Аппетит хороший, пьёт умеренно. На ренальной диете, Ипакитине даёт по схеме. Рвоты нет.',
  exam: 'T 38,3 °C · ЧСС 176 · вес 6,2 кг · слизистые розовые, обезвоживания нет · давление 150/90',
};

const BOOK = {
  services: ['Вакцинация от бешенства', 'Приём терапевта', 'Обработка от паразитов'],
  doctors: [['Орлов Д. С.', 'Хирург · каб. 1'], ['Кузнецова Е. В.', 'Терапевт · каб. 2'], ['Седов П. А.', 'Терапевт · каб. 4']],
  days: [['2026-11-29', 'Вс', 29, 10], ['2026-11-30', 'Пн', 30, 10], ['2026-12-01', 'Вт', 1, 11], ['2026-12-02', 'Ср', 2, 11], ['2026-12-03', 'Чт', 3, 11]],
  times: Array.from({ length: 18 }, (_, i) => `${String(9 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`),
};
const busy = (doc, day, time) => { let h = 0; for (const c of doc + day + time) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 5 < 2; };

const SEARCH = [
  { name: 'Бублик', sub: 'Кот, британский · Анна Смирнова · +7 912 345-67-89', species: 'cat', photo: 'img/bublik.jpg', id: 'bublik' },
  { name: 'Лайма', sub: 'Собака, бигль · Анна Смирнова · +7 912 345-67-89', species: 'dog', photo: 'img/laima.jpg' },
  { name: 'Мурка', sub: 'Кошка, метис · Ирина Белова · +7 908 112-40-71', species: 'cat', photo: 'img/murka.jpg' },
  { name: 'Рекс', sub: 'Собака, овчарка · Павел Гусев · +7 919 300-15-62', species: 'dog', photo: 'img/rex.jpg' },
  { name: 'Тоша', sub: 'Собака, шпиц · Наталья Ким · +7 932 774-08-19', species: 'dog', photo: 'img/tosha.jpg' },
  { name: 'Барсик', sub: 'Кот, сиамский · Олег Седых · +7 951 640-27-33', species: 'cat', photo: 'img/barsik.jpg' },
];

/* ============ Состояние ============ */
let P;
function reset(role = 'doctor') {
  VISITS.splice(0, VISITS.length, ...JSON.parse(JSON.stringify(ORIG.VISITS)));
  VACCINES.splice(0, VACCINES.length, ...JSON.parse(JSON.stringify(ORIG.VACCINES)));
  Object.assign(OWNER, JSON.parse(JSON.stringify(ORIG.OWNER)));
  P = {
    role, screen: 'schedule', drawer: false, modal: null, tab: 'visits', density: 'normal', open: new Set(),
    visit: null, flags: {}, guideOpen: P ? P.guideOpen : true, query: '',
    appts: [{ date: '2026-12-05', time: '10:30', doc: 'Кузнецова Е. В.', cab: 'каб. 2', what: 'контроль креатинина', note: 'подтверждён в Telegram' }],
    rx: [{ name: 'Ипакитине', until: 'до 12.12' }, { name: 'Ренальная диета', until: 'постоянно' }],
    lastDx: { dx: 'ХБП, 2 стадия по IRIS', meta: 'Стабильно · 12.11.2026, Кузнецова' },
  };
}

const debtNum = () => VISITS.filter(v => v.paid === 'debt').reduce((s, v) => s + (v.debtNum || 0), 0);
const rabies = () => VACCINES.find(v => v.name === 'Nobivac Rabies');
const bravecto = () => VACCINES.find(v => v.name === 'Бравекто Плюс');
const dayLabel = (iso, time) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]}, ${time}`; };
const ddmm = iso => iso.slice(8, 10) + '.' + iso.slice(5, 7);
const nearest = () => [...P.appts].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
const ab = (act, o) => btn(o).replace('<button ', `<button data-act="${act}" `);

/* ============ Динамические ячейки сводки ============ */
function updateData() {
  const n = nearest(), r = rabies(), b = bravecto(), debt = debtNum();
  OWNER.debt = rub(debt);
  OWNER.debtNote = VISITS.filter(v => v.paid === 'debt').length > 1 ? 'Счета от 12.11 и 28.11.2026' : VISITS[0].isNew ? 'Приём 28.11.2026' : 'Анализы от 12.11.2026';
  const rabLine = r.row === 'critical' ? badge('Просрочена', 'critical') : r.booked ? badge(`Записан ${ddmm(r.booked)}`, 'info') : badge('Сделана', 'success');
  const brvLine = P.flags.reminded ? badge('Напомнили', 'success') : badge('Через 5 дн.', 'warning');
  SUM_CELLS.next = `<div class="summary__cell"><span class="section-label">Ближайший визит</span><div class="summary__value num">${dayLabel(n.date, n.time)}</div><div class="summary__meta">${n.doc} · ${n.what}</div></div>`;
  SUM_CELLS.vacc = `<div class="summary__cell${r.row === 'critical' ? ' summary__cell--alert' : ''}"><span class="section-label">Прививки и обработки</span>
      ${vaccItem('syringe', 'Бешенство', r.row === 'critical' ? badge('Просрочена с 18.11', 'critical') : rabLine)}
      ${vaccItem('shield', 'Бравекто', brvLine)}</div>`;
  SUM_CELLS.rx = `<div class="summary__cell"><span class="section-label">Текущие назначения</span>${P.rx.map(x => `<div class="summary__line"><span>${x.name}</span><span class="summary__meta num">${x.until}</span></div>`).join('')}</div>`;
  SUM_CELLS.dx = `<div class="summary__cell"><span class="section-label">Последний диагноз</span><div class="summary__value">${P.lastDx.dx}</div><div class="summary__meta">${P.lastDx.meta}</div></div>`;
  SUM_CELLS.nextAdmin = `<div class="summary__cell"><span class="section-label">Ближайший визит</span><div class="summary__value num">${dayLabel(n.date, n.time)}</div><div class="summary__meta">${n.doc} · ${n.cab} · ${n.note}</div><div style="display:flex;gap:4px;margin-top:4px">${btn({ label: 'Перенести', variant: 'secondary', size: 'sm' })}${btn({ label: 'Отменить', variant: 'text', size: 'sm' })}</div></div>`;
  const needs = r.row === 'critical' || !P.flags.reminded;
  SUM_CELLS.remind = `<div class="summary__cell${r.row === 'critical' ? ' summary__cell--alert' : ''}"><span class="section-label">${needs ? 'Напомнить владельцу' : 'Напоминания'}</span>
      <div class="summary__line"><span>Бешенство</span>${r.row === 'critical' ? badge('Просрочена 10 дн.', 'critical') : rabLine}</div>
      <div class="summary__line"><span>Бравекто Плюс</span>${P.flags.reminded ? badge('Напомнили', 'success') : `<span style="display:inline-flex;gap:4px;align-items:center">${ab('remind', { label: 'Напомнить', variant: 'text', size: 'sm', ic: 'send' })}${badge('Через 5 дн.', 'warning')}</span>`}</div>
      ${r.row === 'critical' ? `<div style="margin-top:4px">${btn({ label: 'Записать на прививку', variant: 'secondary', size: 'sm', ic: 'calendar' })}</div>` : ''}</div>`;
  const total = VISITS.reduce((s, v) => s + (parseInt(String(v.sum).replace(/\D/g, '')) || 0), 0);
  SUM_CELLS.visits = `<div class="summary__cell"><span class="section-label">Визиты за год</span><div class="summary__value num">${VISITS.length} визитов · ${rub(total)}</div><div class="summary__meta">Последний ${VISITS[0].d} · не пропускал записи</div></div>`;
  TABS[0][2] = String(VISITS.length);
  const overdue = VACCINES.filter(v => v.row === 'critical').length;
  TABS[1][2] = overdue ? String(overdue) : undefined; TABS[1][3] = !!overdue;
}

/* ============ Экраны ============ */
function scheduleScreen() {
  const docs = [['Кузнецова Е. В.', 'Терапевт · каб. 2'], ['Орлов Д. С.', 'Хирург · каб. 1'], ['Белова А. И.', 'Дерматолог · каб. 3'], ['Седов П. А.', 'Терапевт · каб. 4']];
  const times = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30'];
  const bDone = P.flags.finished;
  const appts = { '0-0': ['Мурка', 'Кошка · вакцинация', 'done'], '0-1': ['Рекс', 'Собака · осмотр', 'done'], '0-3': ['Бублик', bDone ? 'Кот · приём завершён' : 'Кот · контроль ХБП', bDone ? 'done' : 'sel alert'], '0-5': ['Тоша', 'Шпиц · зубы', ''], '0-8': ['Ириска', 'Кошка · УЗИ', ''],
    '1-0': ['Граф', 'Доберман · швы', 'done'], '1-2': ['Пуля', 'Такса · операция', ''], '1-7': ['Ника', 'Кошка · стерилизация', ''],
    '2-1': ['Арчи', 'Лабрадор · зуд', 'done'], '2-4': ['Сёма', 'Кот · дерматит', ''], '2-9': ['Луна', 'Хаски · осмотр', ''],
    '3-2': ['Барсик', 'Кот · рвота', ''], '3-3': ['Ричи', 'Йорк · прививка', ''], '3-6': ['Тайсон', 'Стафф · хромота', 'alert'], '3-10': ['Зефир', 'Кролик · когти', ''] };
  let grid = `<div class="schedule"><div class="schedule__col-head" style="border-left:0"></div>${docs.map(d => `<div class="schedule__col-head">${d[0]}<small>${d[1]}</small></div>`).join('')}`;
  times.forEach((t, r) => {
    grid += `<div class="schedule__time num">${t}</div>`;
    docs.forEach((_, c) => {
      const a = appts[`${c}-${r}`];
      const act = a ? (a[0] === 'Бублик' ? 'open-appt' : 'other-appt') : '';
      grid += `<div class="schedule__slot">${a ? `<button type="button" data-act="${act}" class="appt ${a[2].split(' ').filter(Boolean).map(x => 'appt--' + x).join(' ')}"${a[0] === 'Бублик' ? ' title="Аллергия на пенициллин"' : ''}><b>${a[0]}</b>${a[1]}</button>` : ''}</div>`;
    });
  });
  grid += '</div>';
  const page = `<div style="display:flex;align-items:center;gap:12px;padding:16px 0"><h1 style="font-size:20px;line-height:28px">Расписание</h1>${badge('Сегодня, 28 ноября', 'neutral', true)}<div class="topbar__spacer"></div><div class="segmented"><button class="is-active">День</button><button>Неделя</button></div></div>${grid}`;
  return shell({ role: P.role, active: 'schedule', content: page }) + (P.drawer ? drawer() : '');
}

function drawer() {
  return `<div class="overlay" data-act="close"></div><aside class="drawer" role="dialog" aria-label="Карточка пациента Бублик">
    <div class="drawer__head"><span class="panel__title">Приём в 10:30 · каб. 2</span>${iconBtn('x', 'Закрыть')}</div>
    <div class="drawer__body">
      ${entityHeader(BUBLIK, { compact: true })}
      <div class="drawer__section" style="padding:0">${summary(['vacc', 'rx', 'dx'], { layout: 'stack', head: false }).replace('class="panel"', 'class=""')}</div>
      <div class="drawer__section" style="display:flex;align-items:center;gap:12px">${ava(OWNER)}<div style="flex:1"><div style="font-weight:600">Анна Смирнова</div><div class="summary__meta num">+7 912 345-67-89 · Telegram</div></div>${iconBtn('phone', 'Позвонить', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}${iconBtn('send', 'Написать в Telegram', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}</div>
      <div class="drawer__section drawer__last" style="border-bottom:0"><span class="section-label">Последний визит</span><span class="num">${VISITS[0].d} · ${VISITS[0].reason} · ${DOCTORS[VISITS[0].doc].name}</span></div>
    </div>
    <div class="drawer__foot">${btn({ label: 'Открыть полностью', variant: 'secondary', ic: 'external' })}${P.flags.finished ? '' : btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' })}</div>
  </aside>`;
}

function tabContent(role) {
  if (P.tab === 'visits') {
    const tb = visitsTab({ role, openFirst: false }).split('<ol class="timeline">')[0].replace('Свернуть все', P.open.size ? 'Свернуть все' : 'Развернуть все');
    return `${tb}<ol class="timeline">${VISITS.map((v, i) => timelineItem(v, { open: P.open.has(i), role }).replace('class="tl__body"', `class="tl__body" data-act="tl:${i}" role="button"`).replace('<li class="tl', `<li class="tl${v.isNew ? ' tl--new' : ''}`)).join('')}</ol>`;
  }
  if (P.tab === 'vacc') return vaccinesTab({ density: P.density });
  if (P.tab === 'weight') return weightTab();
  if (P.tab === 'files') {
    const files = [['Биохимия 12.11.pdf', '12.11.2026 · Кузнецова'], ['SDMA 12.11.pdf', '12.11.2026 · Кузнецова'], ['УЗИ почек.jpg', '22.04.2026 · Кузнецова'], ['Анализ мочи 22.04.pdf', '22.04.2026 · Кузнецова'], ['Биохимия 22.04.pdf', '22.04.2026 · Кузнецова'], ['Шея после санации.jpg', '15.12.2025 · Орлов']];
    return `<div class="files">${files.map(([n, m]) => `<div class="file"><div class="file__thumb">${icon(n.endsWith('.jpg') ? 'image' : 'file', 'icon--xl')}</div><div class="file__body"><b>${n}</b><div class="summary__meta">${m}</div></div></div>`).join('')}</div>`;
  }
  const notes = [['Кузнецова Е. В.', '12.11.2026', 'Владелец просит присылать результаты анализов в Telegram, а не звонить.'], ['Орлов Д. С.', '03.09.2026', 'На осмотре держать вдвоём, в переноске успокаивается быстрее.'], ['Морозова О.', '18.07.2026', 'Удобное время записи: будни после 17:00 или суббота утром.']];
  return `<div style="padding:8px 16px 16px">${notes.map(([a, d, t]) => `<div style="padding:12px 0;border-bottom:1px solid var(--c-border)"><div class="summary__meta">${a} · ${d}</div><p style="margin-top:4px">${t}</p></div>`).join('')}</div>`;
}

function visitForm() {
  const v = P.visit, r = rabies();
  const drugs = v.drugs.map(id => DRUGS.find(d => d.id === id));
  const conflict = v.drugs.includes('amox') && !v.override;
  const chips = drugs.map(d => `<span class="chip chip--lg${d.penicillin ? ' chip--danger' : ''}">${icon(d.penicillin ? 'critical' : 'pill')}<span>${d.short}</span><button class="chip__x" data-act="rmdrug:${d.id}" aria-label="Убрать ${d.name}">${icon('x')}</button></span>`).join('')
    + (v.vacc ? `<span class="chip chip--lg">${icon('syringe')}<span>Nobivac Rabies, вакцинация</span><button class="chip__x" data-act="rm-vacc" aria-label="Убрать вакцинацию">${icon('x')}</button></span>` : '');
  const picker = DRUGS.filter(d => !v.drugs.includes(d.id)).map(d => `<button class="pick" data-act="drug:${d.id}">${icon('plus')}${d.name}</button>`).join('');
  const conflictBox = conflict ? `<div class="conflict" role="alert"><span class="conflict__icon">${icon('critical', 'icon--lg')}</span><div>
      <b>Амоксиклав нельзя: у Бублика аллергия на пенициллин</b>
      <p>Амоксиклав относится к пенициллинам. 15.12.2025 на амоксициллин был отёк морды и крапивница, приём Орлова Д. С.</p>
      <div class="conflict__actions">${ab('conf-swap', { label: 'Заменить на доксициклин', variant: 'primary', size: 'sm' })}${ab('rmdrug:amox', { label: 'Убрать', variant: 'secondary', size: 'sm' })}${ab('conf-keep', { label: 'Назначить под мою ответственность', variant: 'text', size: 'sm' })}</div></div></div>` : '';
  const vaccSuggest = r.row === 'critical' && !v.vacc ? `<div class="suggest">${icon('syringe')}<span>Прививка от бешенства просрочена с 18.11. Её можно сделать на этом приёме.</span>${ab('add-vacc', { label: 'Добавить вакцинацию', variant: 'secondary', size: 'sm', ic: 'plus' })}</div>` : '';
  const ta = (f, label, ph) => `<div class="field"><div class="field__label"><label for="f-${f}">${label}</label>${v[f] ? '' : ab('tpl:' + f, { label: 'Заполнить примером', variant: 'text', size: 'sm' })}</div><textarea id="f-${f}" class="input" data-field="${f}" rows="2" placeholder="${ph}">${v[f]}</textarea></div>`;
  return `<section class="panel visit" id="visit-form" aria-label="Текущий приём">
    <div class="panel__head"><span class="panel__title">Приём 28.11.2026 · контроль креатинина</span><span class="summary__meta">черновик сохраняется сам</span></div>
    <div class="visit__body">
      ${ta('anamnesis', 'Жалобы и анамнез', 'Со слов владельца')}
      ${ta('exam', 'Осмотр', 'Температура, ЧСС, вес, что нашли')}
      <div class="field${v.err === 'dx' ? ' has-error' : ''}"><div class="field__label"><span>Диагноз</span></div>
        <div class="choice" role="radiogroup" aria-label="Диагноз">${DX.map((d, i) => `<button class="opt${v.dx === d ? ' is-active' : ''}" role="radio" aria-checked="${v.dx === d}" data-act="dx:${i}">${d}</button>`).join('')}</div>
        ${v.err === 'dx' ? `<div class="field__error">${icon('critical')}Выберите диагноз, без него приём не закрыть</div>` : ''}</div>
      <div class="field${v.err === 'conflict' ? ' has-error' : ''}"><div class="field__label"><span>Назначения и процедуры</span></div>
        ${chips ? `<div class="chips" style="gap:8px">${chips}</div>` : ''}
        ${conflictBox}
        ${v.err === 'conflict' ? `<div class="field__error">${icon('critical')}Решите, что делать с Амоксиклавом</div>` : ''}
        ${picker ? `<div class="picker"><span class="summary__meta">Добавить:</span>${picker}</div>` : ''}
        ${vaccSuggest}
      </div>
    </div>
    <div class="visit__foot">${btn({ label: 'Сохранить черновик', variant: 'secondary' })}<div class="topbar__spacer"></div>${ab('finish', { label: 'Завершить приём', variant: 'primary', ic: 'check' })}</div>
  </section>`;
}

function doctorCard() {
  const header = P.visit ? { variant: 'active', status: `<span class="pulse"></span>На приёме с 10:32 · каб. 2 · Кузнецова Е. В.<span style="margin-left:auto;opacity:.9" class="num" id="proto-timer">${elapsed()}</span>` } : {};
  return shell({ role: 'doctor', content: patientCard({ role: 'doctor', tab: P.tab, header, tabContent: tabContent('doctor'), summaryBlock: summary(['next', 'vacc', 'rx', 'dx']) + (P.visit ? visitForm() : ''), finance: debtNum() ? 'show' : 'hide' }) });
}

function adminCard() {
  const debt = debtNum();
  const money = debt
    ? `<div style="padding:16px;background:var(--c-critical-bg);border-radius:0 12px 12px 0"><div class="section-label" style="color:var(--c-critical-text)">Долг</div>
        <div class="balance__sum num" style="color:var(--c-critical-text);font-size:24px;line-height:32px">${rub(debt)}</div>
        <div class="summary__meta" style="color:var(--c-critical-text)">${OWNER.debtNote} · счёт № 5531</div>
        <div style="display:flex;gap:8px;margin-top:12px">${btn({ label: 'Принять оплату', variant: 'primary', ic: 'wallet' })}${btn({ label: 'Отправить счёт', variant: 'secondary', ic: 'send' })}</div></div>`
    : `<div style="padding:16px;background:var(--c-success-bg);border-radius:0 12px 12px 0"><div class="section-label" style="color:var(--c-success-text)">Баланс</div>
        <div class="balance__sum num" style="color:var(--c-success-text);font-size:24px;line-height:32px">Долга нет</div>
        <div class="summary__meta" style="color:var(--c-success-text)">Оплачено ${P.flags.paidHow || ''} 28.11.2026 · чек в Telegram</div>
        <div style="display:flex;gap:8px;margin-top:12px">${btn({ label: 'История оплат', variant: 'secondary', ic: 'receipt' })}</div></div>`;
  const strip = `<section class="panel" style="display:grid;grid-template-columns:1.1fr 1fr 1fr;margin-top:16px">
    <div style="padding:16px;border-right:1px solid var(--c-border)"><div class="section-label" style="margin-bottom:8px">Владелец</div>
      <div class="contact__person">${ava(OWNER)}<div><div class="contact__name">${OWNER.name}</div><div class="summary__meta">${OWNER.since}</div></div></div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:12px"><span class="contact__phone num">${OWNER.phone}</span>${iconBtn('phone', 'Позвонить', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}${iconBtn('send', 'Написать в Telegram', { size: 'sm' }).replace('btn--icon', 'btn--icon btn--bordered')}</div>
      <div class="pref" style="margin-top:8px">${icon('send')} Предпочитает <b>&nbsp;Telegram</b></div></div>
    <div style="padding:16px;border-right:1px solid var(--c-border)"><div class="pets"><div class="section-label" style="margin-bottom:4px">Животные владельца</div>${OWNER.pets.map(petRow).join('')}</div></div>
    ${money}
  </section>`;
  return shell({ role: 'admin', content: `${crumbs('Бублик')}${entityHeader(BUBLIK, { role: 'admin' })}${strip}
    <div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">
      ${summary(['nextAdmin', 'remind', 'visits'], { title: 'Визиты и напоминания' })}
      <section class="panel">${tabs(P.tab)}${tabContent('admin')}</section>
    </div>` });
}

/* ============ Модальные окна ============ */
function modal() {
  if (!P.modal) return '';
  const m = P.modal;
  if (m.type === 'search') return `<div class="proto-overlay" data-act="close"></div><div class="palette" role="dialog" aria-label="Поиск">
    <div class="palette__input">${icon('search')}<input id="palette-q" autocomplete="off" placeholder="Кличка, имя владельца или телефон" value="${P.query}"><kbd class="kbd">Esc</kbd></div>
    <div class="palette__list" id="palette-list">${paletteList()}</div></div>`;
  if (m.type === 'pay') {
    const debt = debtNum();
    const ways = ['Карта', 'Наличные', 'СБП'];
    return `<div class="proto-overlay" data-act="close"></div><div class="modal" role="dialog" aria-label="Принять оплату">
      <div class="drawer__head"><span class="panel__title">Принять оплату</span>${iconBtn('x', 'Закрыть')}</div>
      <div class="modal__body">
        <div class="contact__person">${ava(OWNER)}<div><div class="contact__name">${OWNER.name}</div><div class="summary__meta">Бублик · карта № 2417</div></div></div>
        <table class="table" style="border:1px solid var(--c-border);border-radius:8px;border-collapse:separate;overflow:hidden"><thead><tr><th>Счёт</th><th class="t-right">Осталось оплатить</th></tr></thead>
          <tbody><tr><td><div class="cell-main">№ 5531 · анализы и приём</div><div class="cell-sub">12.11.2026 · Кузнецова Е. В. · всего 3 650 ₽, оплачено 1 800 ₽</div></td><td class="t-right num" style="font-weight:600">${rub(debt)}</td></tr></tbody></table>
        <div class="field"><div class="field__label"><span>Способ оплаты</span></div><div class="choice">${ways.map(w => `<button class="opt${m.way === w ? ' is-active' : ''}" data-act="way:${w}">${w}</button>`).join('')}</div></div>
        <label class="check"><input type="checkbox" data-field="receipt" ${m.receipt ? 'checked' : ''}> Отправить чек в Telegram владельцу</label>
      </div>
      <div class="drawer__foot">${ab('close', { label: 'Отмена', variant: 'secondary' })}${ab('pay-confirm', { label: `Принять ${rub(debt)}`, variant: 'primary', ic: 'check' })}</div></div>`;
  }
  if (m.type === 'book') {
    const slot = m.time ? `${dayLabel(m.day, m.time)}` : '';
    return `<div class="proto-overlay" data-act="close"></div><div class="modal modal--wide" role="dialog" aria-label="Запись на приём">
      <div class="drawer__head"><span class="panel__title">Запись: Бублик</span>${iconBtn('x', 'Закрыть')}</div>
      <div class="modal__body">
        <div class="field"><div class="field__label"><span>Услуга</span></div><div class="choice">${BOOK.services.map((s, i) => `<button class="opt${m.service === i ? ' is-active' : ''}" data-act="svc:${i}">${s}</button>`).join('')}</div></div>
        <div class="field"><div class="field__label"><span>Врач</span></div><div class="choice">${BOOK.doctors.map(([d, s], i) => `<button class="opt opt--two${m.doc === i ? ' is-active' : ''}" data-act="doc:${i}">${d}<small>${s}</small></button>`).join('')}</div></div>
        <div class="field"><div class="field__label"><span>День</span></div><div class="choice">${BOOK.days.map(([iso, wd, d, mo]) => `<button class="opt opt--two${m.day === iso ? ' is-active' : ''}" data-act="day:${iso}">${wd}<small>${d} ${MONTHS[mo].slice(0, 3)}</small></button>`).join('')}</div></div>
        <div class="field"><div class="field__label"><span>Время</span><span class="summary__meta">серые слоты заняты</span></div>
          <div class="slots">${BOOK.times.map(t => { const b = busy(BOOK.doctors[m.doc][0], m.day, t); return `<button class="slot${m.time === t ? ' is-active' : ''}"${b ? ' disabled aria-label="' + t + ', занято"' : ` data-act="time:${t}"`}>${t}</button>`; }).join('')}</div></div>
        <div class="banner banner--info">${icon('info')}<span>Из карточки: <b>аллергия на пенициллин</b>, кот стрессует. К записи добавлен второй ассистент.</span></div>
        <label class="check"><input type="checkbox" data-field="tg" ${m.tg ? 'checked' : ''}> Отправить подтверждение в Telegram, так владелец просил связываться</label>
      </div>
      <div class="drawer__foot">${ab('close', { label: 'Отмена', variant: 'secondary' })}${m.time ? ab('book-confirm', { label: `Записать на ${slot}`, variant: 'primary', ic: 'check' }) : btn({ label: 'Выберите время', variant: 'primary', state: 'disabled' })}</div></div>`;
  }
  return '';
}
function paletteList() {
  const q = P.query.trim().toLowerCase().replace(/[\s()+-]/g, '');
  const list = SEARCH.filter(s => !q || (s.name + s.sub).toLowerCase().replace(/[\s()+-]/g, '').includes(q));
  if (!list.length) return `<div class="palette__empty">Никого не нашли. Попробуйте «Бублик» или «Смирнова»</div>`;
  return `${q ? '' : '<div class="section-label" style="padding:8px 12px 4px">Недавние</div>'}${list.map(s => `<button class="palette__item" data-act="${s.id ? 'open-card' : 'other-pet'}"><span class="pet__ava">${s.photo ? photoImg(s.photo) : icon(s.species)}</span><span class="pet__name">${s.name}<small>${s.sub}</small></span>${s.id ? badge('1 предупреждение', 'critical') : ''}</button>`).join('')}`;
}

/* ============ Сценарии ============ */
const SCEN = {
  doctor: {
    title: 'Сценарий врача',
    who: 'Вы Елена Кузнецова, терапевт. В 10:30 на контроль почек придёт кот Бублик.',
    steps: [
      ['Откройте запись Бублика на 10:30 в расписании', () => P.flags.opened, '[data-act="open-appt"]'],
      ['Посмотрите предупреждения и начните приём', () => P.flags.started, '[data-act="start"]'],
      ['Выберите диагноз', () => P.flags.finished || (P.visit && P.visit.dx), '.visit .choice'],
      ['Назначьте антибиотик Амоксиклав и посмотрите, что будет', () => P.flags.allergySeen || P.flags.finished, '[data-act="drug:amox"]'],
      ['Завершите приём', () => P.flags.finished, '[data-act="finish"]'],
    ],
    done: 'Новый визит наверху истории, сводка обновилась. Аллергию система поймала до того, как назначение ушло владельцу.',
  },
  admin: {
    title: 'Сценарий администратора',
    who: 'Вы Ольга Морозова, администратор. Звонит Анна Смирнова: хочет оплатить анализы кота Бублика и спрашивает про прививки.',
    steps: [
      ['Найдите Бублика через поиск', () => P.flags.opened, '.search'],
      ['Примите оплату долга', () => P.flags.paid, '[data-act="pay"]'],
      ['Запишите Бублика на прививку от бешенства', () => P.flags.booked, '[data-act="book-rabies"]'],
      ['Напомните про обработку Бравекто', () => P.flags.reminded, '[data-act="remind"]'],
    ],
    done: 'Долга нет, прививка в расписании. Владелец получил чек, подтверждение записи и напоминание в Telegram.',
  },
};

/* ============ Выбор героя ============ */
const HEROES = [
  { role: 'doctor', name: 'Елена Кузнецова', job: 'Врач-терапевт', photo: 'img/kuznetsova.jpg', key: '1',
    quest: 'В 10:30 на контроль почек придёт кот Бублик. Проведите приём и не пропустите аллергию.',
    does: ['Видит историю болезни и аллергии', 'Ставит диагноз и назначает лечение', 'Завершает приём и выставляет счёт'] },
  { role: 'admin', name: 'Ольга Морозова', job: 'Администратор', photo: 'img/olga.jpg', key: '2',
    quest: 'Звонит хозяйка Бублика: хочет оплатить анализы и спрашивает про прививки.',
    does: ['Находит пациента по кличке или телефону', 'Принимает оплату и отправляет чек', 'Записывает на приём и напоминает'] },
];
function pickScreen() {
  return `<main class="hero-pick">
    <div class="hero-pick__brand"><span class="sidebar__logo">${icon('paw')}</span>Лапа · ветклиника на Гагарина</div>
    <h1 class="hero-pick__title">Выберите, за кого пройти сценарий</h1>
    <p class="hero-pick__lead">У каждого своя смена и своя задача. Пройти можно за обоих, порядок не важен.</p>
    <div class="hero-pick__grid">${HEROES.map(h => {
      const steps = SCEN[h.role].steps.length;
      return `<button class="hero-card" data-act="role:${h.role}">
        <span class="hero-card__key" aria-hidden="true">${h.key}</span>
        <img class="hero-card__photo" src="${h.photo}" alt="">
        <span class="hero-card__job">${h.job}</span>
        <span class="hero-card__name">${h.name}</span>
        <span class="hero-card__quest"><b>Задача</b>${h.quest}</span>
        <ul class="hero-card__does">${h.does.map(d => `<li>${icon('check')}${d}</li>`).join('')}</ul>
        <span class="hero-card__meta">${steps} ${steps % 10 === 1 && steps % 100 !== 11 ? 'шаг' : [2, 3, 4].includes(steps % 10) && ![12, 13, 14].includes(steps % 100) ? 'шага' : 'шагов'} · около 2 минут</span>
        <span class="hero-card__cta">Играть ${icon('chevRight')}</span>
      </button>`;
    }).join('')}</div>
    <div class="hero-pick__links"><a class="hero-pick__back" href="https://antonkostylev.com/projects/vet-clinic.html">← Вернуться к кейсу</a><a class="hero-pick__back" href="kit.html">Дизайн-система панели →</a></div>
  </main>`;
}
function guide() {
  const s = SCEN[P.role];
  const cur = s.steps.findIndex(st => !st[1]());
  const done = cur === -1;
  if (!P.guideOpen) return `<button class="guide-pill" data-act="guide-toggle">${icon('play')}${s.title} · ${done ? 'пройден' : `шаг ${cur + 1} из ${s.steps.length}`}</button>`;
  return `<aside class="guide" aria-label="Подсказки прототипа">
    <div class="guide__head"><span class="guide__eyebrow">Интерактивный прототип</span><button class="guide__icon" data-act="guide-toggle" aria-label="Свернуть подсказки">${icon('chevDown')}</button></div>
    ${(h => `<div class="guide__hero"><img src="${h.photo}" alt=""><span><b>${h.name}</b>${h.job}</span><button data-act="pick">Сменить</button></div>`)(HEROES.find(x => x.role === P.role))}
    <p class="guide__who">${s.who}</p>
    <ol class="guide__steps">${s.steps.map((st, i) => `<li class="${st[1]() ? 'is-done' : i === cur ? 'is-current' : ''}"><span class="guide__num">${st[1]() ? icon('check') : i + 1}</span>${st[0]}</li>`).join('')}</ol>
    ${done ? `<div class="guide__done"><b>Сценарий пройден.</b> ${s.done}${P.role === 'doctor' ? `<button class="guide__cta" data-act="role:admin">Пройти за администратора →</button>` : `<button class="guide__cta" data-act="role:doctor">Пройти за врача →</button>`}</div>` : ''}
    <div class="guide__foot"><button data-act="restart">Начать заново</button><a href="https://antonkostylev.com/projects/vet-clinic.html">← К кейсу</a></div>
  </aside>`;
}

/* ============ Рендер ============ */
const root = document.getElementById('root');
const layer = document.getElementById('proto-layer');
function elapsed() { return `идёт ${Math.max(1, Math.floor((Date.now() - (P.visit ? P.visit.t0 : Date.now())) / 60000) + 1)} мин`; }

function render({ keepScroll = true } = {}) {
  const y = window.scrollY;
  updateData();
  if (P.screen === 'pick') {
    root.innerHTML = pickScreen(); layer.innerHTML = '';
    document.title = 'Лапа · прототип · выбор героя';
    return window.scrollTo(0, 0);
  }
  root.innerHTML = P.screen === 'schedule' ? scheduleScreen() : P.role === 'admin' ? adminCard() : doctorCard();
  layer.innerHTML = modal() + guide();
  bind(root); bind(layer);
  hint();
  if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  document.title = `Лапа · прототип · ${P.role === 'admin' ? 'администратор' : 'врач'}`;
  const q = document.getElementById('palette-q');
  if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}

// Кнопки из компонентов макета получают действие по подписи, чтобы не менять сами компоненты
const BY_LABEL = {
  'Начать приём': () => P.role === 'admin' ? 'toast:Приём начинает врач из своей карточки. Администратор записывает и принимает оплату' : P.flags.finished ? 'toast:Приём Бублика на сегодня уже завершён. Нажмите «Начать заново» в подсказке, чтобы пройти ещё раз' : 'start',
  'Продолжить приём': 'to-form', 'Открыть полностью': 'open-card',
  'Записать на приём': 'book', 'Новая запись': 'book', 'Записать на прививку': 'book-rabies', 'Записать': 'book-rabies',
  'Напомнить': 'remind', 'Принять оплату': () => P.role === 'admin' ? 'pay' : 'toast:Оплату принимает администратор на ресепшене',
  'Отправить счёт': 'toast:Счёт № 5531 отправлен Анне Смирновой в Telegram',
  'Свернуть все': 'collapse', 'Развернуть все': 'expand', 'Обычная': 'density:normal', 'Компактная': 'density:compact',
  'Сохранить черновик': 'toast:Черновик сохранён. Его увидят врачи клиники, владелец пока нет',
  'Перенести': 'toast:Перенос работает так же, как запись: выбрать врача, день и время',
};
const BY_ARIA = { 'Закрыть': 'close', 'Позвонить': 'toast:Звонок пошёл через телефонию клиники: +7 912 345-67-89', 'Написать в Telegram': 'toast:Откроется чат с Анной Смирновой в Telegram', 'Уведомления': 'toast:3 новых уведомления: результаты анализов и две записи с сайта' };
function bind(el) {
  el.querySelectorAll('button:not([data-act]), a.nav-item, .search, a.pet, .crumbs a').forEach(b => {
    if (b.classList.contains('tab')) return;
    const t = b.textContent.trim(), a = b.getAttribute('aria-label');
    let k = BY_LABEL[t] || BY_ARIA[a];
    if (b.classList.contains('nav-item')) k = 'nav:' + b.title;
    if (b.classList.contains('search')) k = 'search';
    if (b.matches('.crumbs a')) k = 'search';
    if (b.classList.contains('pet')) k = b.classList.contains('is-current') ? 'noop' : 'other-pet';
    if (k) b.dataset.act = typeof k === 'function' ? k() : k;
  });
  el.querySelectorAll('.tab').forEach(b => { const tab = TABS.find(x => b.textContent.trim().startsWith(x[1])); if (tab) b.dataset.act = 'tab:' + tab[0]; });
  el.querySelectorAll('.search').forEach(s => { s.setAttribute('role', 'button'); s.tabIndex = 0; });
}
function hint() {
  document.querySelectorAll('.proto-hint').forEach(e => e.classList.remove('proto-hint'));
  if (P.modal && P.modal.type !== 'search') return;
  const st = SCEN[P.role].steps.find(s => !s[1]());
  if (!st) return;
  const t = document.querySelector(st[2]);
  if (t) t.classList.add('proto-hint');
}
let toastTimer;
function toast(text) {
  const el = document.getElementById('proto-toast');
  el.innerHTML = `${icon('check')}<span>${text}</span>`;
  el.classList.add('is-on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('is-on'), 3800);
}

/* ============ Действия ============ */
function openCard() { P.screen = 'card'; P.drawer = false; P.modal = null; P.tab = 'visits'; P.flags.opened = true; render({ keepScroll: false }); }
function openBook(preset) {
  P.modal = { type: 'book', service: preset === 'rabies' ? 0 : 1, doc: preset === 'rabies' ? 0 : 1, day: '2026-12-02', time: null, tg: true };
  render();
}
function act(a, el) {
  const [k, v] = a.split(/:(.*)/s);
  const V = P.visit;
  switch (k) {
    case 'noop': return;
    case 'toast': return toast(v);
    case 'open-appt':
      P.flags.opened = true;
      if (P.role === 'admin') return openCard();
      P.drawer = true; return render();
    case 'other-appt': return toast('В прототипе заполнена карточка только у Бублика, его запись в 10:30');
    case 'other-pet': return toast('В прототипе заполнена карточка только у Бублика');
    case 'open-card': return openCard();
    case 'close':
      if (P.modal) P.modal = null; else P.drawer = false;
      return render();
    case 'search': P.modal = { type: 'search' }; P.query = ''; return render();
    case 'nav':
      if (v === 'Расписание') { P.screen = 'schedule'; P.drawer = false; return render({ keepScroll: false }); }
      if (v === 'Пациенты') return openCard();
      return toast(`Раздел «${v}» не входит в прототип. Здесь только расписание и карточка пациента`);
    case 'tab': P.tab = v; return render();
    case 'density': P.density = v; return render();
    case 'tl': { const i = +v; P.open.has(i) ? P.open.delete(i) : P.open.add(i); return render(); }
    case 'collapse': P.open.clear(); return render();
    case 'expand': VISITS.forEach((_, i) => P.open.add(i)); return render();
    case 'start':
      P.flags.opened = P.flags.started = true;
      P.visit = { t0: Date.now(), anamnesis: '', exam: '', dx: '', drugs: ['diet'], vacc: false, override: false, err: null };
      P.screen = 'card'; P.drawer = false; P.tab = 'visits';
      render({ keepScroll: false });
      return setTimeout(() => document.getElementById('visit-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    case 'to-form': return document.getElementById('visit-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    case 'tpl': V[v] = TPL[v]; return render();
    case 'dx': V.dx = DX[+v]; if (V.err === 'dx') V.err = null; return render();
    case 'drug':
      V.drugs.push(v);
      if (v === 'amox') { P.flags.allergySeen = true; V.override = false; }
      return render();
    case 'rmdrug': V.drugs = V.drugs.filter(x => x !== v); if (v === 'amox') { V.override = false; if (V.err === 'conflict') V.err = null; } return render();
    case 'conf-swap':
      V.drugs = V.drugs.filter(x => x !== 'amox'); if (!V.drugs.includes('doxy')) V.drugs.push('doxy'); if (V.err === 'conflict') V.err = null;
      render(); return toast('Амоксиклав заменён на доксициклин, на него у Бублика реакции не было');
    case 'conf-keep': V.override = true; if (V.err === 'conflict') V.err = null; render(); return toast('Назначение останется с пометкой «аллергия, под ответственность врача»');
    case 'add-vacc': V.vacc = true; return render();
    case 'rm-vacc': V.vacc = false; return render();
    case 'finish': return finishVisit();
    case 'pay': P.modal = { type: 'pay', way: 'Карта', receipt: true }; return render();
    case 'way': P.modal.way = v; return render();
    case 'pay-confirm': {
      const sum = debtNum();
      VISITS.forEach(x => { if (x.paid === 'debt') x.paid = 'ok'; });
      P.flags.paid = true; P.flags.paidHow = { 'Карта': 'картой', 'Наличные': 'наличными', 'СБП': 'по СБП' }[P.modal.way];
      const r = P.modal.receipt; P.modal = null; render();
      return toast(`Оплата ${rub(sum)} принята ${P.flags.paidHow}.${r ? ' Чек ушёл в Telegram' : ''}`);
    }
    case 'book': return openBook();
    case 'book-rabies': return openBook('rabies');
    case 'svc': P.modal.service = +v; return render();
    case 'doc': P.modal.doc = +v; P.modal.time = null; return render();
    case 'day': P.modal.day = v; P.modal.time = null; return render();
    case 'time': P.modal.time = v; return render();
    case 'book-confirm': {
      const m = P.modal, doc = BOOK.doctors[m.doc];
      const svc = BOOK.services[m.service];
      P.appts.push({ date: m.day, time: m.time, doc: doc[0], cab: doc[1].split(' · ')[1], what: svc.toLowerCase(), note: m.tg ? 'подтверждение отправлено' : 'не подтверждён' });
      if (m.service === 0) { const r = rabies(); r.row = ''; r.booked = m.day; r.status = ['info', `Записан на ${ddmm(m.day)}`]; P.flags.booked = true; }
      P.modal = null; render();
      return toast(`Бублик записан ${dayLabel(m.day, m.time)} к ${doc[0].replace('Д. С.', 'Д. С.')}.${m.tg ? ' Подтверждение ушло в Telegram' : ''}`);
    }
    case 'remind': {
      P.flags.reminded = true; const b = bravecto(); b.row = ''; b.status = ['warning', 'Через 5 дней, напомнили'];
      render(); return toast('Напоминание про Бравекто отправлено Анне в Telegram');
    }
    case 'role': reset(v); return render({ keepScroll: false });
    case 'restart': reset(P.role); return render({ keepScroll: false });
    case 'pick': reset(P.role); P.screen = 'pick'; return render({ keepScroll: false });
    case 'guide-toggle': P.guideOpen = !P.guideOpen; return render();
  }
}

function finishVisit() {
  const V = P.visit;
  if (!V.dx) { V.err = 'dx'; render(); return document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  if (V.drugs.includes('amox') && !V.override) { V.err = 'conflict'; render(); return document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  const drugs = V.drugs.map(id => DRUGS.find(d => d.id === id));
  const sum = 2900 + (V.vacc ? 1450 : 0);
  const rx = drugs.map(d => d.short).concat(V.vacc ? ['Nobivac Rabies'] : []);
  VISITS.unshift({ d: '28.11.2026', y: 'Сб', doc: 'kuz', type: 'Повторный', reason: 'Контроль креатинина', dx: V.dx, dot: V.override ? 'critical' : '', isNew: true,
    rx: rx.length ? rx : ['Без назначений'], rxFull: drugs.map(d => d.full + (d.penicillin ? ' · аллергия, под ответственность врача' : '')).concat(V.vacc ? ['Nobivac Rabies, подкожно. Следующая через год'] : []),
    sum: rub(sum), paid: 'debt', debt: rub(sum), debtNum: sum,
    anamnesis: V.anamnesis || 'Со слов владельца без изменений.', exam: V.exam || 'Без особенностей.', rec: 'Контроль креатинина и фосфора через месяц.', files: [] });
  P.open = new Set([0]);
  P.rx = drugs.filter(d => d.until).map(d => ({ name: d.name, until: d.until }));
  if (!P.rx.length) P.rx = [{ name: 'Нет назначений', until: '' }];
  P.lastDx = { dx: V.dx.split('. ')[0], meta: `${V.dx.split('. ')[1] || 'Сегодня'} · 28.11.2026, Кузнецова` };
  if (V.vacc) { const r = rabies(); Object.assign(r, { last: '28.11.2026', next: '28.11.2027', status: ['success', 'Действует'], row: '', doc: 'Кузнецова Е. В.' }); }
  P.visit = null; P.flags.finished = true; P.tab = 'visits';
  render({ keepScroll: false });
  toast(`Приём завершён. Счёт ${rub(sum)} передан администратору`);
}

/* ============ События ============ */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (t && !t.disabled) { e.preventDefault(); return act(t.dataset.act, t); }
  const g = e.target.closest('button, a, .select');
  if (g && !g.closest('.guide') && !g.disabled && !g.matches('.guide__foot a, .hero-pick__back')) {
    e.preventDefault();
    if (g.closest('.segmented')) { g.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b === g)); return; }
    toast('В прототипе эта часть не работает. Следующий шаг сценария подсвечен');
  }
});
document.addEventListener('input', e => {
  const f = e.target.dataset.field;
  if (e.target.id === 'palette-q') { P.query = e.target.value; document.getElementById('palette-list').innerHTML = paletteList(); return; }
  if (!f) return;
  if (P.visit && f in P.visit) P.visit[f] = e.target.value;
  if (P.modal && (f === 'receipt' || f === 'tg')) P.modal[f] = e.target.checked;
});
document.addEventListener('keydown', e => {
  if (P.screen === 'pick') { const h = HEROES.find(x => x.key === e.key); if (h) act('role:' + h.role); return; }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return act('search'); }
  if (e.key === 'Escape' && (P.modal || P.drawer)) return act('close');
  if (e.key === 'Enter' && e.target.id === 'palette-q') { const first = document.querySelector('#palette-list .palette__item'); if (first) act(first.dataset.act); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-act][role="button"], .search')) { e.preventDefault(); act(e.target.dataset.act); }
});
setInterval(() => { const el = document.getElementById('proto-timer'); if (el) el.textContent = elapsed(); }, 20000);

/* ============ Запуск ============ */
const startRole = new URLSearchParams(location.search).get('role');
reset(startRole === 'admin' ? 'admin' : 'doctor');
if (!['admin', 'doctor'].includes(startRole)) P.screen = 'pick';
render({ keepScroll: false });
if (window.innerWidth < 1000) document.getElementById('proto-small').hidden = false;
