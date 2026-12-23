/* Nova engine v3 - kit. NOVA() expands short [en, ar] content into the full site + CRM shape. KIT.feat() builds an interactive feature. */
const P = a => a ? (Array.isArray(a) ? { en: a[0], ar: a[1] ?? a[0] } : a) : undefined;
const G = m => typeof m === 'number' ? { img: 'media/g' + m + '.jpg' } : /\.(jpg|png)$/.test(m) ? { img: 'media/' + m } : { v: m };
function NOVA(o) {
 const X = o.crm, tr = { en: {}, ar: {} }, ctr = { en: {}, ar: {} };
 const put = (t, k, v) => { t.en[k] = v[0]; t.ar[k] = v[1] ?? v[0]; };
 Object.entries(o.t).forEach(([k, v]) => put(tr, k, v));
 put(tr, 'demoNote', o.note || [`A private demo by Nova Digital Foundry for ${o.name[0]}. Photos come from the business's public Google profile (enhanced), videos are free Pexels clips for display only, and reviews are real Google reviews.`, `نموذج تجريبي خاص من Nova Digital Foundry لصالح ${o.name[1]}. الصور من صفحة النشاط العامة على جوجل (بعد تحسينها)، ومقاطع الفيديو لقطات مجانية من Pexels للعرض فقط، والتقييمات حقيقية من جوجل.`]);
 Object.entries(X.w || {}).forEach(([k, v]) => put(ctr, k, v));
 const opt = a => a.map(x => ({ v: x[0], en: x[1], ar: x[2] ?? x[1] }));
 const TY = { s: 'select', n: 'number', d: 'date', t: 'text', a: 'textarea', h: 'times' };
 const fld = f => { const [k, ty, n, e = {}] = f, r = Object.assign({ k, type: TY[ty] }, P(n), e); if (ty === 's') r.opts = opt(e.opts); if (ty === 't') delete r.type; if (e.ph) r.ph = P(e.ph); return r; };
 const fill = (s, j, h) => s.replace(/\{(\w+)\}/g, (_, k) => k === 'name' ? j.name.split(' ')[0] : k === 'date' ? h.fmtD(j.date) : k === 'time' ? (j.time || '') : k === 'svc' ? h.svN(j) : k === 'id' ? j.id : k === 'left' ? h.money((+j.total || 0) - (+j.paid || 0)) : (h.fv(j, k) || '')).replace(/ +([,.،])/g, '$1');
 const L = h => h.lang === 'ar' ? 1 : 0;
 return {
  key: o.key, lang: 'en', name: P(o.name), sub: P(o.sub), title: P(o.title), look: o.look || {}, order: o.order,
  phone: o.phone, phoneShow: o.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3'), wa: '2' + o.phone,
  soc: o.soc, rating: o.rating, ratingTxt: { en: o.count + ' Google reviews', ar: o.count + ' تقييمًا على جوجل' },
  stats: o.stats.map(s => ({ v: s[0], va: ARV[s[0]] || s[0], en: s[1], ar: s[2] })), marquee: { en: o.marquee[0].split('|'), ar: o.marquee[1].split('|') },
  hero: Object.assign({ mode: 'cine' }, o.hero), big: o.big,
  cats: o.cats.map(c => Object.assign({ id: c[0] }, P(c[1]))),
  services: o.services.map(s => Object.assign({ id: s[0], cat: s[1] }, G(s[2]), P(s[3]), { dEn: s[4][0], dAr: s[4][1], meta: s[5] ? [P(s[5])] : null, incEn: s[6][0].split('|'), incAr: s[6][1].split('|') })),
  works: o.works.map(w => Object.assign({ v: w[0] }, P(w[1]), { sEn: w[2][0], sAr: w[2][1] })),
  wall: o.wall.map(w => Array.isArray(w) ? Object.assign(G(w[0]), P(w[1])) : G(w)),
  why: o.why.map(w => Object.assign(P(w[0]), { dEn: w[1][0], dAr: w[1][1] })),
  reviews: o.reviews.map(r => ({ n: r[0], en: r[1], ar: r[2] })),
  visit: { addr: P(o.visit.addr), hours: P(o.visit.hours), note: P(o.visit.note), q: o.visit.q, map: 'https://www.google.com/maps/search/?api=1&query=' + (o.visit.mapq ? encodeURIComponent(o.visit.mapq) : o.visit.q) },
  form: { svcLabel: P(o.form.label), svcReq: o.form.req, fields: o.form.fields.map(fld) },
  T: tr,
  crm: {
   prefix: X.prefix, start: X.start, money: X.money !== false, item: P(X.item), flow: X.flow.map(f => ({ id: f[0], en: f[1], ar: f[2] })), doneId: X.done, lostId: 'lost', lost: P(X.lost || ['Cancelled', 'ملغي']),
   kpi: X.kpi, kpiExtra: X.extra ? (I, h) => X.extra.map(([l, f]) => [l[L(h)], f(I)]) : null,
   sources: X.sources.split(' '), fields: X.fields.map(fld), blank: X.blank || {}, custCol: X.custCol,
   line: (j, h) => X.line ? X.line.map(k => k === 'svc' ? h.svN(j) : h.fv(j, k)).filter(Boolean).join(' · ') : h.svN(j),
   msgs: (j, h) => X.msgs.map(m => Object.assign({}, P(m[0]), { text: fill(m[1 + L(h)], j, h) })),
   follow: Object.assign({ days: X.follow[0] }, P(X.follow[1]), { msg: (j, h) => fill(X.follow[2 + L(h)], j, h) }),
   print: P(X.print), T: ctr,
   seed: X.seed.map(s => Object.assign({ name: s[0], phone: s[1], services: s[2].split('|').filter(Boolean), d: s[3], time: s[4], status: s[5], source: s[6], total: s[8] || 0, paid: s[9] || 0 }, s[7]))
  }
 };
}
const ARV = {"24 h": "24 ساعة", "A/C": "مكيّفة", "By hand": "يدوي", "1 of 1": "قطعة واحدة", "Eng. Yasser": "م. ياسر", "1870s": "1870", "Zamalek": "الزمالك", "Your name": "اسمك", "One": "واحد", "On": "التزام", "Two brothers": "شقيقان", "Open air": "هواء طلق", "One team": "فريق واحد", "Made": "تفصيل", "Villa 152": "فيلا 152", "Family": "عائلة", "Korba": "الكوربة", "Vet": "بيطري", "Dog cab": "تاكسي", "Private": "خاص", "Dokki": "الدقي", "Fri": "الجمعة", "Ahmed Orabi": "أحمد عرابي", "18K": "عيار 18", "9 PM": "9 م", "2 AM": "2 ص", "11 PM": "11 م", "12–11 PM": "12–11 م", "10 AM": "10 ص", "3 AM": "3 ص", "2–10 PM": "2–10 م", "12 AM": "12 ص", "4–9 PM": "4–9 م", "8 AM": "8 ص"};
const KIT = {
 feat(F) {
  const st = F.st || {};
  const mk = ctx => {
   const i = ctx.lang === 'ar' ? 1 : 0, tx = a => Array.isArray(a) ? (a[i] ?? a[0]) : a;
   const on = (k, v) => Array.isArray(st[k]) ? st[k].includes(v) : String(st[k]) === String(v);
   return { ctx, st, i, tx, $: ctx.$, $$: ctx.$$,
    lab: a => `<p class="k-l">${tx(a)}</p>`,
    seg: (k, opts) => `<div class="k-seg" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}">${tx(o[1])}</button>`).join('')}</div>`,
    thumbs: (k, opts, cls = '') => `<div class="k-th ${cls}" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}"><img src="media/${o[2]}" alt="" loading="lazy"><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    sw: (k, opts) => `<div class="k-sw" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}" title="${tx(o[1])}"><i style="background:${o[2]}"></i><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    num: (k, min, max, step = 1) => `<div class="k-num" data-num="${k}" data-min="${min}" data-max="${max}" data-step="${step}"><button type="button" data-d="-1" aria-label="-">−</button><b>${st[k]}</b><button type="button" data-d="1" aria-label="+">+</button></div>`,
    form: o => `<div class="k-form"><div class="k-2"><label><span>${tx(['Name', 'الاسم'])}</span><input id="kN" autocomplete="name"></label><label><span>${tx(['WhatsApp', 'واتساب'])}</span><input id="kP" dir="ltr" inputmode="tel" autocomplete="tel"></label></div>
     ${o.day !== false ? `<div class="k-2"><label><span>${tx(o.day || ['Day', 'اليوم'])}</span><input id="kD" type="date" min="${ctx.DB.off(0)}" value="${ctx.DB.off(o.def ?? 1)}"></label>${o.times ? `<label><span>${tx(['Time', 'الساعة'])}</span><select id="kT">${o.times.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}</div>` : ''}
     <button type="button" class="btn pri wide" id="kB">${tx(o.btn)}</button><p class="err" id="kE" hidden>${tx(['Please add your name and number.', 'يرجى كتابة الاسم ورقم الهاتف.'])}</p><div class="k-ok" id="kO" hidden></div></div>`
   };
  };
  return {
   render(ctx) { const k = mk(ctx); return `<div class="feat"><div class="head"><p class="kick">${k.tx(F.head[0])}</p><h2>${k.tx(F.head[1])}</h2><p class="lead">${k.tx(F.head[2])}</p></div>${F.html(k)}</div>`; },
   after(ctx) {
    const k = mk(ctx), root = ctx.$('#feature'), $ = ctx.$;
    const mark = key => ctx.$$('[data-k="' + key + '"]', root).forEach(b => { const v = b.dataset.v, y = Array.isArray(st[key]) ? st[key].includes(v) : String(st[key]) === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
    const draw = key => { F.draw && F.draw(k, key); };
    k.draw = draw; k.mark = mark;
    root.onclick = e => {
     const b = e.target.closest('[data-k]'), n = e.target.closest('[data-num] [data-d]');
     if (b) { const key = b.dataset.k, v = b.dataset.v; if (Array.isArray(st[key])) st[key] = st[key].includes(v) ? st[key].filter(x => x !== v) : [...st[key], v].slice(-(F.max?.[key] || 99)); else st[key] = v; mark(key); draw(key); }
     if (n) { const w = n.parentNode, key = w.dataset.num; st[key] = Math.max(+w.dataset.min, Math.min(+w.dataset.max, st[key] + n.dataset.d * w.dataset.step)); w.querySelector('b').textContent = st[key]; draw(key); }
    };
    F.bind && F.bind(k); draw();
    ctx.watch(root);
    const B = $('#kB'); if (B) B.onclick = () => {
     const n = $('#kN').value.trim(), ph = $('#kP').value.replace(/\D/g, ''), okN = n.length > 1, okP = ph.length >= 8;
     $('#kN').classList.toggle('bad', !okN); $('#kP').classList.toggle('bad', !okP); $('#kE').hidden = okN && okP; if (!okN || !okP) return;
     const it = ctx.DB.add(Object.assign({ name: n, phone: ph, date: $('#kD')?.value || ctx.DB.off(0), time: $('#kT')?.value || '', status: C.crm.flow[0].id, source: 'website' }, F.rec(k)));
     const m = `${k.tx(C.name.en ? [C.name.en, C.name.ar] : '')} · ${it.id}\n${n}\n${F.msg(k)}${$('#kD') ? '\n' + it.date + (it.time ? ' ' + it.time : '') : ''}`;
     $('#kO').hidden = false; $('#kO').innerHTML = `<b>✓ ${k.tx(['Received. Your reference is', 'تم الاستلام. رقم الطلب'])} <bdi>${it.id}</bdi></b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(m)}">${k.tx(['Send on WhatsApp', 'إرسال على واتساب'])}</a>`;
    };
   }
  };
 }
};
