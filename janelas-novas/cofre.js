'use strict';
// Banco de Joias "Cofre": as 14 joias em volta, a escolhida grande no centro e a bolsa ao lado. pq = versao pequena.
function desenhaCofre(palco, pq) {
 INV = null; palco.className = 'palco later m2 cn5 z-cof' + (pq ? ' pqc' : ''); palco.oncontextmenu = palco.onwheel = palco.oninput = palco.onpointerdown = palco.onpointermove = palco.onpointerup = null;
 palco.innerHTML = `<div class="cena5" style="background-image:url(img/${pq ? 'jogo' : 'h/s-salao'}.webp)"></div><div class="som5"></div><canvas class="brasas" width="1600" height="900"></canvas><div class="meio5"></div><button class="b-x" aria-label="Fechar">✕</button><div class="aviso" role="status"></div>`;
 if (pq) brasaId++; else brasas(palco.querySelector('.brasas'), ['#5fb0ff', '#ffd08a'], 55);
 const cx = palco.querySelector('.meio5'), N = JO.length; let avT, ocup = 0;
 const fala = t => { const a = palco.querySelector('.aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(avT); avT = setTimeout(() => a.classList.remove('on'), 2300); };
 const q = () => QT[B.q], livres = () => LIVRES.length - JO.reduce((a, x) => a + x.b + x.p.length, 0), naB = j => j.b + j.p.reduce((a, k) => a + k, 0);
 const podeDep = j => B.un ? j.b >= q() : j.p.includes(q()), podeRet = j => j.q >= q() && livres() >= (B.un ? q() : 1);
 const bt = (d, t, off, az, tit) => `<button class="bt ${az ? 'azul' : ''}" ${d} ${off ? 'disabled' : ''} title="${tit}">${t}</button>`;
 const tela = () => { const j = JO[B.s], tot = JO.reduce((a, x) => a + naB(x), 0);
  return `<div class="molc"></div><div class="titc"><h1>Banco de Joias</h1></div>
  <div class="rodac"><i class="luzc"></i><img class="anelc" src="img/a-anel.webp" alt=""><i class="anc"></i>${JO.map((x, i) => `<button class="jc ${i === B.s ? 'on' : ''} ${x.q ? '' : 'zero'}" data-j="${i}" title="${x.n}" style="--g:${i * 360 / N}deg"><span><img src="img/${x.ic}.webp" alt=""><b>${nn(x.q)}</b></span><small>${curto(x.n)}</small></button>`).join('')}<div class="grc ${/^j-/.test(j.ic) ? 'peq' : ''}" data-kk="${B.s}"><img src="img/${j.ic}.webp" alt=""></div></div>
  <div class="nomc"><h3>${j.n}</h3><p><span>No banco <b>${nn(j.q)}</b></span><span>Na bolsa <b>${naB(j)}</b></span></p></div>
  <div class="ctc"><div class="sel-c">${[['1', 'Unidade'], ['0', 'Pack']].map(x => `<button data-un="${x[0]}" class="${B.un === (x[0] === '1') ? 'on' : ''}">${x[1]}</button>`).join('')}</div><div class="sel-c qtc">${QT.map((k, i) => `<button data-q="${i}" class="${B.q === i ? 'on' : ''}" ${!B.un && !i ? 'disabled' : ''}>${k}</button>`).join('')}</div>
  <div class="btc">${bt('data-dep', 'Depositar', !podeDep(j), 1, 'Guarda no banco')}${bt('data-max', 'Depositar tudo', !naB(j), 0, 'Guarda todas as ' + j.n)}${bt('data-ret', 'Retirar', !podeRet(j), 1, 'Põe na bolsa')}</div></div>
  <section class="bolc"><h3>Bolsa</h3>${bolsaJ()}<div class="pec">${zenJ}${bt('data-todas', 'Guardar todas', !tot, 0, 'Guarda no banco todas as joias da bolsa')}</div><p class="dcc">Botão direito guarda ou retira 1</p></section>`; };
 const pinta = () => suave(cx, tela()); pinta();
 // Joias voando entre a bolsa e o banco.
 const voa = (de, para, ic, n) => { const P = palco.getBoundingClientRect(), z = P.width / 1600; for (let k = 0; k < Math.min(n, 7); k++) { const g = document.createElement('img'); g.className = 'voc'; g.src = `img/${ic}.webp`; g.style.left = (para.x + para.width / 2 - P.x) / z + 'px'; g.style.top = (para.y + para.height / 2 - P.y) / z + 'px'; palco.appendChild(g); g.animate([{ translate:`${(de.x + de.width / 2 - para.x - para.width / 2) / z}px ${(de.y + de.height / 2 - para.y - para.height / 2) / z}px`, scale:.7 }, { translate:'0 0', scale:1, opacity:1, offset:.88 }, { opacity:0 }], { duration:480, delay:k * 55, fill:'both', easing:'cubic-bezier(.4,0,.2,1)' }).onfinish = () => g.remove(); } };
 const R = s => (cx.querySelector(s) || cx.querySelector('.bolc')).getBoundingClientRect();
 const guarda = (i, n, pack) => { const j = JO[i], de = R(`.jb[data-j="${i}"]`); if (pack) { const k = j.p.indexOf(n); if (k < 0) return 0; j.p.splice(k, 1); } else { if (j.b < n) return 0; j.b -= n; } j.q += n; voa(de, R(`.jc[data-j="${i}"]`), j.ic, pack ? 1 : n); return n; };
 const retira = (i, n, pack) => { const j = JO[i]; if (j.q < n) return fala('Não tem tudo isso no banco'), 0; if (livres() < (pack ? 1 : n)) return fala('Bolsa cheia'), 0; j.q -= n; if (pack) j.p.push(n); else j.b += n; const de = R(`.jc[data-j="${i}"]`); pinta(); voa(de, R(`.jb[data-j="${i}"]`), j.ic, pack ? 1 : n); return n; };
 const tudo = i => { const j = JO[i], n = naB(j); if (!n) return 0; const de = R(`.jb[data-j="${i}"]`); j.b = 0; j.p = []; j.q += n; voa(de, R(`.jc[data-j="${i}"]`), j.ic, n); return n; };
 palco.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, j = JO[B.s];
  if (d.j !== undefined) B.s = +d.j; else if (d.un) { B.un = d.un === '1'; if (!B.un && !B.q) B.q = 1; } else if (d.q) B.q = +d.q;
  else if ('dep' in d) { if (guarda(B.s, q(), !B.un)) fala(`${B.un ? '' : 'Pack de '}${q()} ${j.n} no banco`); } else if ('max' in d) { const n = tudo(B.s); fala(`${n} ${j.n} no banco`); } else if ('ret' in d) { if (retira(B.s, q(), !B.un)) fala(`${B.un ? '' : 'Pack de '}${q()} ${j.n} na bolsa`); return; }
  else if ('todas' in d) { let n = 0; JO.forEach((_, i) => n += tudo(i)); fala(`${n} joias guardadas`); } else if (b.classList.contains('b-x') || b.classList.contains('abre9')) return abre9(palco, 'Banco de Joias'); else return; pinta(); };
 palco.oncontextmenu = e => { e.preventDefault(); const b = e.target.closest('[data-j]'); if (!b) return; const i = +b.dataset.j; B.s = i; if (b.classList.contains('jb')) { const em = b.querySelector('em'), n = em ? +em.textContent.slice(1) : 1; if (guarda(i, n, !!em)) fala(`${em ? 'Pack de ' + n : '1'} ${JO[i].n} no banco`); pinta(); } else if (retira(i, 1)) fala(`1 ${JO[i].n} na bolsa`); else pinta(); };
}
