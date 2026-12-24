// Janela C (p1..p3) e Banco de Joias (b1..b3): mesmas funcoes do jogo, layouts diferentes, sempre a cor da barra.
const ATR = [['forca','Força','STR',3178],['agi','Agilidade','AGI',4220],['vit','Vitalidade','VIT',1600],['ene','Energia','ENE',1585],['cmd','Comando','CMD',0]];
const P = { pts:1250, add:[0,0,0,0,0], aba:'atr', auto:0, buff:0 };
const nn = v => Math.round(v).toLocaleString('pt-BR');
const tot = i => ATR[i][3] + P.add[i];
function numeros() { const f = tot(0), a = tot(1), v = tot(2), e = tot(3); return { dano:[f / 6, f / 4], tatk:a * 2.16, mag:[e / 9, e / 4], def:a / 2.83, tdef:a / 3, hp:v * 3.52, mana:e * 1.13, sd:24108 + (v - 1600) * 2, vel:301 + (a - 4220) / 50 }; }
const COMB = () => { const n = numeros(); return { Ataque:[['Dano', nn(n.dano[0]) + ' ~ ' + nn(n.dano[1])],['Taxa de ataque', nn(n.tatk)],['Dano de magia', nn(n.mag[0]) + ' ~ ' + nn(n.mag[1])]], Defesa:[['Defesa', nn(n.def)],['Taxa de defesa', nn(n.tdef)]], Vida:[['HP', nn(n.hp) + ' / ' + nn(n.hp)],['Mana', nn(n.mana) + ' / ' + nn(n.mana)],['SD', nn(n.sd)],['Velocidade de ataque', nn(n.vel)]] }; };
const BON = [['Chance de crítico',12,50],['Chance de excelente',9,40],['Chance de dano duplo',4,20],['Ignorar defesa',6,30],['Precisão',3,15],['Velocidade',22,75,''],['Tirar SD',5,25],['HP máximo',31,80],['Redução de dano',11.12,75],['Redução contra monstro',8,32],['Evitar golpe',6,25]];
const BUFF = [['Experiência extra','+30%'],['Drop de item extra','+15%'],['Recuperação de HP extra','—'],['Drop de Zen extra','+20%'],['Coletar Zen sozinho','Não']];
const CONTA = [['Classe','Blade Knight'],['Guild','—'],['Status','Normal'],['PK','OFF'],['Tipo de conta','VIP 1'],['Expira em','17/01/2027']];
const lin = L => L.map(l => `<div class="ln"><span>${l[0]}</span><b>${l[1]}</b></div>`).join('');
const atrHTML = (tam = 44) => ATR.map((a, i) => `<div class="atr ${i === 4 ? 'trava' : ''}" data-i="${i}" title="${i === 4 ? 'Só para Dark Lord' : ''}"><img src="img/n-at${i}.webp" width="${tam}" height="${tam}" alt=""><span>${a[1]}</span><b>${nn(tot(i))}${P.add[i] ? `<em>+${nn(P.add[i])}</em>` : ''}</b><button class="mais" data-mais="${i}" aria-label="Somar em ${a[1]}" ${i === 4 || !P.pts ? 'disabled' : ''}>+</button></div>`).join('');
const autoHTML = () => `<div class="auto"><span>Distribuir sozinho</span><div>${['Não','STR','AGI','VIT','ENE','CMD'].map((t, i) => `<button data-auto="${i}" class="${P.auto === i ? 'on' : ''}" ${i === 5 ? 'disabled' : ''}>${t}</button>`).join('')}</div></div>`;
const soma = () => P.add.reduce((a, b) => a + b, 0);
const ptsHTML = () => `<div class="pts"><span>Pontos para gastar</span><b>${nn(P.pts)}</b></div>`;
const btsHTML = () => `<div class="bts"><button class="bt" data-salva ${soma() ? '' : 'disabled'}>Salvar</button><button class="bt" data-refaz>Redistribuir</button></div>`;
const bonHTML = () => `<div class="bons">${BON.map(b => `<div class="bon"><span>${b[0]}</span><i><u style="width:${b[1] / b[2] * 100}%"></u></i><b>${String(b[1]).replace('.', ',')}${b[3] ?? '%'}<small> de ${b[2]}${b[3] ?? '%'}</small></b></div>`).join('')}</div>`;
const buffHTML = () => `<h4>Buffs</h4>` + lin(BUFF);
const expHTML = () => `<div class="exp"><i><u style="width:98.2%"></u></i><span>Experiência</span><b>98,2%</b></div>`;
const combHTML = () => { const c = COMB(); return Object.keys(c).map(k => `<h4>${k}</h4>${lin(c[k])}`).join(''); };
const ABAS = [['atr','Atributos',0],['comb','Combate',5],['bon','Bônus',3],['conta','Conta',4]];
const nav = (cls) => `<nav class="${cls}">${ABAS.map(a => `<button data-aba="${a[0]}" class="${P.aba === a[0] ? 'on' : ''}">${cls === 'marcas' ? `<img src="img/n-at${a[2]}.webp" alt="">` : ''}<span>${a[1]}</span></button>`).join('')}</nav>`;
const heroi = (x, y, h) => `<div class="heroi" style="left:${x}px;top:${y}px;height:${h}px"><img src="img/heroi.webp" alt="Seu personagem"></div>`;
const pes = () => `<div class="atalhos"><button class="at-b" title="Voltar ao inventário">Inventário</button><button class="at-b">Pets</button><button class="at-b">Missões</button></div>`;
const conteudo = () => P.aba === 'atr' ? ptsHTML() + atrHTML(42) + autoHTML() + btsHTML() : P.aba === 'comb' ? combHTML() : P.aba === 'bon' ? bonHTML() : `<h4>Conta</h4>` + lin(CONTA) + buffHTML();
const PMOD = {
 p1: () => `<div class="fundo"></div><div class="nicho"></div><img class="moldura" src="img/p-prata.webp" alt=""><h2>Personagem</h2>${heroi(1354, 268, 300)}
  <div class="nome"><b>WaNTeD</b><span>Nível 400 · Resets 50</span></div>${expHTML()}${pes()}
  <div class="esq">${['atr','bon'].map((k, i) => `<button class="tb ${((P.aba === 'bon') === !!i) ? 'on' : ''}" data-aba="${k}">${i ? 'Bônus' : 'Atributos'}</button>`).join('')}<div class="corpo">${P.aba === 'bon' ? bonHTML() + buffHTML() : ptsHTML() + atrHTML(44) + autoHTML() + btsHTML()}</div></div>
  <div class="lado l1">${lin(COMB().Ataque.concat(COMB().Defesa).slice(0, 5))}</div><div class="lado l2">${lin(COMB().Vida.map(l => [l[0].replace(' de ataque', ''), l[1].split(' / ')[0]]).concat([CONTA[4]]))}</div>`,
 p2: () => `<img class="livro" src="img/n-livro.webp" alt=""><div class="pagE"><h3>WaNTeD</h3><p>Blade Knight</p><div class="lua"></div>${heroi(135, 196, 268)}<div class="gr"><div><small>Nível</small><b>400</b></div><div><small>Resets</small><b>50</b></div><div><small>PK</small><b>OFF</b></div></div>${expHTML()}</div><div class="pagD vira"><h3>${ABAS.find(a => a[0] === P.aba)[1]}</h3>${conteudo()}</div>${nav('marcas')}${pes()}`,
 p3: () => { return `<div class="placaR"><h3>WaNTeD</h3><p>Blade Knight · Nível 400 · Resets 50</p>${nav('ab3')}<div class="rolo">${P.aba === 'atr' ? combHTML() : P.aba === 'comb' ? combHTML() : conteudo()}</div></div>
  <div class="rodaP"><img src="img/n-roda.webp" alt=""><div class="globo"></div>${ATR.map((a, i) => `<button class="gema ${i === 4 ? 'trava' : ''}" data-mais="${i}" ${i === 4 || !P.pts ? 'disabled' : ''} style="left:${RP[i][0]}px;top:${RP[i][1]}px"><img src="img/n-at${i}.webp" alt=""><strong>${nn(tot(i))}</strong><span>${a[1]}</span></button>`).join('')}<div class="gema pt" style="left:${RP[5][0]}px;top:${RP[5][1]}px"><strong>${nn(P.pts)}</strong><span>Pontos</span></div>${heroi(306, 314, 250)}</div><div class="peR">${autoHTML()}${btsHTML()}</div>${pes()}`; },
};
// centro dos 6 encaixes na roda (849x873 -> 612 de largura)
const RP = [[306,80],[502,202],[502,427],[306,538],[111,427],[111,202]].map(p => [p[0], p[1]]);
function desenhaPers(id, palco) {
 palco.className = 'palco pers ' + id; if (id === 'p1' && !['atr','bon'].includes(P.aba)) P.aba = 'atr'; if (id === 'p3' && P.aba === 'atr') P.aba = 'comb';
 const pinta = () => { palco.innerHTML = `<div class="jogo"></div><div class="tudo">${PMOD[id]()}<button class="b-x" aria-label="Fechar">✕</button></div><div class="demo"><button data-d>Fechar janela (C)</button></div><div class="aviso" role="status"></div>`; };
 pinta(); let aberto = true, avT;
 const avisa = t => { const a = palco.querySelector('.aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(avT); avT = setTimeout(() => a.classList.remove('on'), 2000); };
 palco.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.mais !== undefined) { const n = Math.min(P.pts, e.shiftKey ? 100 : 10), i = +d.mais; P.pts -= n; P.add[i] += n; pinta(); const g = palco.querySelector(`[data-mais="${i}"]`); (g.closest('.atr') || g).classList.add('pulsou'); }
  else if (d.aba) { if (P.aba === d.aba) return; P.aba = d.aba; pinta(); const c = palco.querySelector('.pagD'); c && c.classList.add('virou'); }
  else if (d.auto !== undefined) { P.auto = +d.auto; pinta(); avisa(P.auto ? 'Os próximos pontos vão para ' + ATR[P.auto - 1][1] : 'Você distribui os pontos'); }
  else if ('salva' in d) { ATR.forEach((a, i) => a[3] += P.add[i]); P.add.fill(0); pinta(); avisa('Pontos salvos'); }
  else if ('refaz' in d) { P.pts += soma(); P.add.fill(0); pinta(); avisa('Pontos devolvidos'); }
  else if (b.classList.contains('b-x') || 'd' in d) { aberto = !aberto; palco.querySelector('.tudo').classList.toggle('off', !aberto); palco.querySelector('.demo button').textContent = aberto ? 'Fechar janela (C)' : 'Abrir janela (C)'; } };
}
// ---------------- banco de joias ----------------
const JO = [['Jewel of Chaos','i12-15',46,3],['Jewel of Bless','i14-13',312,8],['Jewel of Soul','i14-14',287,6],['Jewel of Life','i14-16',58,2],['Jewel of Creation','i14-22',21,1],['Jewel of Guardian','i14-31',14,0],['Jewel of Harmony','i14-42',33,0],['Gemstone','j-gem',120,0],['Lower refining stone','j-0',40,0],['Higher refining stone','j-1',12,0],['Jewel of Corruption','j-2',9,2],['Jewel of Fate','j-3',5,0],['Jewel of Purity','j-4',7,1],['Jewel of Luck','j-5',22,0]].map(j => ({ n:j[0], ic:j[1], q:j[2], b:j[3], p:[] }));
const B = { s:1, un:true, q:0 }, QT = [1,10,20,30];
const curto = n => n.replace('Jewel of ', '').replace(' refining stone', '');
const joia = (i, extra = '') => `<button class="jo ${B.s === i ? 'on' : ''} ${JO[i].q ? '' : 'zero'}" data-j="${i}" title="${JO[i].n}" ${extra}><img src="img/${JO[i].ic}.webp" alt=""><b>${JO[i].q}</b><span>${curto(JO[i].n)}</span></button>`;
const ctr = () => `<div class="ctr"><div class="modo"><button data-un="1" class="${B.un ? 'on' : ''}">Unidade</button><button data-un="0" class="${B.un ? '' : 'on'}">Pack</button></div><div class="qts">${QT.map((q, i) => `<button data-q="${i}" class="${B.q === i ? 'on' : ''}" ${!B.un && !i ? 'disabled' : ''}>${q}</button>`).join('')}</div><div class="bts"><button class="bt" data-dep>Depositar</button><button class="bt" data-tudo>Depositar tudo</button><button class="bt" data-ret>Retirar</button></div></div>`;
const info = () => `<div class="info"><div class="gr-j"><img src="img/${JO[B.s].ic}.webp" alt=""></div><h3>${JO[B.s].n}</h3><p>No banco <b>${nn(JO[B.s].q)}</b></p><p>Na bolsa <b>${JO[B.s].b}</b></p></div>`;
const bolsaJ = () => { const L = []; JO.forEach((j, i) => { for (let k = 0; k < j.b; k++) L.push([i]); j.p.forEach(k => L.push([i, k])); }); return `<div class="bolsaP"><h2>Bolsa</h2><div class="gradeJ">${Array.from({ length:64 }, (_, k) => `<div class="cz">${L[k] !== undefined ? `<button data-j="${L[k][0]}" title="${JO[L[k][0]].n}"><img src="img/${JO[L[k][0]].ic}.webp" alt="">${L[k][1] ? `<em>x${L[k][1]}</em>` : ''}</button>` : ''}</div>`).join('')}</div>`; };
const BMOD = {
 b1: () => `${bolsaJ()}<div class="zenJ"><i></i><b>42.751.505</b></div></div><div class="cofre"><img src="img/n-cofre.webp" alt=""><h2>Banco de Joias</h2><div class="nichos">${JO.map((_, i) => joia(i)).join('')}</div>${info()}${ctr()}</div>`,
 b2: () => `${bolsaJ()}${ctr()}</div><div class="estante"><img src="img/n-estante.webp" alt=""><div class="topoE"><img src="img/${JO[B.s].ic}.webp" alt=""></div><div class="legE"><b>${JO[B.s].n}</b><span>${nn(JO[B.s].q)}</span></div>${[0,1,2,3].map(r => `<div class="prat" style="top:${[279,374,466,556][r]}px">${JO.map((_, i) => i).slice([0,4,8,11][r], [4,8,11,14][r]).map(i => joia(i)).join('')}</div>`).join('')}</div>`,
 b3: () => `${bolsaJ()}<div class="zenJ"><i></i><b>42.751.505</b></div></div><div class="altarJ"><div class="fundo"></div><img class="moldura" src="img/p-prata.webp" alt=""><h2>Banco de Joias</h2><div class="luz"></div><img class="garra" src="img/n-garra.webp" alt=""><div class="aro"></div><div class="flut"><img src="img/${JO[B.s].ic}.webp" alt=""></div><div class="qual"><h3>${JO[B.s].n}</h3><p>No banco <b>${nn(JO[B.s].q)}</b> · Na bolsa <b>${JO[B.s].b}</b></p></div><button class="gira g-e" data-g="-1" aria-label="Anterior">‹</button><button class="gira g-d" data-g="1" aria-label="Próxima">›</button>${ctr()}</div>`,
};
function desenhaBanco(id, palco) {
 palco.className = 'palco banco ' + id; let aberto = true, avT, ang = B.s, alvo = B.s;
 const aro = () => { const a = palco.querySelector('.aro'); if (!a) return; const n = JO.length; if (!a.children.length) a.innerHTML = JO.map((_, i) => joia(i)).join(''); [...a.children].forEach((el, i) => { let d = ((i - ang) % n + n) % n; if (d > n / 2) d -= n; const m = Math.abs(d), v = Math.max(0, Math.min(1, 3.75 - m)); el.style.transform = `translate(${d * 88 - 34}px,${14 - m * m * 5}px) scale(${1.06 - m * .09})`; el.style.zIndex = 20 - Math.round(m); el.style.opacity = v; el.style.pointerEvents = v < .3 ? 'none' : ''; el.style.filter = `brightness(${1 - m * .12})`; }); };
 const anda = () => { const d = alvo - ang; if (Math.abs(d) < .004) { ang = alvo; aro(); return; } ang += d * .16; aro(); requestAnimationFrame(anda); };
 const pinta = () => { palco.innerHTML = `<div class="jogo"></div><div class="tudo">${BMOD[id]()}<button class="b-x" aria-label="Fechar">✕</button></div><div class="demo"><button data-d>Fechar banco</button></div><div class="aviso" role="status"></div>`; aro(); };
 pinta(); const avisa = t => { const a = palco.querySelector('.aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(avT); avT = setTimeout(() => a.classList.remove('on'), 2000); };
 const escolhe = i => { const n = JO.length; let d = ((i - B.s) % n + n) % n; if (d > n / 2) d -= n; alvo += d; B.s = i; pinta(); anda(); };
 palco.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, j = JO[B.s], q = (B.un ? QT[B.q] : QT[B.q]);
  if (d.j !== undefined) escolhe(+d.j); else if (d.g) escolhe((B.s + +d.g + JO.length) % JO.length);
  else if (d.un) { B.un = d.un === '1'; if (!B.un && !B.q) B.q = 1; pinta(); } else if (d.q) { B.q = +d.q; pinta(); }
  else if ('dep' in d || 'tudo' in d) { const n = 'tudo' in d ? j.b : q; if (!j.b || n > j.b) return avisa(j.b ? `Você só tem ${j.b} na bolsa` : 'Você não tem essa joia na bolsa'); j.b -= n; j.q += n; pinta(); palco.classList.remove('entrou'); void palco.offsetWidth; palco.classList.add('entrou'); avisa(`${n} ${j.n} no banco`); }
  else if ('ret' in d) { if (j.q < q) return avisa('Não tem tudo isso no banco'); if (JO.reduce((a, x) => a + x.b + x.p.length, 0) + (B.un ? q : 1) > 64) return avisa('Bolsa cheia'); j.q -= q; if (B.un) j.b += q; else j.p.push(q); pinta(); avisa(B.un ? `${q} ${j.n} na bolsa` : `Pack de ${q} ${j.n} na bolsa`); }
  else if (b.classList.contains('b-x') || 'd' in d) { aberto = !aberto; palco.querySelector('.tudo').classList.toggle('off', !aberto); palco.querySelector('.demo button').textContent = aberto ? 'Fechar banco' : 'Abrir banco'; } };
 palco.onwheel = e => { if (id === 'b3') escolhe((B.s + (e.deltaY > 0 ? 1 : -1) + JO.length) % JO.length); };
}
