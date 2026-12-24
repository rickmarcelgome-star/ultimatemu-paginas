// Conquistas de teste: as 52 do jogo (dados.js), liberadas em ordem, em 3 desenhos.
const ELOS = [['Bronze','#d98348','Bronze'],['Prata','#c3cede','Prata'],['Ouro','#f2bd45','Ouro'],['Épico','#b573ff','Epico'],['Lendário','#ff7a45','Lendario'],['Ultimate','#4fb4ff','Ultimate']];
const CATS = [['Cosmetico','Visual'],['QoL','Praticidade'],['Economia','Economia'],['Sobrevivencia','Sobrevivência'],['XpDrop','XP e drop'],['FarmCombate','Contra monstro'],['Progressao','Progressão'],['Chaos','Chaos Machine'],['Conveniencia','Conveniência'],['Especial','Especial']];
const AURAS = [2,12,22,32,42,52];
let feitas = 33, aura = 22, eloSel = 3, conqSel = 34;
const doElo = e => CONQ.filter(c => c[1] === e), estado = s => s <= feitas ? 'ok' : s === feitas + 1 ? 'prox' : 'nao';
const icone = c => `img/cat-${CATS[c[2]][0]}.webp`, brasao = e => `img/brasao-${ELOS[e][2]}.webp`;
const SOMAS = [['Experiência','+',10,'%',[23,33,44]],['Drop geral','+',1,'%',[13,26,50]],['HP máximo','+',2,'%',[30,38,40]],['MP e SD máximos','+',2,'%',[7,27,43]],['Chaos Machine','+',2.5,'%',[25,35]],['Custo do /move','−',5,'%',[8,28]],['Zen de monstro','+',3,'%',[34]],['Dano em monstro','+',2,'%',[14]]];
const somas = () => SOMAS.map(([n, s, v, u, l]) => { const t = l.filter(x => x <= feitas).length * v, m = l.length * v; return [n, t ? s + String(t).replace('.', ',') + u : '—', t / m]; });
function detalhe(c, grande) {
 const e = estado(c[0]), [n, cor] = ELOS[c[1]];
 return `<div class="det ${e}" style="--el:${cor}"><div class="medal g"><img src="${AURAS.includes(c[0]) || c[2] === 0 ? brasao(c[1]) : icone(c)}"></div><small>${String(c[0]).padStart(2, '0')} · ${n} · ${CATS[c[2]][1]}</small><h3>${c[3]}</h3><strong>${c[4]}</strong><p>${c[5]}</p>${
 e === 'ok' ? (AURAS.includes(c[0]) ? `<button class="b-aura ${aura === c[0] ? 'on' : ''}" data-a="${c[0]}">${aura === c[0] ? 'Aura ligada' : 'Ligar aura'}</button>` : '<div class="selo">Ativa na sua conta</div>') : e === 'prox' ? '<div class="custo"><span>Precisa de</span><b>91,7 bi de XP</b></div><div class="xp4"><i style="width:41.5%"></i></div><span class="ja4">Você já tem 38,0 bi</span>' : `<div class="selo off">Libera depois da ${String(c[0] - 1).padStart(2, '0')}</div>`}</div>`;
}
const auraBarra = () => `<div class="auras"><small>Aura</small>${AURAS.map((s, e) => `<button data-a="${s}" class="${aura === s ? 'on' : ''}" ${s > feitas ? 'disabled' : ''} title="${s > feitas ? 'Bloqueada' : 'Aura ' + ELOS[e][0]}" style="--el:${ELOS[e][1]}"><img src="${brasao(e)}" alt="Aura ${ELOS[e][0]}"></button>`).join('')}</div>`;

function desenhaConq(id, palco) {
 palco.className = 'palco conq ' + id; eloAntes = -1; palco.onpointerdown = palco.onpointermove = palco.onpointerup = palco.onpointerleave = palco.oncontextmenu = palco.onwheel = null; INV = null; document.getElementById('dica').classList.remove('on');
 const rec = () => { const m = palco.querySelector('.miolo'); C[id](m); };
 palco.innerHTML = `<div class="cena"></div><div class="veu"></div><canvas class="brasas" width="1600" height="900"></canvas>${id === 'c3' ? '<div class="fundo"></div><img class="moldura" src="img/moldura-ouro.webp">' : ''}<div class="miolo"></div><div class="raio"></div>`;
 palco.onclick = e => {
  const t = e.target, el = t.closest('[data-elo]'), cq = t.closest('[data-c]'), au = t.closest('[data-a]');
  if (t.closest('.b-lib')) { const s = feitas + 1; feitas = s; conqSel = s; eloSel = CONQ[s - 1][1]; palco.classList.remove('ganhou'); void palco.offsetWidth; palco.style.setProperty('--el', ELOS[eloSel][1]); palco.classList.add('ganhou'); rec(); const d = palco.querySelector(`[data-c="${s}"]`); if (d) d.classList.add('novo'); }
  else if (au && !au.disabled) { const a = +au.dataset.a; aura = aura === a ? 0 : a; rec(); }
  else if (cq && !(palco.andou > 6)) { conqSel = +cq.dataset.c; rec(); }
  else if (el) { eloSel = +el.dataset.elo; conqSel = doElo(eloSel).find(c => c[0] > feitas)?.[0] && eloSel === CONQ[Math.min(51, feitas)][1] ? feitas + 1 : doElo(eloSel)[0][0]; palco.irElo && palco.irElo(eloSel); rec(); }
 };
 palco.irElo = null; if (id === 'c2') trilha(palco); C[id](palco.querySelector('.miolo')); brasas(palco.querySelector('.brasas'), id === 'c2' ? ['#ffd890', '#8fb8ff'] : ['#ffb04a', '#ff6a3a'], 40);
}
let eloAntes = -1;
const C = {
 // 4: astrolabio (une os brasoes do 1 com o caminho do 2)
 c4(m) {
  const l = doElo(eloSel), n = l.length, f = l.filter(c => c[0] <= feitas).length, cor = ELOS[eloSel][1], gira = eloAntes !== eloSel; eloAntes = eloSel; m.parentNode.style.setProperty('--el', cor);
  const R = 236, volta = 2 * Math.PI * R, arco = n > 2 ? Math.max(0, Math.min(f, n - 1)) / n * volta : f > 1 ? volta / 2 : 0;
  m.innerHTML = `<div class="tit"><h1>Conquistas</h1></div>
  <svg class="arco4" viewBox="-300 -300 600 600"><circle r="${R}" class="a0"/><circle r="${R}" class="a1" stroke-dasharray="${arco} ${volta}" transform="rotate(${n > 2 ? -90 : 180})"/></svg>
  <div class="centro ${f ? '' : 'nao'}"><img src="${brasao(eloSel)}" alt=""><b>${ELOS[eloSel][0]}</b><span>${f === n ? 'completo' : f + ' de ' + n}</span></div>
  <div class="roda ${gira ? 'gira' : ''}">${l.map((c, i) => `<button data-c="${c[0]}" class="m4 ${estado(c[0])} ${c[0] === conqSel ? 'on' : ''}" style="--a:${n > 2 ? i * 360 / n : i ? 90 : -90}deg"><span><img class="q" src="img/k-med${eloSel}.webp" alt=""><img class="d" src="${icone(c)}" alt=""></span><em>${c[3]}</em></button>`).join('')}</div>
  <button class="x4" title="No jogo, fecha a janela"></button><section class="pl som"><h3>Seus bônus</h3><div class="barra4"><i style="width:${feitas / 52 * 100}%"></i></div><p><b>${feitas}</b> de 52 conquistas</p><div class="resumo">${somas().map(s => `<div class="${s[2] ? '' : 'z'}"><span>${s[0]}</span><b>${s[1]}</b></div>`).join('')}</div><p class="vip4">VIP inativo: bônus pausados</p></section>
  <section class="pl dt">${detalhe(CONQ[conqSel - 1])}</section>
  <nav class="elos4">${ELOS.map((e, i) => { const q = doElo(i), k = q.filter(c => c[0] <= feitas).length; return `<button data-elo="${i}" class="${i === eloSel ? 'on' : ''} ${k ? '' : 'nao'}" style="--el:${e[1]}"><img src="${brasao(i)}" alt=""><b>${e[0]}</b></button>`; }).join('')}</nav>${auraBarra()}`;
 },
 // 1: salao dos seis brasoes
 c1(m) {
  const pct = feitas / 52; m.innerHTML = `<header><h1>Conquistas</h1><div class="total"><b>${feitas}</b><span>de 52</span><i><u style="width:${pct * 100}%"></u></i></div></header>
  <div class="pedestais">${ELOS.map((e, i) => { const l = doElo(i), f = l.filter(c => c[0] <= feitas).length; return `<button data-elo="${i}" class="${i === eloSel ? 'on' : ''} ${f ? '' : 'nao'}" style="--el:${e[1]}"><img src="${brasao(i)}" alt=""><b>${e[0]}</b><span>${f === l.length ? 'completo' : f + ' de ' + l.length}</span></button>`; }).join('')}</div>
  <div class="cartas" style="--el:${ELOS[eloSel][1]}">${doElo(eloSel).map(c => `<button data-c="${c[0]}" class="carta ${estado(c[0])} ${c[0] === conqSel ? 'on' : ''}"><img src="${icone(c)}" alt=""><span><b>${c[3]}</b><small>${CATS[c[2]][1]}</small></span><strong>${c[4]}</strong></button>`).join('')}</div>
  <aside>${detalhe(CONQ[conqSel - 1])}${auraBarra()}</aside>
  <footer>${somas().slice(0, 6).map(s => `<div class="${s[2] ? '' : 'z'}"><span>${s[0]}</span><b>${s[1]}</b></div>`).join('')}</footer>`;
 },
 // 2: caminho das estrelas
 c2(m) {
  const p = m.parentNode, t = p.tr; if (!m.firstChild) m.innerHTML = `<header><h1>Caminho das Conquistas</h1><nav></nav><div class="total"></div></header><div class="vista"><div class="mundo" style="width:${t.W}px"><svg width="${t.W}" height="620"><path class="p0" d="${t.d}"/><path class="p1" d="${t.d}"/></svg><div class="nos"></div></div></div><div class="rod"></div>`;
  m.querySelector('nav').innerHTML = ELOS.map((e, i) => `<button data-elo="${i}" class="${i === eloSel ? 'on' : ''}" style="--el:${e[1]}">${e[0]}</button>`).join('');
  m.querySelector('.total').innerHTML = `<b>${feitas}</b><span>de 52</span>`;
  m.querySelector('.nos').innerHTML = CONQ.map((c, i) => { const [x, y] = t.p[i], g = c[0] % 10 === 1, e = estado(c[0]); return `<button data-c="${c[0]}" class="no ${e} ${g ? 'porta' : ''} ${c[0] === conqSel ? 'on' : ''} ${i % 2 ? 'cima' : ''}" style="left:${x}px;top:${y}px;--el:${ELOS[c[1]][1]}"><span class="medal"><img src="${g ? brasao(c[1]) : icone(c)}" alt=""></span><em>${g ? 'Elo ' + ELOS[c[1]][0] : c[3]}</em><i>${c[4]}</i></button>`; }).join('');
  const sv = m.querySelector('.p1'), L = sv.getTotalLength(); let a = 0, b = L; const alvo = t.p[Math.min(51, feitas - 1)][0]; for (let k = 0; k < 22; k++) { const c = (a + b) / 2; sv.getPointAtLength(c).x < alvo ? a = c : b = c; } sv.style.strokeDasharray = `${a} ${L}`;
  m.querySelector('.rod').innerHTML = detalhe(CONQ[conqSel - 1]) + `<div class="resumo">${somas().map(s => `<div class="${s[2] ? '' : 'z'}"><span>${s[0]}</span><b>${s[1]}</b></div>`).join('')}</div>` + auraBarra();
 },
 // 3: mural de medalhas
 c3(m) {
  m.innerHTML = `<h2 style="left:150px;top:140px">Mural de Conquistas</h2><div class="total"><i><u style="width:${feitas / 52 * 100}%"></u></i><b>${feitas}<span> de 52</span></b></div>
  <div class="mural">${ELOS.map((e, i) => `<div class="fila ${i === eloSel ? 'on' : ''}" style="--el:${e[1]}"><button data-elo="${i}"><img src="${brasao(i)}" alt=""><b>${e[0]}</b></button><div>${doElo(i).map(c => `<button data-c="${c[0]}" class="medal ${estado(c[0])} ${c[0] === conqSel ? 'on' : ''}" title="${c[3]}"><img src="${icone(c)}" alt="${c[3]}"></button>`).join('')}${i === 5 ? '<p>As duas últimas: o título máximo e o Legado Ultimate, com baú e reset em qualquer lugar.</p>' : ''}</div></div>`).join('')}</div>
  <aside>${detalhe(CONQ[conqSel - 1])}<div class="resumo">${somas().slice(0, 5).map(s => `<div class="${s[2] ? '' : 'z'}"><span>${s[0]}</span><i><u style="width:${s[2] * 100}%"></u></i><b>${s[1]}</b></div>`).join('')}</div>${auraBarra()}</aside>`;
 },
};
function trilha(palco) {
 const p = []; let x = 150; for (let i = 0; i < 52; i++) { const g = i % 10 === 0; if (g && i) x += 60; p.push([x, 292 + Math.sin(i * .72) * 116 + Math.sin(i * .23) * 52]); x += g ? 178 : 124; }
 let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 1; i < 52; i++) { const [a, b] = p[i - 1], [c, e] = p[i], k = (c - a) / 2; d += ` C${a + k} ${b} ${c - k} ${e} ${c} ${e}`; }
 palco.tr = { p, d, W: x + 120 }; let pos = p[feitas][0] - 800, alvo = pos, arr = null; const lim = v => Math.max(0, Math.min(palco.tr.W - 1600, v)); alvo = pos = lim(pos); const cena = palco.querySelector('.cena');
 palco.irElo = e => { alvo = lim(p[e * 10][0] - 420); };
 (function anda() { if (!palco.classList.contains('c2') || palco.tr.p !== p) return; pos += (alvo - pos) * .13; const w = palco.querySelector('.mundo'); if (w) w.style.transform = `translateX(${-pos}px)`; cena.style.transform = `scale(1.12) translateX(${(.5 - pos / (palco.tr.W - 1600)) * 120}px)`; requestAnimationFrame(anda); })();
 palco.onwheel = e => { e.preventDefault(); alvo = lim(alvo + (e.deltaY || e.deltaX) * 1.4); };
 palco.onpointerdown = e => { palco.andou = 0; if (e.target.closest('.vista')) arr = [e.clientX, alvo]; };
 palco.onpointermove = e => { if (!arr) return; const k = palco.getBoundingClientRect().width / 1600, dx = (e.clientX - arr[0]) / k; palco.andou = Math.max(palco.andou, Math.abs(dx)); alvo = lim(arr[1] - dx); };
 palco.onpointerup = palco.onpointerleave = () => { arr = null; };
}
