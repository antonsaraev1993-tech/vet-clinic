/* Лапа · мини-дизайн-система.
   Живая витрина: всё собрано теми же функциями и стилями, что панель и прототип (app.js, components.css, proto.css).
   Ничего не перерисовано вручную, поэтому витрина не расходится с интерфейсом. */

const CASE_URL = 'https://antonkostylev.com/projects/vet-clinic.html';

/* ---------- Мелкие помощники витрины ---------- */
const plural = (n, one, few, many) => n % 10 === 1 && n % 100 !== 11 ? one : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? few : many;
const tok = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const hexOf = v => tok(v).toUpperCase();
const swatch = (name, v, note = '') => `<button class="ds-swatch" data-copy="var(${v})" title="Скопировать var(${v})">
  <i style="background:var(${v})"></i><b>${name}</b><code>${v}</code><span class="num">${hexOf(v)}</span>${note ? `<small>${note}</small>` : ''}</button>`;
const demo = (label, html, cls = '') => `<div class="ds-demo ${cls}">${label ? `<div class="ds-demo__label">${label}</div>` : ''}<div class="ds-demo__body">${html}</div></div>`;
const states = ['default', 'hover', 'focus', 'disabled'];
const stateGrid = rows => `<div class="ds-states"><span></span>${states.map(s => `<span class="ds-demo__label">${s}</span>`).join('')}
  ${rows.map(([label, fn]) => `<span class="ds-states__name">${label}</span>${states.map(s => `<div>${fn(s === 'default' ? '' : s)}</div>`).join('')}`).join('')}</div>`;
const section = (id, title, desc, body) => `<section class="ds-section" id="${id}"><h2>${title}</h2>${desc ? `<p class="ds-desc">${desc}</p>` : ''}${body}</section>`;
const staticEntity = (html) => html.replace(/class="entity([^"]*)"/, 'class="entity$1" style="position:static"');

/* ---------- Разделы ---------- */
const SECTIONS = [
  ['colors', 'Цвета', () => {
    const sem = ['critical', 'warning', 'info', 'success'];
    const semName = { critical: 'Критично', warning: 'Внимание', info: 'Информация', success: 'Готово' };
    return `<h3>Основной</h3><div class="ds-swatches">${[['50', 'фон выбранного'], ['100', 'наведение'], ['200', 'декор'], ['600', 'кнопки, ссылки · 5,5:1'], ['700', 'hover'], ['800', 'pressed']].map(([n, note]) => swatch('Primary ' + n, '--c-primary-' + n, note)).join('')}</div>
      <h3>Нейтральные</h3><div class="ds-swatches">${[['Фон страницы', '--c-bg'], ['Поверхность', '--c-surface'], ['Утопленная', '--c-surface-sunken'], ['Граница', '--c-border'], ['Граница сильная', '--c-border-strong'], ['Текст · 16,5:1', '--c-text'], ['Вторичный · 6,9:1', '--c-text-secondary'], ['Приглушённый · 4,9:1', '--c-text-muted']].map(([n, v]) => swatch(n, v)).join('')}</div>
      <h3>Семантика</h3><p class="ds-desc">У каждого уровня четыре роли: фон, граница, текст, иконка. Красный встречается только там, где животному может быть плохо.</p>
      <div class="ds-sem">${sem.map(s => `<div class="ds-sem__col"><div class="ds-sem__title">${semName[s]}</div>${['bg', 'border', 'text', 'icon'].map(r => swatch(r, `--c-${s}-${r}`)).join('')}</div>`).join('')}</div>`;
  }],
  ['type', 'Типографика', () => `<p class="ds-desc">Inter, шкала от 12 до 24 px. Цифры моноширинные (класс <code>.num</code>), чтобы суммы, вес и время стояли ровно в столбцах.</p>
    <div class="ds-type">${[['2xl', 'Бублик', 700], ['xl', 'Сейчас важно', 700], ['lg', 'Анна Смирнова', 600], ['md', 'Контроль креатинина через месяц', 400], ['sm', 'Кузнецова Е. В. · каб. 2', 400], ['xs', 'ПРИВИВКИ И ОБРАБОТКИ', 600]].map(([k, t, w]) =>
      `<div class="ds-type__row"><span class="ds-type__meta"><b>fs-${k}</b><span class="num">${tok('--fs-' + k)} / ${tok('--lh-' + k)}</span></span><span style="font-size:var(--fs-${k});line-height:var(--lh-${k});font-weight:${w}${k === 'xs' ? ';letter-spacing:.04em;color:var(--c-text-muted)' : ''}">${t}</span></div>`).join('')}
    <div class="ds-type__row"><span class="ds-type__meta"><b>.num</b><span>tabular-nums</span></span><span class="num" style="font-size:var(--fs-lg)">1 850 ₽ · 6,2 кг · 10:30</span></div></div>`],
  ['space', 'Отступы, радиусы, тени', () => `<p class="ds-desc">Сетка 8 px, полушаг 4 px для плотных мест. Размеры контролов: 36 px обычный, 28 px малый; строка таблицы 44 и 32 px.</p>
    <div class="ds-row" style="align-items:flex-end;gap:28px">${[1, 2, 3, 4, 5, 6, 8, 10, 12].map(n => `<div class="ds-meter"><i style="width:var(--sp-${n});height:var(--sp-${n})"></i><b>sp-${n}</b><span class="num">${tok('--sp-' + n)}</span></div>`).join('')}</div>
    <div class="ds-row" style="margin-top:28px;gap:28px">${['sm', 'md', 'lg', 'xl', 'full'].map(r => `<div class="ds-meter"><i class="ds-radius" style="border-radius:var(--r-${r})"></i><b>r-${r}</b><span class="num">${tok('--r-' + r)}</span></div>`).join('')}
      <span style="width:24px"></span>${['sm', 'md', 'lg'].map(s => `<div class="ds-meter"><i class="ds-shadow" style="box-shadow:var(--shadow-${s})"></i><b>shadow-${s}</b><span>${{ sm: 'панели', md: 'наведение', lg: 'окна' }[s]}</span></div>`).join('')}</div>`],
  ['icons', 'Иконки', () => `<p class="ds-desc">Линейные 24×24, обводка 1,75 px, цвет берут от текста. Нажмите, чтобы скопировать название.</p>
    <div class="ds-icons">${Object.keys(ICONS).map(n => `<button class="ds-icon" data-copy="${n}" title="Скопировать «${n}»">${icon(n, 'icon--lg')}<span>${n}</span></button>`).join('')}</div>`],
  ['buttons', 'Кнопки', () => `<p class="ds-desc">Одна основная кнопка на экран: у врача «Начать приём», у администратора «Записать на приём». Фокус видимым кольцом 2 px, чтобы при работе с клавиатуры было видно, где ты.</p>
    ${stateGrid([
      ['Основная', s => btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho', state: s })],
      ['Вторичная', s => btn({ label: 'Записать на приём', variant: 'secondary', ic: 'calendar', state: s })],
      ['Текстовая', s => btn({ label: 'Свернуть все', variant: 'text', state: s })],
      ['Иконка', s => iconBtn('phone', 'Позвонить', { state: s }).replace('btn--icon', 'btn--icon btn--bordered') + ' ' + iconBtn('more', 'Ещё', { state: s })],
      ['Малая 28', s => btn({ label: 'Принять оплату', variant: 'secondary', size: 'sm', ic: 'wallet', state: s })],
    ])}`],
  ['fields', 'Поля и выбор', () => `<p class="ds-desc">Варианты, которые врач выбирает часто, показаны кнопками, а не списком: один клик вместо трёх.</p>
    <div class="ds-grid2">
      ${demo('Текстовое поле', `<div class="field" style="width:100%"><div class="field__label"><label for="ds-a">Жалобы и анамнез</label>${btn({ label: 'Заполнить примером', variant: 'text', size: 'sm' })}</div><textarea id="ds-a" class="input" rows="2" placeholder="Со слов владельца"></textarea></div>`)}
      ${demo('Ошибка', `<div class="field has-error" style="width:100%"><div class="field__label"><span>Диагноз</span></div><div class="choice">${['ХБП, 2 стадия. Стабильно', 'ХБП, 2 стадия. Ухудшение'].map(d => `<button class="opt">${d}</button>`).join('')}</div><div class="field__error">${icon('critical')}Выберите диагноз, без него приём не закрыть</div></div>`)}
      ${demo('Выбор одного варианта', `<div class="choice">${['Карта', 'Наличные', 'СБП'].map((w, i) => `<button class="opt${i === 0 ? ' is-active' : ''}">${w}</button>`).join('')}</div>`)}
      ${demo('Вариант с подписью', `<div class="choice">${[['Кузнецова Е. В.', 'терапевт'], ['Орлов Д. С.', 'хирург'], ['Седов П. А.', 'терапевт']].map(([d, s], i) => `<button class="opt opt--two${i === 0 ? ' is-active' : ''}">${d}<small>${s}</small></button>`).join('')}</div>`)}
      ${demo('Выпадающий список и переключатель', `<div class="ds-row"><span class="select"><span class="muted">Врач:</span> Все ${icon('chevDown')}</span><div class="segmented" role="group" aria-label="Плотность"><button class="is-active">Обычная</button><button>Компактная</button></div></div>`)}
      ${demo('Чекбокс', `<label class="check"><input type="checkbox" checked> Отправить чек в Telegram владельцу</label>`)}
      ${demo('Слоты времени', `<div class="slots" style="width:100%">${['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'].map((t, i) => `<button class="slot${i === 3 ? ' is-active' : ''}"${i === 1 || i === 4 ? ' disabled' : ''}>${t}</button>`).join('')}</div>`)}
      ${demo('Поиск', `<div class="search" style="max-width:none;width:100%">${icon('search')}<span>Поиск клиента или пациента</span><kbd class="kbd">⌘K</kbd></div>`)}
    </div>`],
  ['alerts', 'Предупреждения', () => `<p class="ds-desc">Три уровня отличаются не только цветом, но и формой иконки: восьмиугольник, треугольник, круг. «Критично» единственная залитая плашка на экране. В архиве все уровни нейтральные.</p>
    ${demo('Плашки в шапке пациента', `<div class="ds-row">${alertChip({ level: 'critical', text: 'Аллергия на пенициллин' })}${alertChip({ level: 'warning', text: 'ХБП 2 стадии' })}${alertChip({ level: 'info', text: 'Стрессует, нужен второй ассистент' })}</div>`)}
    ${demo('В архиве', `<div class="ds-row">${alertChip({ level: 'warning', text: 'Сахарный диабет' }, { muted: true })}${alertChip({ level: 'info', text: 'Боялся переносок' }, { muted: true })}</div>`)}
    ${demo('Конфликт назначения', `<div class="conflict" role="alert" style="width:100%"><span class="conflict__icon">${icon('critical', 'icon--lg')}</span><div><b>Амоксиклав нельзя: у Бублика аллергия на пенициллин</b><p>Амоксиклав относится к пенициллинам. 15.12.2025 на амоксициллин был отёк морды и крапивница.</p><div class="conflict__actions">${btn({ label: 'Заменить на доксициклин', variant: 'primary', size: 'sm' })}${btn({ label: 'Убрать', variant: 'secondary', size: 'sm' })}${btn({ label: 'Назначить под мою ответственность', variant: 'text', size: 'sm' })}</div></div></div>`)}
    ${demo('Подсказка', `<div class="suggest" style="width:100%">${icon('syringe')}<span>Прививка от бешенства просрочена с 18.11. Её можно сделать на этом приёме.</span>${btn({ label: 'Добавить вакцинацию', variant: 'secondary', size: 'sm', ic: 'plus' })}</div>`)}
    <div class="ds-grid2">
      ${demo('Баннер', `<div class="banner" style="margin:0;width:100%">${icon('info', 'muted')}<span>Аллергии и особенности не указаны. Спросите владельца перед первым приёмом.</span></div>`)}
      ${demo('Баннер с контекстом', `<div class="banner banner--info" style="margin:0;width:100%">${icon('info')}<span>Из карточки: <b>аллергия на пенициллин</b>, кот стрессует.</span></div>`)}
    </div>
    ${demo('Нет прав', `<div style="width:420px">${lockedNote('Финансы скрыты', 'Долг и оплаты видят администраторы и руководитель.')}</div>`)}`],
  ['badges', 'Бейджи и чипы', () => `<p class="ds-desc">Статус всегда назван словами, цвет только усиливает. Чипы показывают назначения и файлы, в форме приёма их можно убрать.</p>
    ${demo('Бейдж статуса', `<div class="ds-row">${badge('Действует', 'success')}${badge('Через 5 дн.', 'warning')}${badge('Просрочена с 18.11', 'critical')}${badge('Подтверждён', 'info')}${badge('Отменён', 'neutral')}</div>`)}
    ${demo('Бейдж без точки', `<div class="ds-row">${badge('Повторный', 'neutral', true)}${badge('Открыт', 'primary', true)}${badge('Архив', 'neutral', true)}${badge('Сегодня, 28 ноября', 'neutral', true)}</div>`)}
    ${demo('Чипы', `<div class="chips">${['Ренальная диета, постоянно', 'Ипакитине до 12.12'].map(r => `<span class="chip">${icon('pill')}<span>${r}</span></span>`).join('')}<span class="chip">${icon('file')}Биохимия 12.11.pdf</span><span class="chip">${icon('receipt')}Счёт 3 650 ₽</span></div>`)}
    ${demo('Чипы в форме приёма', `<div class="chips" style="gap:8px"><span class="chip chip--lg">${icon('pill')}<span>Ренальная диета</span><button class="chip__x" aria-label="Убрать">${icon('x')}</button></span><span class="chip chip--lg chip--danger">${icon('critical')}<span>Амоксиклав</span><button class="chip__x" aria-label="Убрать">${icon('x')}</button></span></div>
      <div class="picker" style="margin-top:12px"><span class="summary__meta">Добавить:</span><button class="pick">${icon('plus')}Доксициклин</button><button class="pick">${icon('plus')}Серения</button></div>`)}`],
  ['nav', 'Навигация', () => `<p class="ds-desc">Боковое меню сворачивается до иконок на планшете. Разделы без прав показаны с замком, а не спрятаны: сотрудник знает, что раздел есть.</p>
    <div class="ds-row" style="align-items:stretch">
      ${demo('Меню', `<div class="ds-sidebar"><div class="sidebar__brand"><span class="sidebar__logo">${icon('paw')}</span><span class="sidebar__brand-text">Лапа<div class="sidebar__clinic">Ветклиника на Гагарина</div></span></div>
        <a class="nav-item" href="#">${icon('calendar', 'icon--lg')}<span>Расписание</span></a><a class="nav-item is-active" href="#">${icon('paw', 'icon--lg')}<span>Пациенты</span></a>
        <a class="nav-item is-locked" href="#">${icon('wallet', 'icon--lg')}<span>Касса</span><i class="nav-item__lock">${icon('lock')}</i></a><a class="nav-item is-locked" href="#">${icon('chart', 'icon--lg')}<span>Аналитика</span><i class="nav-item__lock">${icon('lock')}</i></a></div>`)}
      <div style="flex:1;display:flex;flex-direction:column;gap:16px;min-width:0">
        ${demo('Хлебные крошки', crumbs('Бублик'))}
        ${demo('Пользователь и уведомления', `<div class="ds-row" style="align-items:center"><span class="bell">${iconBtn('bell', 'Уведомления')}</span><div class="user">${ava(STAFF.doctor)}<div><div class="user__name">${STAFF.doctor.name}</div><div class="user__role">${STAFF.doctor.role}</div></div></div></div>`)}
        ${demo('Вкладки · active, default, hover, focus, disabled', `<div style="width:100%;border:1px solid var(--c-border);border-radius:8px">${tabs('visits').replace('>Анализы и файлы', ' is-hover">Анализы и файлы').replace('class="tab" role="tab" aria-selected="false">Вес', 'class="tab is-focus" role="tab" aria-selected="false">Вес').replace('class="tab" role="tab" aria-selected="false">Заметки', 'class="tab is-disabled" role="tab" aria-selected="false">Заметки')}</div>`)}
      </div></div>`],
  ['entity', 'Шапка пациента', () => `<p class="ds-desc">Один компонент, четыре варианта: обычная, на приёме, архив и компактная для боковой панели. Предупреждения всегда в шапке, они не уезжают при прокрутке.</p>
    <div class="ds-stack">
      ${demo('Обычная', staticEntity(entityHeader(BUBLIK)), 'ds-demo--wide')}
      ${demo('На приёме', staticEntity(entityHeader(BUBLIK, { variant: 'active', status: '<span class="pulse"></span>На приёме с 10:32 · каб. 2' })), 'ds-demo--wide')}
      ${demo('Архив', staticEntity(entityHeader({ ...BUBLIK, name: 'Маркиз', photo: 'img/markiz.jpg', breed: 'мейн-кун', age: '2011–2026', weight: '', chip: '643 094 100 087 210', card: '№ 0388', alerts: [{ level: 'warning', text: 'Сахарный диабет' }, { level: 'info', text: 'Боялся переносок' }], titleBadge: badge('Архив', 'neutral', true) }, { variant: 'archived', status: icon('archive') + 'Карточка в архиве с 14.10.2026. Только просмотр, напоминания отключены' })), 'ds-demo--wide')}
      ${demo('Компактная', `<div style="width:420px;border:1px solid var(--c-border);border-radius:12px;overflow:hidden">${entityHeader(BUBLIK, { compact: true })}</div>`)}
    </div>`],
  ['summary', 'Сводка «Сейчас важно»', () => `<p class="ds-desc">Четыре ячейки, которые врач читает за 5–10 секунд. Ячейка с проблемой отмечена красной полосой сверху. В боковой панели та же сводка в одну колонку.</p>
    ${demo('В карточке', summary(['next', 'vacc', 'rx', 'dx']), 'ds-demo--wide')}
    ${demo('В боковой панели', `<div style="width:420px;border:1px solid var(--c-border);border-radius:12px;overflow:hidden">${summary(['vacc', 'rx', 'dx'], { layout: 'stack', head: false }).replace('class="panel"', 'class=""')}</div>`)}`],
  ['contact', 'Владелец', () => `<p class="ds-desc">Карточка контакта: телефон, удобный мессенджер, другие животные и финансы. Финансовый блок в трёх вариантах: долг, нет прав, скрыт.</p>
    <div class="ds-grid3">${[['show', 'Долг'], ['locked', 'Нет прав'], ['hide', 'Скрыт']].map(([f, l]) => demo(l, `<div style="width:100%">${ownerCard(OWNER, { finance: f })}</div>`)).join('')}</div>`],
  ['timeline', 'История визитов', () => `<p class="ds-desc">Свёрнутый визит: причина, врач, диагноз, назначения. Раскрытый: анамнез, осмотр, анализы, рекомендации, файлы. Администратор видит сумму и оплату вместо диагнозов.</p>
    <div class="ds-grid2">${['', 'hover', 'focus'].map(s => demo(s || 'default', `<ol class="timeline" style="padding:0;width:100%">${timelineItem(VISITS[2], { state: s })}</ol>`)).join('')}</div>
    <div class="ds-row">${demo('Раскрытый', `<ol class="timeline" style="padding:0;width:720px">${timelineItem(VISITS[0], { open: true })}</ol>`)}${demo('Администратор', `<ol class="timeline" style="padding:0;width:420px">${timelineItem(VISITS[0], { role: 'admin' })}${timelineItem(VISITS[1], { role: 'admin' })}</ol>`)}</div>`],
  ['table', 'Таблица', () => `<p class="ds-desc">Обычная плотность: строка 44 px, подписи под названием. Компактная: 32 px, подписи скрыты. Проблемная строка подсвечена полосой слева и фоном.</p>
    <div class="ds-stack">${demo('Обычная', `<div class="ds-frame">${vaccinesTable()}</div>`, 'ds-demo--wide')}${demo('Компактная', `<div class="ds-frame">${vaccinesTable({ density: 'compact' })}</div>`, 'ds-demo--wide')}</div>`],
  ['schedule', 'Расписание', () => `<p class="ds-desc">Запись в сетке: кличка, вид и повод. Пройденные приёмы серые, у пациента с аллергией красный знак видно ещё до открытия карточки.</p>
    <div class="ds-row">${[['Обычная', 'Тоша', 'Шпиц · зубы', ''], ['Выбрана, с предупреждением', 'Бублик', 'Кот · контроль ХБП', 'appt--sel appt--alert'], ['Прошла', 'Мурка', 'Кошка · вакцинация', 'appt--done']].map(([l, n, s, c]) => demo(l, `<div class="ds-slot"><div class="appt ${c}"><b>${n}</b>${s}</div></div>`)).join('')}</div>`],
  ['charts', 'Графики и показатели', () => `<p class="ds-desc">Вес с целевым коридором, мини-график для сводок и строка показателей под графиком.</p>
    <div class="ds-row" style="align-items:center">${demo('График веса', `<div class="chart" style="width:640px;border:1px solid var(--c-border);border-radius:8px">${weightChart({ w: 600, h: 220 })}</div>`)}${demo('Мини-график', `<div style="display:flex;align-items:center;gap:12px"><b class="num">6,2 кг</b>${sparkline()}</div>`)}</div>
    ${demo('Показатели', `<div class="stats" style="width:100%;border:1px solid var(--c-border);border-radius:8px">
      <div class="stat"><div class="section-label">Сейчас</div><div class="stat__v num">6,2 кг</div><div class="summary__meta">12.11.2026</div></div>
      <div class="stat"><div class="section-label">С прошлого визита</div><div class="stat__v num">+0,4 кг</div><div class="summary__meta">+7% за 2 месяца</div></div>
      <div class="stat"><div class="section-label">За год</div><div class="stat__v num">+0,6 кг</div><div class="summary__meta">min 5,3 · max 6,2</div></div>
      <div class="stat"><div class="section-label">Упитанность</div><div class="stat__v num">5 из 9</div><div class="summary__meta">Идеальная, BCS</div></div></div>`, 'ds-demo--wide')}`],
  ['files', 'Файлы', () => `<p class="ds-desc">Анализы и снимки карточками с превью и датой.</p>
    ${demo('', `<div class="files" style="padding:0;width:100%">${[['Биохимия 12.11.pdf', '12.11.2026 · Кузнецова'], ['SDMA 12.11.pdf', '12.11.2026 · лаборатория'], ['УЗИ почек.jpg', '27.05.2026 · Белова']].map(([n, m]) => `<div class="file"><div class="file__thumb">${icon(n.endsWith('.jpg') ? 'image' : 'file', 'icon--xl')}</div><div class="file__body"><b>${n}</b><div class="summary__meta">${m}</div></div></div>`).join('')}</div>`, 'ds-demo--wide')}`],
  ['empty', 'Пустые состояния и загрузка', () => `<p class="ds-desc">Пустое состояние объясняет, что здесь появится, и предлагает первое действие. Скелетон повторяет форму контента, чтобы экран не прыгал после загрузки.</p>
    <div class="ds-row">${demo('Пусто', `<div class="panel" style="width:440px">${emptyState({ title: 'Истории визитов пока нет', text: 'Здесь появятся приёмы, диагнозы и назначения.', actions: [btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' })] })}</div>`)}
      ${demo('Нет доступа', `<div class="panel" style="width:320px">${emptyState({ ic: 'lock', sm: true, title: 'Нет доступа', text: 'Раздел доступен врачам и администраторам.' })}</div>`)}
      ${demo('Скелетон', `<div class="panel" style="width:360px;padding:16px">${sk('sk--title', 'width:50%')}${skeletonLines(4)}<div style="display:flex;gap:8px;margin-top:16px">${sk('sk--pill', 'width:120px')}${sk('sk--pill', 'width:90px')}</div></div>`)}</div>`],
  ['overlays', 'Окна и уведомления', () => `<p class="ds-desc">Боковая панель открывается поверх расписания и не уводит со страницы. Модальное окно для коротких действий: оплата, запись. Поиск по ⌘K. Тост подтверждает действие и сам исчезает. Все закрываются по Esc.</p>
    <div class="ds-row ds-overlays">
      ${demo('Боковая панель', `<aside class="drawer"><div class="drawer__head"><span class="panel__title">Приём в 10:30 · каб. 2</span>${iconBtn('x', 'Закрыть')}</div><div class="drawer__body">${entityHeader(BUBLIK, { compact: true })}<div style="padding:16px">${skeletonLines(3)}</div></div><div class="drawer__foot">${btn({ label: 'Открыть полностью', variant: 'secondary', ic: 'external' })}${btn({ label: 'Начать приём', variant: 'primary', ic: 'stetho' })}</div></aside>`)}
      ${demo('Модальное окно', `<div class="modal"><div class="drawer__head"><span class="panel__title">Принять оплату</span>${iconBtn('x', 'Закрыть')}</div><div class="modal__body">
        <div class="contact__person">${ava(OWNER)}<div><div class="contact__name">${OWNER.name}</div><div class="summary__meta">Бублик · карта № 2417</div></div></div>
        <div class="field"><div class="field__label"><span>Способ оплаты</span></div><div class="choice">${['Карта', 'Наличные', 'СБП'].map((w, i) => `<button class="opt${i === 0 ? ' is-active' : ''}">${w}</button>`).join('')}</div></div>
        <label class="check"><input type="checkbox" checked> Отправить чек в Telegram владельцу</label></div>
        <div class="drawer__foot">${btn({ label: 'Отмена', variant: 'secondary' })}${btn({ label: 'Принять 1 850 ₽', variant: 'primary', ic: 'check' })}</div></div>`)}
      <div style="display:flex;flex-direction:column;gap:16px">
        ${demo('Поиск', `<div class="palette"><div class="palette__input">${icon('search')}<input autocomplete="off" placeholder="Кличка, имя владельца или телефон" aria-label="Поиск"><kbd class="kbd">Esc</kbd></div><div class="palette__list">
          <div class="section-label" style="padding:8px 12px 4px">Недавние</div>${[['Бублик', 'Кот, британский · Анна Смирнова', 'img/bublik.jpg', true], ['Лайма', 'Собака, бигль · Анна Смирнова', 'img/laima.jpg']].map(([n, s, p, a]) => `<button class="palette__item"><span class="pet__ava">${photoImg(p)}</span><span class="pet__name">${n}<small>${s}</small></span>${a ? badge('1 предупреждение', 'critical') : ''}</button>`).join('')}</div></div>`)}
        ${demo('Тост', `<div class="proto-toast is-on">${icon('check')}<span>Приём завершён. Счёт 2 900 ₽ передан администратору</span></div><div style="margin-top:12px">${btn({ label: 'Показать тост', variant: 'secondary', size: 'sm' }).replace('<button ', '<button data-toast ')}</div>`)}
      </div></div>`],
];

/* ---------- Страница ---------- */
document.getElementById('root').innerHTML = `<div class="ds">
  <aside class="ds-nav" aria-label="Разделы">
    <a class="ds-brand" href="#top"><span class="sidebar__logo">${icon('paw')}</span><span>Лапа<small>дизайн-система</small></span></a>
    <nav>${SECTIONS.map(([id, t]) => `<a href="#${id}" data-nav="${id}">${t}</a>`).join('')}</nav>
    <div class="ds-nav__foot"><a href="./">Открыть прототип ↗</a><a href="${CASE_URL}">← К кейсу</a></div>
  </aside>
  <main class="ds-main" id="top">
    <header class="ds-head">
      <p class="ds-eyebrow">Учебный концепт · веб-панель ветклиники</p>
      <h1>Дизайн-система Лапы</h1>
      <p class="ds-lead">Все элементы панели в одном месте: токены, иконки и ${SECTIONS.length - 4} групп компонентов. Это не картинки, а живые компоненты из той же библиотеки, что прототип, поэтому их можно навести, сфокусировать и нажать.</p>
      <div class="ds-facts"><span><b class="num">${Object.keys(ICONS).length}</b> ${plural(Object.keys(ICONS).length, 'иконка', 'иконки', 'иконок')}</span><span><b class="num">4</b> уровня статусов</span><span>Контраст текста по <b>WCAG AA</b></span><span>Сетка <b class="num">8 px</b></span></div>
    </header>
    ${SECTIONS.map(([id, t, fn]) => section(id, t, '', fn())).join('')}
    <footer class="ds-foot">Учебный концепт Антона Костылева. Клиника, сотрудники и пациенты придуманы. <a href="${CASE_URL}">Читать кейс</a></footer>
  </main>
</div>`;

/* ---------- Поведение ---------- */
let toastTimer;
function toast(text) {
  const el = document.getElementById('proto-toast');
  el.innerHTML = `${icon('check')}<span>${text}</span>`;
  el.classList.add('is-on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]');
  if (c) { navigator.clipboard?.writeText(c.dataset.copy); return toast(`Скопировано: ${c.dataset.copy}`); }
  if (e.target.closest('[data-toast]')) return toast('Напоминание про Бравекто отправлено Анне в Telegram');
  const a = e.target.closest('a[href="#"]');
  if (a) e.preventDefault();
  const opt = e.target.closest('.ds-demo .opt, .ds-demo .segmented button, .ds-demo .slot:not(:disabled)');
  if (opt) { opt.parentElement.querySelectorAll(':scope > *').forEach(b => b.classList.toggle('is-active', b === opt)); }
});
const links = [...document.querySelectorAll('[data-nav]')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.dataset.nav === en.target.id)); });
}, { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('.ds-section').forEach(s => io.observe(s));
