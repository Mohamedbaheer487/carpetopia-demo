/* Nova engine v2 - simple CRM. Arabic first. Everything specific comes from C.crm in data.js. */
(() => {
const X = C.crm;
const BASE = {
 ar: {
  bSub: 'لوحة التحكم', site: 'فتح الموقع ↗', reset: 'إعادة البيانات التجريبية', search: 'بحث بالاسم أو الموبايل', newItem: '+ حجز جديد',
  v_dash: 'اليوم', v_board: 'الحجوزات', v_agenda: 'الجدول', v_cust: 'العملاء', v_follow: 'المتابعة',
  s_dash: 'نظرة سريعة على العمل', s_board: 'كل طلب من أول رسالة حتى اكتماله', s_agenda: 'مواعيد الأيام القادمة بالترتيب', s_cust: 'كل عميل وزياراته وإجمالي تعاملاته', s_follow: 'رسالة شكر وطلب تقييم بعد الخدمة',
  k_cash: 'المحصّل هذا الشهر', needReply: 'طلبات جديدة تحتاج إلى رد', upcoming: 'القادم', bySource: 'مصادر العملاء', bySvc: 'الأكثر طلبًا', none: 'لا يوجد شيء هنا الآن.',
  showLost: 'إظهار الملغي', today: 'اليوم', tomorrow: 'غدًا', next7: 'الأيام القادمة',
  c_name: 'العميل', c_phone: 'الموبايل', c_n: 'عدد المرات', c_paid: 'إجمالي المدفوع', c_last: 'آخر مرة', c_src: 'المصدر',
  f_due: 'موعد المتابعة', f_overdue: 'متأخر', f_soon: 'قريب', f_done: 'تمت المتابعة', f_call: 'اتصال', f_mark: 'تمّت',
  d_new: 'جديد', d_cust: 'بيانات العميل', d_info: 'التفاصيل', d_money: 'الحساب',
  name: 'الاسم', phone: 'الموبايل', source: 'المصدر', services: 'الخدمات', date: 'التاريخ', time: 'الساعة', total: 'المبلغ المتفق عليه', paid: 'المدفوع', left: 'الباقي', notes: 'ملاحظات',
  save: 'حفظ', saved: 'تم الحفظ', print: 'طباعة', close: 'إغلاق', wa: 'واتساب', call: 'اتصال',
  egp: 'ج.م', created: 'تاريخ الطلب', fromSite: 'من الموقع', sign: 'التوقيع', resetQ: 'إرجاع البيانات التجريبية الأصلية؟', demo: 'بيانات تجريبية للعرض فقط',
  src_website: 'الموقع', src_whatsapp: 'واتساب', src_instagram: 'إنستجرام', src_facebook: 'فيسبوك', src_google: 'جوجل', src_tiktok: 'تيك توك', src_hotel: 'من الفندق', src_tripadvisor: 'تريب أدفايزر', src_behance: 'بيهانس', src_referral: 'ترشيح', src_walkin: 'زيارة مباشرة', src_repeat: 'عميل قديم'
 },
 en: {
  bSub: 'Dashboard', site: 'Open website ↗', reset: 'Reset demo data', search: 'Search name or phone', newItem: '+ New booking',
  v_dash: 'Today', v_board: 'Bookings', v_agenda: 'Schedule', v_cust: 'Customers', v_follow: 'Follow-ups',
  s_dash: 'A quick look at the business', s_board: 'Every request from first message to done', s_agenda: 'The coming days in order', s_cust: 'Every customer, visits and total spend', s_follow: 'Thank-you and review request after the service',
  k_cash: 'Collected this month', needReply: 'New requests to answer', upcoming: 'Coming up', bySource: 'Where customers come from', bySvc: 'Most requested', none: 'Nothing here right now.',
  showLost: 'Show cancelled', today: 'Today', tomorrow: 'Tomorrow', next7: 'Next days',
  c_name: 'Customer', c_phone: 'Mobile', c_n: 'Times', c_paid: 'Total paid', c_last: 'Last time', c_src: 'Source',
  f_due: 'Follow-up date', f_overdue: 'Overdue', f_soon: 'Due soon', f_done: 'Followed up', f_call: 'Call', f_mark: 'Done',
  d_new: 'New', d_cust: 'Customer', d_info: 'Details', d_money: 'Payment',
  name: 'Name', phone: 'Mobile', source: 'Source', services: 'Services', date: 'Date', time: 'Time', total: 'Agreed amount', paid: 'Paid', left: 'Remaining', notes: 'Notes',
  save: 'Save', saved: 'Saved', print: 'Print', close: 'Close', wa: 'WhatsApp', call: 'Call',
  egp: 'EGP', created: 'Requested', fromSite: 'From website', sign: 'Signature', resetQ: 'Restore the original demo data?', demo: 'Demo data for presentation only',
  src_website: 'Website', src_whatsapp: 'WhatsApp', src_instagram: 'Instagram', src_facebook: 'Facebook', src_google: 'Google', src_tiktok: 'TikTok', src_hotel: 'Hotel', src_tripadvisor: 'Tripadvisor', src_behance: 'Behance', src_referral: 'Referral', src_walkin: 'Walk-in', src_repeat: 'Returning'
 }
};
const T = { ar: Object.assign({}, BASE.ar, X.T.ar), en: Object.assign({}, BASE.en, X.T.en) };
const FLOW = X.flow.map(s => s.id), LOST = X.lostId;
const SRC = X.sources;
const VIEWS = X.views || ['dash', 'board', 'agenda', 'cust', 'follow'];
const ICON = { dash: '◧', board: '▤', agenda: '◷', cust: '◉', follow: '↻' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LK = C.key + '_crm_lang';
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem(LK) || C.lang || 'ar';
if (!T[lang]) lang = 'ar';
let view = location.hash.slice(1) || 'dash', showLost = false, q = '', openId = null;
if (!VIEWS.includes(view)) view = 'dash';
const t = k => T[lang][k] ?? k;
const nm = o => o ? (lang === 'ar' ? (o.ar ?? o.en) : (o.en ?? o.ar)) : '';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const cur = X.cur ? nm(X.cur) : t('egp');
const money = n => (+n || 0).toLocaleString('en-US') + ' ' + (X.cur ? nm(X.cur) : t('egp'));
const stN = id => nm(X.flow.find(s => s.id === id) || (id === LOST ? X.lost : null)) || id;
const stC = id => id === LOST ? 'sx' : 's' + FLOW.indexOf(id);
const svc = id => C.services.find(s => s.id === id);
const svN = j => (j.services || []).map(x => nm(svc(x))).filter(Boolean).join(lang === 'ar' ? '، ' : ', ');
const fld = k => X.fields.find(f => f.k === k);
const fv = (j, k) => { const f = fld(k), v = j[k]; if (!f || v === undefined || v === '') return ''; return f.type === 'select' ? nm(f.opts.find(o => o.v === v)) : v; };
const fmtD = d => { if (!d) return '—'; if (d === DB.off(0)) return t('today'); if (d === DB.off(1)) return t('tomorrow'); return new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
const waUrl = (ph, msg) => 'https://wa.me/' + (ph.startsWith('0') ? '2' + ph : ph) + '?text=' + encodeURIComponent(msg);
const toast = m => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, 1800); };
const match = j => !q || [j.name, j.phone, j.id, ...X.fields.map(f => fv(j, f.k))].join(' ').toLowerCase().includes(q.toLowerCase());
const fupDate = j => j.doneOn ? DB.iso(new Date(j.doneOn + 'T12:00').getTime() + (X.follow.days || 2) * 864e5) : '';
const H = () => ({ lang, t, nm, money, fmtD, svN, fv, C });
const line = j => X.line ? X.line(j, H()) : svN(j);

function shell() {
 document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = nm(C.name) + ' | ' + t('bSub');
 $('#bName').textContent = nm(C.name); $('#bSub').textContent = t('bSub');
 $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية';
 $('#siteLink').textContent = t('site'); $('#siteLink').href = 'index.html?lang=' + lang;
 $('#reset').textContent = t('reset'); $('#q').placeholder = t('search'); $('#newItem').textContent = t('newItem');
 const I = DB.items();
 const badge = { board: I.filter(j => j.status === FLOW[0]).length, agenda: I.filter(j => j.date === DB.off(0) && j.status !== LOST && FLOW.indexOf(j.status) < FLOW.indexOf(X.doneId)).length, follow: I.filter(j => j.status === X.doneId && !j.followed && fupDate(j) <= DB.off(0)).length };
 $('#nav').innerHTML = VIEWS.map(v => `<a href="#${v}" class="${v === view ? 'on' : ''}"><i>${ICON[v]}</i>${t('v_' + v)}${badge[v] ? `<b>${badge[v]}</b>` : ''}</a>`).join('');
 $('#vTitle').textContent = t('v_' + view); $('#vSub').textContent = t('s_' + view);
}
function render() { shell(); ({ dash, board, agenda, cust, follow })[view](); }

const kpi = (l, v, cls = '') => `<div class="kpi ${cls}"><span>${l}</span><b>${v}</b></div>`;
const bars = list => { const mx = Math.max(1, ...list.map(x => x[1])); return `<ul class="bars">${list.map(([l, n]) => `<li><span>${l}</span><div><i style="width:${n / mx * 100}%"></i></div><b>${n}</b></li>`).join('')}</ul>`; };
function dash() {
 const I = DB.items(), m = DB.off(0).slice(0, 7);
 const cash = I.filter(j => (j.date || '').startsWith(m)).reduce((a, j) => a + (+j.paid || 0), 0);
 const live = FLOW.slice(1, FLOW.indexOf(X.doneId));
 const up = I.filter(j => live.includes(j.status) && j.date >= DB.off(0)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 7);
 const nw = I.filter(j => j.status === FLOW[0]);
 const src = SRC.map(s => [t('src_' + s), I.filter(j => j.source === s).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
 const sv = C.services.map(s => [nm(s), I.filter(j => (j.services || []).includes(s.id)).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
 const ks = (X.kpi || FLOW.slice(0, 4)).map((id, i) => kpi(stN(id), I.filter(j => j.status === id && (id !== FLOW[0] || true)).length, i ? '' : 'hot'));
 const extra = X.kpiExtra ? X.kpiExtra(I, H()).map(k => kpi(k[0], k[1])) : [];
 $('#view').innerHTML = `<div class="kpis">${ks.join('')}${extra.join('')}${X.money !== false ? kpi(t('k_cash'), money(cash), 'wide') : ''}</div>
 <div class="grid2">
  <div class="panel"><h2>${t('needReply')}</h2>${nw.length ? nw.map(j => row(j, true)).join('') : `<p class="empty">${t('none')}</p>`}</div>
  <div class="panel"><h2>${t('upcoming')}</h2>${up.length ? up.map(j => row(j)).join('') : `<p class="empty">${t('none')}</p>`}</div>
  <div class="panel"><h2>${t('bySource')}</h2>${bars(src)}</div>
  <div class="panel"><h2>${t('bySvc')}</h2>${bars(sv)}</div>
 </div><p class="demo">${t('demo')}</p>`;
}
function row(j, reply) {
 return `<button type="button" class="row" data-open="${j.id}"><span class="av">${esc(j.name.trim()[0])}</span><span class="rt"><b>${esc(j.name)}</b><small>${esc(line(j))}</small></span><span class="rs">${reply ? `<em class="pill s0">${j.source === 'website' ? t('fromSite') : t('src_' + j.source)}</em>` : `<em class="pill ${stC(j.status)}">${stN(j.status)}</em>`}<small>${fmtD(j.date)} ${j.time || ''}</small></span></button>`;
}
function card(j) {
 const left = (+j.total || 0) - (+j.paid || 0), i = FLOW.indexOf(j.status);
 const chips = X.fields.filter(f => f.card).map(f => fv(j, f.k) ? `<span>${esc(f.icon || '')}${esc(fv(j, f.k))}</span>` : '').join('');
 return `<article class="card" data-open="${j.id}" draggable="true" data-id="${j.id}">
  <div class="ct"><b>${esc(j.name)}</b><small>${j.id}</small></div>
  <p class="car">${esc(line(j))}</p>
  ${chips ? `<div class="tags">${chips}</div>` : ''}
  <div class="cm"><span>${fmtD(j.date)} ${j.time || ''}</span>${X.money !== false && j.total ? `<span class="mn">${money(j.total)}${left > 0 ? ` · <i class="due">${t('left')} ${(+left).toLocaleString('en-US')}</i>` : ' ✓'}</span>` : ''}</div>
  ${i > -1 && i < FLOW.length - 1 ? `<button type="button" class="adv" data-adv="${j.id}">${stN(FLOW[i + 1])} ${lang === 'ar' ? '←' : '→'}</button>` : ''}
 </article>`;
}
function board() {
 const I = DB.items().filter(match);
 const cols = showLost && LOST ? [...FLOW, LOST] : FLOW;
 $('#view').innerHTML = `${LOST ? `<div class="filters"><label class="tg"><input type="checkbox" id="lostT" ${showLost ? 'checked' : ''}> ${t('showLost')}</label></div>` : ''}
 <div class="board">${cols.map(s => { const L = I.filter(j => j.status === s).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)); return `<section class="col" data-col="${s}"><header><em class="dot ${stC(s)}"></em>${stN(s)}<b>${L.length}</b></header><div class="cards">${L.map(card).join('')}</div></section>`; }).join('')}</div>`;
 const lt = $('#lostT'); if (lt) lt.onchange = e => { showLost = e.target.checked; board(); };
 $$('.card').forEach(c => c.addEventListener('dragstart', e => e.dataTransfer.setData('text', c.dataset.id)));
 $$('.col').forEach(c => { c.addEventListener('dragover', e => { e.preventDefault(); c.classList.add('over'); }); c.addEventListener('dragleave', () => c.classList.remove('over')); c.addEventListener('drop', e => { e.preventDefault(); c.classList.remove('over'); setStatus(e.dataTransfer.getData('text'), c.dataset.col); }); });
}
function setStatus(id, st) {
 const A = DB.items(), j = A.find(x => x.id === id); if (!j || j.status === st) return;
 j.status = st; if (st === X.doneId && !j.doneOn) j.doneOn = DB.off(0);
 DB.save(A); toast(stN(st)); render();
}
function agenda() {
 const I = DB.items().filter(j => match(j) && j.status !== LOST && j.date >= DB.off(0) && j.date <= DB.off(7) && FLOW.indexOf(j.status) > 0);
 const days = [...new Set(I.map(j => j.date))].sort();
 $('#view').innerHTML = days.length ? days.map(d => { const L = I.filter(j => j.date === d).sort((a, b) => (a.time || '99').localeCompare(b.time || '99')); return `<div class="day"><h2>${fmtD(d)} <small>${L.length}</small></h2><div class="slots">${L.map(j => `<button type="button" class="slot" data-open="${j.id}"><span class="tm">${j.time || '—'}</span><span class="sb"><b>${esc(j.name)}</b><small>${esc(X.agendaLine ? X.agendaLine(j, H()) : line(j))}</small></span><em class="pill ${stC(j.status)}">${stN(j.status)}</em></button>`).join('')}</div></div>`; }).join('') : `<p class="empty">${t('none')}</p>`;
}
function cust() {
 const map = {};
 DB.items().forEach(j => { const c = map[j.phone] ||= { name: j.name, phone: j.phone, n: 0, paid: 0, last: '', src: j.source, x: X.custCol ? fv(j, X.custCol) : '' }; c.n++; c.paid += +j.paid || 0; if ((j.date || '') > c.last) c.last = j.date; });
 const L = Object.values(map).filter(c => !q || [c.name, c.phone, c.x].join(' ').toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.paid - a.paid || b.n - a.n);
 const xc = X.custCol ? nm(fld(X.custCol)) : '';
 $('#view').innerHTML = `<div class="panel tbl"><table><thead><tr><th>${t('c_name')}</th><th>${t('c_phone')}</th>${xc ? `<th>${xc}</th>` : ''}<th>${t('c_n')}</th>${X.money !== false ? `<th>${t('c_paid')}</th>` : ''}<th>${t('c_last')}</th><th>${t('c_src')}</th><th></th></tr></thead><tbody>${L.map(c => `<tr><td><b>${esc(c.name)}</b></td><td dir="ltr">${c.phone}</td>${xc ? `<td>${esc(c.x)}</td>` : ''}<td>${c.n}</td>${X.money !== false ? `<td>${money(c.paid)}</td>` : ''}<td>${fmtD(c.last)}</td><td>${t('src_' + c.src)}</td><td class="act"><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(c.phone, '')}">${t('wa')}</a><a class="ib" href="tel:${c.phone}">${t('call')}</a></td></tr>`).join('')}</tbody></table></div>`;
}
function follow() {
 const L = DB.items().filter(j => j.status === X.doneId && match(j)).sort((a, b) => fupDate(a).localeCompare(fupDate(b)));
 $('#view').innerHTML = `<div class="flist">${L.length ? L.map(j => { const d = fupDate(j), late = !j.followed && d < DB.off(0), soon = !j.followed && d >= DB.off(0) && d <= DB.off(3); return `<div class="fu ${j.followed ? 'done' : ''}"><div class="fl"><b>${esc(j.name)}</b><small>${esc(line(j))}</small></div><div class="fd"><span>${t('f_due')}</span><b>${fmtD(d)}</b>${j.followed ? `<em class="pill s5">${t('f_done')}</em>` : late ? `<em class="pill sx">${t('f_overdue')}</em>` : soon ? `<em class="pill s1">${t('f_soon')}</em>` : ''}</div><div class="act"><a class="ib" href="tel:${j.phone}">${t('f_call')}</a><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, X.follow.msg(j, H()))}">${nm(X.follow)}</a>${j.followed ? '' : `<button type="button" class="ib pri" data-fdone="${j.id}">${t('f_mark')} ✓</button>`}</div></div>`; }).join('') : `<p class="empty">${t('none')}</p>`}</div>`;
 $$('[data-fdone]').forEach(b => b.onclick = () => { const A = DB.items(); A.find(x => x.id === b.dataset.fdone).followed = DB.off(0); DB.save(A); render(); });
}

function input(f, j) {
 const v = j[f.k] ?? '', lab = `<span>${nm(f)}</span>`, cls = f.full ? ' class="full"' : '';
 if (f.type === 'select') return `<label${cls}>${lab}<select name="${f.k}">${f.opts.map(o => `<option value="${o.v}" ${o.v === v ? 'selected' : ''}>${nm(o)}</option>`).join('')}</select></label>`;
 if (f.type === 'textarea') return `<label class="full">${lab}<textarea name="${f.k}" rows="2">${esc(v)}</textarea></label>`;
 const ty = f.type === 'number' ? 'text" inputmode="numeric" dir="ltr' : f.type === 'tel' ? 'tel" dir="ltr' : f.type || 'text';
 return `<label${cls}>${lab}<input name="${f.k}" type="${ty}" value="${esc(v)}"></label>`;
}
function openItem(id) {
 const isNew = !id; openId = id;
 const j = isNew ? Object.assign({ id: '', name: '', phone: '', source: 'whatsapp', services: [], date: DB.off(0), time: '', total: 0, paid: 0, notes: '', status: FLOW[0] }, X.blank || {}) : DB.items().find(x => x.id === id);
 const i = FLOW.indexOf(j.status), left = (+j.total || 0) - (+j.paid || 0);
 const ms = isNew ? [] : X.msgs(j, H());
 const inp = (k, type = 'text', extra = '') => `<label><span>${t(k)}</span><input name="${k}" type="${type}" value="${esc(j[k] ?? '')}" ${extra}></label>`;
 $('#drawer').innerHTML = `<form id="jf">
 <header class="dh"><div><small>${isNew ? '' : j.id + ' · ' + t('created') + ' ' + fmtD(j.created)}</small><h2>${isNew ? t('d_new') + ' · ' + nm(X.item) : esc(j.name)}</h2>${isNew ? '' : `<p>${esc(line(j))}</p>`}</div><button type="button" class="x" data-close aria-label="${t('close')}">×</button></header>
 ${isNew ? '' : `<div class="steps" style="grid-template-columns:repeat(${FLOW.length},1fr)">${FLOW.map((s, k) => `<button type="button" data-st="${s}" class="${k <= i ? 'done' : ''} ${s === j.status ? 'cur' : ''}"><i></i><span>${stN(s)}</span></button>`).join('')}</div>
 <div class="qa">${ms.map(m => `<a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.text)}">${nm(m)}</a>`).join('')}<a class="ib" href="tel:${j.phone}">${t('call')}</a>${LOST && j.status !== LOST ? `<button type="button" class="ib" data-st="${LOST}">${nm(X.lost)}</button>` : ''}</div>`}
 <fieldset><legend>${t('d_cust')}</legend><div class="g2">${inp('name', 'text', 'required')}${inp('phone', 'tel', 'required dir="ltr"')}<label><span>${t('source')}</span><select name="source">${SRC.map(s => `<option value="${s}" ${s === j.source ? 'selected' : ''}>${t('src_' + s)}</option>`).join('')}</select></label>${X.fields.filter(f => f.grp === 'cust').map(f => input(f, j)).join('')}</div></fieldset>
 <fieldset><legend>${nm(X.infoLbl) || t('d_info')}</legend><div class="chips">${C.services.map(s => `<label class="chip"><input type="checkbox" name="sv" value="${s.id}" ${(j.services || []).includes(s.id) ? 'checked' : ''}><span>${nm(s)}</span></label>`).join('')}</div>
 <div class="g3">${inp('date', 'date')}${inp('time', 'time')}${X.fields.filter(f => f.grp !== 'cust').map(f => input(f, j)).join('')}</div></fieldset>
 ${X.money !== false ? `<fieldset><legend>${t('d_money')}</legend><div class="g3">${inp('total', 'text', 'inputmode="numeric" dir="ltr"')}${inp('paid', 'text', 'inputmode="numeric" dir="ltr"')}<label><span>${t('left')}</span><output id="left" class="${left > 0 ? 'due' : ''}">${money(left)}</output></label></div></fieldset>` : ''}
 <label class="full"><span>${t('notes')}</span><textarea name="notes" rows="3">${esc(j.notes)}</textarea></label>
 <footer class="df"><button type="submit" class="b pri">${t('save')}</button>${!isNew && X.print ? `<button type="button" class="b" id="prt">${nm(X.print)}</button>` : ''}<button type="button" class="b ghost" data-close>${t('close')}</button></footer>
 </form>`;
 $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').hidden = false;
 const f = $('#jf');
 f.oninput = () => { if (!f.total) return; const l = (+f.total.value.replace(/\D/g, '') || 0) - (+f.paid.value.replace(/\D/g, '') || 0); $('#left').textContent = money(l); $('#left').className = l > 0 ? 'due' : ''; };
 f.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f)); d.services = $$('[name=sv]:checked', f).map(x => x.value); delete d.sv;
  if (X.money !== false) { d.total = +String(d.total).replace(/\D/g, '') || 0; d.paid = +String(d.paid).replace(/\D/g, '') || 0; }
  X.fields.filter(x => x.type === 'number').forEach(x => d[x.k] = +String(d[x.k]).replace(/\D/g, '') || 0);
  d.phone = d.phone.replace(/\D/g, '');
  if (!d.name.trim() || d.phone.length < 8) { f.name.classList.toggle('bad', !d.name.trim()); f.phone.classList.toggle('bad', d.phone.length < 8); return; }
  if (isNew) DB.add(d); else { const A = DB.items(); Object.assign(A.find(x => x.id === id), d); DB.save(A); }
  toast(t('saved')); closeD(); render();
 };
 $$('[data-st]', $('#drawer')).forEach(b => b.onclick = () => { setStatus(id, b.dataset.st); openItem(id); });
 const p = $('#prt'); if (p) p.onclick = () => printIt(DB.items().find(x => x.id === id));
}
function closeD() { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#scrim').hidden = true; openId = null; }
function printIt(j) {
 const rows = X.fields.filter(f => fv(j, f.k)).map(f => `<tr><th>${nm(f)}</th><td>${esc(fv(j, f.k))}</td></tr>`).join('');
 $('#print').innerHTML = `<div class="pc"><header><img src="media/logo.svg" width="56" height="56" alt=""><div><h1>${nm(C.name)}</h1><p>${nm(X.print)} · ${j.id}</p></div></header>
 <table><tr><th>${t('name')}</th><td>${esc(j.name)}</td></tr><tr><th>${t('phone')}</th><td dir="ltr">${j.phone}</td></tr><tr><th>${t('date')}</th><td>${fmtD(j.date)} ${j.time || ''}</td></tr><tr><th>${t('services')}</th><td>${esc(svN(j))}</td></tr>${rows}${X.money !== false ? `<tr><th>${t('total')}</th><td>${money(j.total)}</td></tr><tr><th>${t('paid')}</th><td>${money(j.paid)}</td></tr><tr><th>${t('left')}</th><td>${money(j.total - j.paid)}</td></tr>` : ''}</table>
 <h2>${t('notes')}</h2><p class="nt">${esc(j.notes) || '&nbsp;'}</p><p class="sg">${t('sign')}: ________________________</p><p class="ft">${C.phoneShow || C.waShow} · WhatsApp</p></div>`;
 window.print();
}

document.addEventListener('click', e => {
 const a = e.target.closest('[data-adv]');
 if (a) { e.stopPropagation(); const j = DB.items().find(x => x.id === a.dataset.adv); setStatus(j.id, FLOW[FLOW.indexOf(j.status) + 1]); return; }
 const o = e.target.closest('[data-open]'); if (o && !e.target.closest('a')) { openItem(o.dataset.open); return; }
 if (e.target.closest('[data-close]') || e.target.id === 'scrim') closeD();
 if (e.target.closest('#nav a')) $('#side').classList.remove('open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(); });
addEventListener('hashchange', () => { closeD(); view = location.hash.slice(1) || 'dash'; if (!VIEWS.includes(view)) view = 'dash'; render(); });
addEventListener('storage', () => render());
$('#newItem').onclick = () => openItem(null);
$('#q').oninput = e => { q = e.target.value.trim(); if (view === 'dash') { view = 'board'; location.hash = 'board'; } else render(); };
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(LK, lang); render(); if (openId) openItem(openId); };
$('#reset').onclick = () => { if (confirm(t('resetQ'))) { DB.reset(); render(); } };
$('#menu').onclick = () => $('#side').classList.toggle('open');
render();
})();
