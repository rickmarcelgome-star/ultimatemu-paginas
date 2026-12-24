// HUD (barra de baixo + barras de cima): 0 = a de hoje (foto do jogo), 1..4 = modelos novos. Mesma informacao em todos.
const HUDS = [['0', 'A de hoje'], ['1', 'Dragões'], ['2', 'Garras'], ['3', 'Roda'], ['4', 'Lâmina']];
let hudN = '0'; /* os 4 modelos de 24/12 foram reprovados: fica o HUD de hoje */
const HV = { hp:5633, mp:1794, sd:5210, ag:1406, xp:98.2, st:100 }, HM = { ...HV, xp:100 };
const nf = v => Math.round(v).toLocaleString('pt-BR');
const HNOME = { hp:'HP', mp:'Mana', sd:'SD', ag:'AG', xp:'Experiência', st:'Stamina' };
const em = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
const orbe = (k, x, y, d) => `<div class="orbe o-${k}" title="${HNOME[k]}" style="${em(x - d / 2, y - d * .553, d, d * 1.106)}"><img src="img/h/Vida_empty.webp" alt=""><img class="cheio" src="img/h/${k === 'hp' ? 'Vida' : 'Mana'}_fill.webp" alt=""><i class="luz"></i><i class="faisca"></i><b data-v="${k}"></b></div>`;
const barra = (k, x, y, w, h, num = '') => `<div class="barra b-${k}" title="${HNOME[k]}" style="${em(x, y, w, h)}"><i><u></u></i>${num ? `<b data-v="${k}"></b>` : ''}</div>`;
const tubo = (k, x, y, w, h) => `<div class="tubo b-${k}" title="${HNOME[k]}" style="${em(x, y, w, h)}"><i><u></u></i></div>`;
const casa = (x, y, s, conteudo, tecla = '', cls = '') => `<button class="casa ${cls}" data-tecla="${tecla}" style="${em(x, y, s, s)}">${conteudo}${tecla ? `<em>${tecla}</em>` : ''}</button>`;
const POC = { Q:['i14-3', 184], W:['i14-6', 121], E:['', 0], R:['', 0] };
const pocao = k => POC[k][0] ? `<img src="img/${POC[k][0]}.webp" alt=""><small>${POC[k][1]}</small>` : '';
const magia = '<img class="sk" src="img/h/sk0.webp" alt="Skill em uso">', poder = '<img class="sk" src="img/h/flash.webp" alt="Poder">';
const HIC = [['bau', 'Inventário (V)', 'i1'], ['lupa', 'Personagem (C)', 'p1'], ['inventory', 'Baú e bolsa extra', 'jd'], ['xshop', 'X Shop (X): modelo ainda não feito', ''], ['coroa', 'Comandos (K): modelo ainda não feito', ''], ['sword', 'Guild (G)', 'gd'], ['amigos', 'Party (P)', 'pt']];
const hicone = (i, x, y, s) => `<button class="hic" data-ir="${HIC[i][2]}" title="${HIC[i][1]}" style="${em(x, y, s, s)}"><img src="img/h/ic-${HIC[i][0]}.webp" alt="${HIC[i][1]}"></button>`;
const tb = (n, t, x = '') => `<button class="tbt" title="${t}" data-fala="No jogo: ${t.toLowerCase()}"><img src="img/h/t-${n}.webp" alt="${t}"><img class="on" src="img/h/t-${n}2.webp" alt="">${x}</button>`;
const REL = '<b class="rel"></b>', MAPA = '<span class="mapa">Lorencia <i>122, 112</i></span>', REDE = '<span class="rede"><i>FPS</i> 118</span><span class="rede"><i>Ping</i> 34 ms</span>';
const BT1 = tb('configuracoes', 'Abre o helper') + tb('play', 'Liga o helper') + tb('historico', 'Histórico'), BT2 = tb('sino', 'Notificações', '<em>2</em>') + tb('minimapa', 'Minimapa');
const chefe = y => `<div class="chefe" style="top:${y}px"><b>Golden Dragon</b><div><img src="img/h/bf1.webp" alt="Buff"><img src="img/h/bf2.webp" alt="Buff"></div></div>`;
const petW = y => `<div class="petw placa" style="${em(1364, y, 228, 74)}"><p><b>Uniria</b><span>100%</span></p><i><u style="width:100%"></u></i><p><span>Durabilidade</span><span>255 / 255</span></p><i class="r"><u style="width:100%"></u></i></div>`;
const falas = y => `<div class="falas" style="top:${y}px"><p>Boas-vindas a Lorencia</p><p><b>Noob:</b> alguém para Blood Castle?</p><p class="v">[Party] Elfa: chego em 1 minuto</p></div>`;

const HMOD = {
 1: () => `<div class="topo t1"><img class="t1e" src="img/h/moldura_esquerda.webp" alt=""><img class="t1d" src="img/h/moldura_direita.webp" alt=""><img class="t1g" src="img/h/gema.webp" alt=""><i class="t1b"></i><div class="ta">${REL}${MAPA}<nav>${BT1}</nav></div><div class="tc">${REDE}<nav>${BT2}</nav></div></div>${chefe(138)}${petW(70)}${falas(74)}
  <img class="drag" src="img/h/Cap_esq.webp" alt="" style="left:234px;top:684px;width:258px"><img class="drag d2" src="img/h/Cap_dir.webp" alt="" style="left:1108px;top:684px;width:258px"><i class="olho" style="left:313px;top:791px"></i><i class="olho" style="left:1287px;top:791px"></i>
  <div class="placa" style="${em(500, 792, 600, 116)}"></div>${orbe('hp', 474, 818, 142)}${orbe('mp', 1126, 818, 142)}${tubo('sd', 552, 806, 22, 86)}${tubo('ag', 1026, 806, 22, 86)}
  ${barra('xp', 580, 800, 216, 22)}${barra('st', 804, 800, 216, 22)}${casa(582, 830, 46, pocao('Q'), 'Q')}${casa(630, 830, 46, pocao('W'), 'W')}${casa(678, 830, 46, pocao('E'), 'E')}${casa(726, 830, 46, pocao('R'), 'R')}${casa(778, 824, 58, magia, '', 'grd')}${casa(842, 830, 46, poder, 'F')}${HIC.map((_, i) => hicone(i, 894 + i % 4 * 32, 826 + (i >> 2) * 32, 30)).join('')}`,
 2: () => `<div class="topo t2"><div class="placa" style="${em(520, -22, 560, 78)}"></div><div class="t2m">${MAPA}${REL}<span class="par">${REDE}</span></div><nav class="n1">${BT1}</nav><nav class="n2">${BT2}</nav><img class="t2g" src="img/h/gema.webp" alt=""></div>${chefe(136)}${petW(18)}${falas(20)}
  <div class="placa" style="${em(452, 800, 696, 112)}"></div>${[['hp', 392], ['mp', 1208]].map(([k, x]) => `<div class="garra" style="${em(x - 98, 640, 196, 263)}"><img src="img/h/garra.webp" alt=""></div>${orbe(k, x, 716, 122)}<div class="garra fr" style="${em(x - 98, 640, 196, 263)}"><img src="img/n-garra.webp" alt=""></div>`).join('')}
  ${barra('sd', 492, 812, 180, 22, 1)}${barra('xp', 492, 834, 180, 18)}${barra('ag', 944, 812, 168, 22, 1)}${barra('st', 944, 834, 168, 18)}${[0, 1, 2, 3].map(i => hicone(i, 500 + i * 42, 858, 34)).join('')}${[4, 5, 6].map(i => hicone(i, 968 + (i - 4) * 42, 858, 34)).join('')}
  ${['Q', 'W', 'E', 'R'].map((k, i) => casa(682 + i * 39 + (i > 1 ? 62 : 0), 842, 38, pocao(k), k)).join('')}${casa(761, 824, 60, magia, '', 'grd')}${casa(902, 842, 38, poder, 'F')}`,
 3: () => `<div class="topo t3"><div class="faixa f1">${MAPA}<nav>${BT1}</nav></div><div class="faixa f2"><nav>${BT2}</nav>${REDE}</div><img class="t3m" src="img/k-med1.webp" alt="">${REL}</div>${chefe(118)}${petW(66)}${falas(70)}
  ${[['hp', 598], ['mp', 1002]].map(([k, x]) => `<img class="asa" src="img/a-anelm.webp" alt="" style="left:${x - 124}px;top:${700}px;width:248px">${orbe(k, x, 826, 116)}`).join('')}
  <div class="faixa fb" style="${em(306, 812, 214, 84)}"></div><div class="faixa fb" style="${em(1080, 812, 214, 84)}"></div>${barra('sd', 318, 818, 190, 22, 1)}${barra('xp', 318, 838, 190, 17)}${barra('ag', 1092, 818, 190, 22, 1)}${barra('st', 1092, 838, 190, 17)}${[0, 1, 2, 3].map(i => hicone(i, 332 + i * 42, 858, 32)).join('')}${[4, 5, 6].map(i => hicone(i, 1126 + (i - 4) * 42, 858, 32)).join('')}
  <img class="rodaH" src="img/n-roda.webp" alt="" style="left:672px;top:642px;width:256px"><div class="nucleo" style="${em(757, 730, 86, 86)}">${magia}</div>${[['Q', 0, -94, pocao('Q')], ['W', 82, -45, pocao('W')], ['E', 82, 50, pocao('E')], ['F', 0, 97, poder], ['R', -82, 50, pocao('R')], ['M', -82, -45, '']].filter(c => c[0] !== 'M').map(c => `<button class="casa red" data-tecla="${c[0]}" style="${em(800 + c[1] - 19, 773 + c[2] - 19, 38, 38)}">${c[3]}<em>${c[0]}</em></button>`).join('')}<button class="casa red niv" title="Nível" style="${em(699, 709, 38, 38)}">400</button>`,
 4: () => `<div class="topo t4"><div class="fio"></div><div class="ta">${REL}${MAPA}</div><nav class="nm">${BT1}${BT2}</nav><div class="tc">${REDE}</div></div>${chefe(48)}${petW(44)}${falas(46)}
  <img class="asa" src="img/a-anelm.webp" alt="" style="left:214px;top:744px;width:190px"><div class="rosto" style="${em(266, 796, 86, 86)}"><img src="img/heroi.webp" alt=""></div><b class="nivel" style="${em(279, 868, 60, 22)}">400</b>
  ${barra('sd', 372, 826, 262, 18)}${barra('hp', 366, 842, 278, 38, 1)}${barra('ag', 966, 826, 262, 18)}${barra('mp', 956, 842, 278, 38, 1)}${barra('xp', 372, 879, 262, 15)}${barra('st', 966, 879, 262, 15)}
  ${['Q', 'W', 'E', 'R'].map((k, i) => casa(646 + i * 48, 842, 46, pocao(k), k)).join('')}${casa(840, 830, 60, magia, '', 'grd')}${casa(906, 842, 46, poder, 'F')}${HIC.map((_, i) => hicone(i, 1246 + i % 4 * 38, 822 + (i >> 2) * 38, 35)).join('')}`,
};
function poeHud(quem) { const h = document.getElementById('hud'); h.querySelectorAll('[data-v]').forEach(b => { const k = b.dataset.v; b.textContent = nf(HV[k]); }); for (const k in HV) h.style.setProperty('--' + k, Math.max(0, Math.min(1, HV[k] / HM[k]))); if (quem) h.querySelectorAll(quem).forEach(e => { e.classList.remove('bate'); void e.offsetWidth; e.classList.add('bate'); }); }
function desenhaHud() { const h = document.getElementById('hud'); h.className = 'palco hud h' + hudN; h.innerHTML = hudN === '0' ? '' : HMOD[hudN](); hora(); poeHud(); }
const hora = () => document.querySelectorAll('.rel').forEach(e => e.textContent = new Date().toLocaleTimeString('pt-BR'));
setInterval(hora, 1000);
let lutaT = 0;
function luta() { clearInterval(lutaT); let n = 0; lutaT = setInterval(() => { n++; if (n <= 9) { HV.sd > 700 ? HV.sd -= 760 : HV.sd = 0; HV.hp -= 290 + n * 22; HV.mp -= 130; HV.ag -= 110; HV.st -= 7; poeHud('.o-hp,.b-hp'); } else if (n === 11) { HV.hp = Math.min(HM.hp, HV.hp + 1900); HV.mp = Math.min(HM.mp, HV.mp + 700); POC.Q[1]--; poeHud('.o-hp,.b-hp,[data-tecla=Q]'); } else if (n > 13) { for (const k of ['hp', 'mp', 'sd', 'ag', 'st']) HV[k] = Math.min(HM[k], HV[k] + HM[k] / 8); poeHud(); if (['hp', 'mp', 'sd', 'ag', 'st'].every(k => HV[k] === HM[k])) clearInterval(lutaT); } }, 330); }
document.getElementById('hud').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.ir) return location.hash = b.dataset.ir; const k = b.dataset.tecla; if (k === 'Q' || k === 'W') { const v = k === 'Q' ? 'hp' : 'mp'; HV[v] = Math.min(HM[v], HV[v] + HM[v] * .3); poeHud(`.o-${v},.b-${v},[data-tecla=${k}]`); } });
// tela "So o HUD"
function desenhaSoHud(palco) { palco.className = 'palco soh'; palco.innerHTML = `<div class="demo"><button data-l>Simular luta</button></div><div class="aviso" role="status"></div>`; palco.onclick = e => { if ('l' in e.target.dataset) luta(); }; }
