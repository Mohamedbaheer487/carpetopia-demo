/* In your room: photos of Carpetopia's own rugs, straightened and laid in true perspective on a real wooden floor, with the room's own light on top. */
window.FEATURE = (() => {
 const R = { tree: [['Tree of life', 'شجرة الحياة'], 'r-tree.jpg'], floral: [['Floral medallion', 'ميدالية زهور'], 'r-floral.jpg'], hall: [['Kashan medallion', 'ميدالية كاشان'], 'r-kashan.jpg'] };
 const S = { s: ['170 × 240', .66], m: ['200 × 300', .82], l: ['250 × 350', 1] };
 // floor corners on the photo (fractions): far-left, far-right, near-right, near-left for the largest rug
 const Q = [[.36, .705], [.67, .705], [.80, .955], [.15, .955]];
 const solve = (w, h, d) => { const s = [[0, 0], [w, 0], [w, h], [0, h]], A = [], B = []; s.forEach(([x, y], i) => { const [u, v] = d[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v); });
  for (let i = 0; i < 8; i++) { let m = i; for (let r = i; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r; [A[i], A[m]] = [A[m], A[i]]; [B[i], B[m]] = [B[m], B[i]]; for (let r = 0; r < 8; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c < 8; c++) A[r][c] -= f * A[i][c]; B[r] -= f * B[i]; } }
  const x = B.map((b, i) => b / A[i][i]); return `matrix3d(${x[0]},${x[3]},0,${x[6]},${x[1]},${x[4]},0,${x[7]},0,0,1,0,${x[2]},${x[5]},0,1)`; };
 return KIT.feat({
  st: { rug: 'tree', size: 'l', turn: 'h' },
  head: [['In your room', 'في غرفتك'], ['Lay it down <em>before it arrives.</em>', 'افرشها <em>قبل أن تصل.</em>'], ['Real carpets from the gallery on a real floor. Change the rug, the size, the direction.', 'سجاد حقيقي من المعرض على أرضية حقيقية. غيّر السجادة والمقاس والاتجاه.']],
  html: k => `<div class="cp-r k-st" id="cpR"><img src="media/room.jpg" alt="${k.tx(['A bright room with a wooden floor', 'غرفة مضيئة بأرضية خشبية'])}"><img class="cp-i" id="cpI" alt=""><span class="cp-c" id="cpC"></span></div>
   <div class="k-g cp-g"><div class="k-card">${k.lab(['Carpet', 'السجادة'])}${k.thumbs('rug', Object.entries(R).map(([a, b]) => [a, b[0], b[1]]), 'cp-t')}</div><div class="k-card">${k.lab(['Size (cm)', 'المقاس (سم)'])}${k.seg('size', Object.entries(S).map(([a, b]) => [a, `<bdi dir="ltr">${b[0]}</bdi>`]))}${k.lab(['Direction', 'الاتجاه'])}${k.seg('turn', [['h', ['Across the room', 'بعرض الغرفة']], ['v', ['Towards the window', 'باتجاه النافذة']]])}</div>
   <div class="k-card">${k.form({ day: ['Bring it over on', 'موعد التجربة المنزلية'], def: 3, times: ['12:00', '14:00', '16:00', '18:00', '20:00'], btn: ['Try it at home', 'جرّبها في بيتي'] })}</div></div>`,
  draw: k => { const im = k.$('#cpI'), src = 'media/' + R[k.st.rug][1]; im.onload = () => k.lay(); if (!im.src.endsWith(src)) im.src = src; else k.lay(); k.$('#cpC').innerHTML = `${k.tx(R[k.st.rug][0])} · <bdi dir="ltr">${S[k.st.size][0]}</bdi>`; },
  bind: k => {
   k.lay = () => {
    const box = k.$('#cpR'), im = k.$('#cpI'), W = box.clientWidth, H = box.clientHeight, sc = Math.max(W / 1800, H / 1200), ox = (1800 * sc - W) / 2, oy = (1200 * sc - H) / 2; if (!im.naturalWidth) return;
    // homography of the unit floor, then pick a smaller centred rectangle on it
    const M = unit(Q), at = (u, v) => { const w = M[6] * u + M[7] * v + 1; return [((M[0] * u + M[1] * v + M[2]) / w) * 1800 * sc - ox, ((M[3] * u + M[4] * v + M[5]) / w) * 1200 * sc - oy]; };
    const s = S[k.st.size][1], hor = k.st.turn === 'h', wu = hor ? s : s * .62, hv = hor ? s : s * 1.0, u0 = .5 - wu / 2, v0 = 1 - hv - (1 - hv) * .35, c = [[u0, v0], [u0 + wu, v0], [u0 + wu, v0 + hv], [u0, v0 + hv]].map(x => at(...x)), d = hor ? [c[3], c[0], c[1], c[2]] : c;
    im.style.width = '400px'; im.style.height = 400 * im.naturalHeight / im.naturalWidth + 'px'; im.style.transform = solve(400, 400 * im.naturalHeight / im.naturalWidth, d);
   };
   const unit = q => { const m = solve(1, 1, q).slice(9, -1).split(',').map(Number); return [m[0], m[4], m[12], m[1], m[5], m[13], m[3], m[7]]; };
   addEventListener('resize', () => k.$('#cpI') && k.lay());
  },
  rec: k => ({ services: ['home'], rug: R[k.st.rug][0][0], rsize: S[k.st.size][0] }),
  msg: k => k.tx([`I would like to try "${R[k.st.rug][0][0]}" at home, ${S[k.st.size][0]} cm.`, `أود تجربة "${R[k.st.rug][0][1]}" في البيت، مقاس ${S[k.st.size][0]} سم.`])
 });
})();
