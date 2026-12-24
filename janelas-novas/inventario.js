// Inventario de teste: mesmos itens e mesmas regras nos 3 modelos; so muda o desenho.
const RAR = { nor:['Normal','#d7dbe2'], exc:['Excellent','#46dc78'], anc:['Ancient','#5cabff'], uni:['Unique','#ffb052'], cor:['Corrupted','#ff5f5f'], joia:['Joia','#ffd36b'] };
const RANK = { S:'#ffb03a', A:'#ff6a5c', B:'#b06cff', C:'#58a6ff' };
const SLOTS = { helm:'Capacete', armor:'Armadura', pants:'Calça', gloves:'Luvas', boots:'Botas', wing:'Asas', weapon:'Arma', shield:'Escudo', pend:'Pingente', ring1:'Anel', ring2:'Anel', pet:'Montaria' };
const TITAN = ['helm','armor','pants','gloves','boots'];
const peca = (n,ic,slot,w,h,t,def,hp,forca,score) => ({ n:'Titan Great Dragon '+n, ic, slot, w, h, lv:13, r:'anc', k:'set', rank:'A', score, set:'Titan', box:[['DEFESA',def],['DURABILIDADE','84/84']], st:{def,hp,dano:0,forca}, pre:t[0], suf:t[1], esta:t[2] });
const ITENS = {
 e1: peca('Helm','7-21','helm',2,2,[['[Raro] HP máximo +180'],['[Incomum] Resistir a crítico +2%'],'Vitalidade +15 · HP máximo +4%'],142,420,0,402),
 e2: peca('Armor','8-21','armor',2,3,[['[Épico] Defesa +6%'],['[Raro] SD máximo +240'],'Vitalidade +15 · Defesa +7%'],196,520,0,468),
 e3: peca('Pants','9-21','pants',2,2,[['[Raro] Defesa +38'],['[Normal] Recuperar HP +4'],'Força +15 · Dano de skill +15'],160,260,15,377),
 e4: peca('Gloves','10-21','gloves',2,2,[['[Raro] Dano adicional +16'],['[Incomum] Velocidade de ataque +2'],'Força +15 · Velocidade de ataque +4'],128,140,15,365),
 b9: peca('Boots','11-21','boots',2,2,[['[Raro] HP máximo +160'],['[Raro] Evitar golpe +0,4%'],'Agilidade +15 · Evitar golpe +0,7%'],134,260,0,381),
 e6: { n:'Excellent Knight Blade', ic:'0-20', slot:'weapon', w:1, h:4, lv:13, r:'exc', k:'arma', rank:'A', score:512, box:[['DANO','298~306'],['VELOCIDADE',35],['DURABILIDADE','90/90']], st:{dano:306,def:0,hp:0}, pre:['[Épico] Dano físico +4%','[Raro] Dano adicional +20'], suf:['[Raro] Tirar SD do alvo +5%'] },
 e7: { n:'Excellent Dragon Shield', ic:'6-13', slot:'shield', w:2, h:2, lv:13, r:'exc', k:'arma', rank:'B', score:344, box:[['DEFESA',96],['BLOQUEIO','18%']], st:{def:96,hp:180,dano:0}, pre:['[Raro] Defesa +22'], suf:['[Incomum] HP máximo +180'] },
 e8: { n:'Wing of Storm', ic:'12-36', slot:'wing', w:3, h:3, lv:13, r:'exc', k:'asa', rank:'S', score:640, box:[['DANO','+37%'],['ABSORVE','+37%'],['DEFESA',142]], st:{def:142,hp:300,dano:90}, pre:['[Lendário] Ignorar 5% da defesa'], suf:['[Épico] Recuperar 5% do HP'] },
 e9: { n:'Excellent Pendant of Lightning', ic:'13-12', slot:'pend', w:1, h:1, lv:9, r:'exc', k:'joia2', rank:'B', score:268, box:[['RESISTÊNCIA',4]], st:{dano:24,def:0,hp:0}, pre:['[Raro] Dano elemental +3%'], suf:[] },
 e10:{ n:'Excellent Ring of Ice', ic:'13-8', slot:'ring1', w:1, h:1, lv:9, r:'exc', k:'joia2', rank:'B', score:240, box:[['RESISTÊNCIA',3]], st:{hp:220,def:0,dano:0}, pre:['[Raro] HP máximo +220'], suf:[] },
 e11:{ n:'Excellent Ring of Fire', ic:'13-21', slot:'ring2', w:1, h:1, lv:9, r:'exc', k:'joia2', rank:'C', score:196, box:[['RESISTÊNCIA',3]], st:{hp:120,def:0,dano:8}, pre:['[Incomum] Dano adicional +8'], suf:[] },
 e12:{ n:'Horn of Fenrir', ic:'13-37', slot:'pet', w:1, h:1, lv:0, r:'nor', k:'pet', box:[['VIDA','100%']], st:{dano:60,def:40,hp:0}, pre:[], suf:[], txt:'Monta fora da cidade. Dentro da cidade ele acompanha você.' },
 b1: { n:'Excellent Bone Blade', ic:'0-22', slot:'weapon', w:1, h:4, lv:13, r:'uni', k:'arma', rank:'S', score:598, box:[['DANO','326~339'],['VELOCIDADE',40],['DURABILIDADE','95/95']], st:{dano:339,def:0,hp:0}, pre:['[Lendário] Dano a cada 100 níveis +10','[Épico] Dano máximo +105'], suf:['[Raro] Tirar SD do alvo +6%'], uni:['Golpe de Abertura','O primeiro golpe em um jogador depois de 8 s sem lutar com ele tem +8% de chance de crítico'] },
 b2: { n:'Blaze Dark Phoenix Armor', ic:'8-17', slot:'armor', w:2, h:3, lv:11, r:'anc', k:'set', rank:'B', score:351, set:'Blaze', box:[['DEFESA',168],['DURABILIDADE','80/80']], st:{def:168,hp:380,dano:0}, pre:['[Raro] Defesa +34'], suf:['[Incomum] SD máximo +120'], esta:'Vitalidade +10 · Defesa +5%' },
 b3: { n:'Blaze Dark Phoenix Helm', ic:'7-17', slot:'helm', w:2, h:2, lv:11, r:'anc', k:'set', rank:'B', score:318, set:'Blaze', box:[['DEFESA',121],['DURABILIDADE','80/80']], st:{def:121,hp:300,dano:0}, pre:['[Incomum] HP máximo +90'], suf:[], esta:'Vitalidade +10 · HP máximo +3%' },
 b4: { n:'Excellent Dark Phoenix Pants', ic:'9-17', slot:'pants', w:2, h:2, lv:11, r:'cor', k:'set', rank:'A', score:430, box:[['DEFESA',171],['DURABILIDADE','80/80']], st:{def:171,hp:310,dano:0}, pre:['[Épico] Defesa +52 ▲ passou do máximo'], suf:['[Raro] Resistir a excelente +3%'], cor:'Ao bloquear um golpe de jogador: 15% de chance de recuperar 3% do SD' },
 b5: { n:'Dark Phoenix Gloves', ic:'10-17', slot:'gloves', w:2, h:2, lv:9, r:'nor', k:'set', rank:'C', score:150, box:[['DEFESA',98],['DURABILIDADE','80/80']], st:{def:98,hp:0,dano:0}, pre:[], suf:[] },
 b6: { n:'Excellent Lightning Sword', ic:'0-14', slot:'weapon', w:1, h:3, lv:9, r:'exc', k:'arma', rank:'C', score:214, box:[['DANO','190~201'],['VELOCIDADE',30],['DURABILIDADE','50/50']], st:{dano:201,def:0,hp:0}, pre:['[Incomum] Dano adicional +12'], suf:[] },
 b7: { n:'Excellent Black Dragon Armor', ic:'8-16', slot:'armor', w:2, h:3, lv:9, r:'exc', k:'set', rank:'C', score:228, box:[['DEFESA',139],['DURABILIDADE','74/74']], st:{def:139,hp:200,dano:0}, pre:['[Incomum] HP máximo +200'], suf:[] },
 b8: { n:'Legendary Shield', ic:'6-14', slot:'shield', w:2, h:3, lv:9, r:'nor', k:'arma', rank:'C', score:120, box:[['DEFESA',58],['BLOQUEIO','11%']], st:{def:58,hp:0,dano:0}, pre:[], suf:[] },
 b10:{ n:'Excellent Ring of Earth', ic:'13-22', slot:'ring2', w:1, h:1, lv:9, r:'exc', k:'joia2', rank:'B', score:251, box:[['RESISTÊNCIA',4]], st:{hp:260,def:0,dano:0}, pre:['[Raro] HP máximo +260'], suf:[] },
 b11:{ n:'Horn of Dinorant', ic:'13-3', slot:'pet', w:1, h:1, lv:0, r:'nor', k:'pet', box:[['VIDA','100%']], st:{dano:30,def:20,hp:0}, pre:[], suf:[] },
 b12:{ n:"Loch's Feather", ic:'13-14', w:1, h:2, lv:0, r:'nor', k:'outro', txt:'Usada na Chaos Machine para fazer as asas de nível 2.' },
 v1:{ n:'Excellent Black Dragon Armor', ic:'8-16', slot:'armor', w:2, h:3, lv:7, r:'exc', k:'set', rank:'C', score:196, box:[['DEFESA',128],['DURABILIDADE','74/74']], st:{def:128,hp:120,dano:0}, pre:['[Incomum] HP máximo +120'], suf:[] },
 v2:{ n:'Dark Phoenix Helm', ic:'7-17', slot:'helm', w:2, h:2, lv:9, r:'nor', k:'set', rank:'C', score:142, box:[['DEFESA',104],['DURABILIDADE','80/80']], st:{def:104,hp:0,dano:0}, pre:[], suf:[] },
 v3:{ n:'Excellent Dragon Shield', ic:'6-13', slot:'shield', w:2, h:2, lv:9, r:'exc', k:'arma', rank:'C', score:222, box:[['DEFESA',74],['BLOQUEIO','15%']], st:{def:74,hp:0,dano:0}, pre:['[Incomum] Defesa +10'], suf:[] },
 v4:{ n:'Jewel of Bless', ic:'14-13', w:1, h:1, r:'joia', k:'joia', q:30, txt:'Sobe itens até +6.' },
 v5:{ n:'Jewel of Soul', ic:'14-14', w:1, h:1, r:'joia', k:'joia', q:30, txt:'Tenta subir itens até +9.' },
 v6:{ n:'Knight Blade', ic:'0-20', slot:'weapon', w:1, h:4, lv:7, r:'nor', k:'arma', rank:'C', score:160, box:[['DANO','210~222'],['VELOCIDADE',35],['DURABILIDADE','90/90']], st:{dano:222,def:0,hp:0}, pre:[], suf:[] },
 j1: { n:'Jewel of Bless', ic:'14-13', w:1, h:1, r:'joia', k:'joia', q:30, txt:'Sobe itens até +6.' },
 j2: { n:'Jewel of Soul', ic:'14-14', w:1, h:1, r:'joia', k:'joia', q:30, txt:'Tenta subir itens até +9.' },
 j3: { n:'Jewel of Life', ic:'14-16', w:1, h:1, r:'joia', k:'joia', q:12, txt:'Adiciona ou melhora a opção do item.' },
 j4: { n:'Jewel of Chaos', ic:'12-15', w:1, h:1, r:'joia', k:'joia', q:18, txt:'Usada na Chaos Machine.' },
 j5: { n:'Jewel of Creation', ic:'14-22', w:1, h:1, r:'joia', k:'joia', q:7, txt:'Usada em asas e montarias.' },
 j6: { n:'Jewel of Guardian', ic:'14-31', w:1, h:1, r:'joia', k:'joia', q:4, txt:'Usada em itens de proteção.' },
 j7: { n:'Jewel of Harmony', ic:'14-42', w:1, h:1, r:'joia', k:'joia', q:9, txt:'Coloca uma opção Harmony no item.' },
 p1: { n:'Large Healing Potion', ic:'14-3', w:1, h:1, r:'nor', k:'outro', q:255, txt:'Recupera HP.' },
 p2: { n:'Large Mana Potion', ic:'14-6', w:1, h:1, r:'nor', k:'outro', q:255, txt:'Recupera mana.' },
};
const N = 8, FILTROS = [['tudo','Tudo'],['arma','Armas'],['set','Sets'],['joia','Joias'],['joia2','Acessórios']];
const NB = 15, NE = 16, LIBER = 3; let bau, baus, pgBau = 0, zenBau = 0, ext, extAberto = false, bauAberto = false,
    invAberto = true, gaveta = true;
let eq, bag, trava, filtro, busca, modoTrava, INV = null;
function zeraInv() {
 eq = { helm:'e1', armor:'e2', pants:'e3', gloves:'e4', boots:null, weapon:'e6', shield:'e7', wing:'e8', pend:'e9', ring1:'e10', ring2:'e11', pet:'e12' };
 bag = { b1:[0,0], b2:[1,0], b3:[3,0], b4:[5,0], j1:[7,0], j2:[7,1], b5:[3,2], b9:[5,2], j3:[7,2], j4:[7,3], b10:[1,3], b11:[2,3], b6:[0,4], b7:[1,4], b8:[3,4], j5:[5,4], j6:[6,4], j7:[7,4], b12:[5,5], p1:[6,5], p2:[7,5] };
 const D = (a, b) => ITENS[a] = { ...ITENS[b] }; D('x1','e3'); D('x2','b7'); D('x3','b6'); D('x4','b8'); D('x5','j1'); D('x6','j3'); D('x7','b10'); D('x8','e6'); D('x9','b5'); D('y1','b2'); D('y2','b3'); D('y3','b4');
 ext = { x1:[0,0], x9:[2,0], x3:[7,0], x5:[4,0], x6:[5,0], x7:[4,1], x2:[0,4], x4:[2,4], x8:[5,4] };
 baus = [{ v1:[0,0], v2:[2,0], v3:[0,3], v4:[7,0], v5:[7,1], v6:[3,3] }, { y1:[0,0], y2:[2,0], y3:[4,0] }, {}]; bau = baus[pgBau = 0];
 trava = new Set(['e2','b1']); filtro = 'tudo'; busca = ''; modoTrava = false;
}
zeraInv();
const alt = G => G === bau ? NB : G === ext ? NE : N;
const cabe = (id, x, y, menos, G = bag) => { const a = ITENS[id]; if (x < 0 || y < 0 || x + a.w > N || y + a.h > alt(G) || G === ext && (y % 4 + a.h > 4 || y >> 2 >= LIBER)) return false;
 for (const o in G) { if (o === id || o === menos) continue; const b = ITENS[o], [bx, by] = G[o]; if (x < bx + b.w && bx < x + a.w && y < by + b.h && by < y + a.h) return false; } return true; };
const vaga = (id, menos, G = bag) => { for (let y = 0; y < alt(G); y++) for (let x = 0; x < N; x++) if (cabe(id, x, y, menos, G)) return [x, y]; return null; };
const serve = (id, slot) => { const s = ITENS[id].slot; return s === slot || s && s.startsWith('ring') && slot.startsWith('ring'); };
function totais() { const t = { dano:1180, def:640, hp:3900, sd:5210, mana:1794, vel:112 }; let n = 0; for (const s in eq) { const i = ITENS[eq[s]]; if (!i) continue; t.dano += i.st.dano || 0; t.def += i.st.def || 0; t.hp += i.st.hp || 0; if (i.set === 'Titan') n++; } if (n === 5) { t.dano = Math.round(t.dano * 1.09) + 25; } t.titan = n; return t; }
const fmt = v => Number(v).toLocaleString('pt-BR');

function tooltip(id, equipado) {
 const i = ITENS[id], [rn, rc] = RAR[i.r], ra = i.rank ? RANK[i.rank] : rc; let h = `<div class="tt" style="--ra:${ra};--rc:${rc}">`;
 h += `<div class="tt-topo"><b>${i.lv ? '+' + i.lv : ''}</b><span>${i.rank ? 'RANK ' + i.rank : ''}</span><img src="img/i${i.ic}.webp"></div><h4>${i.n}</h4>`;
 if (i.r === 'anc' || i.r === 'uni' || i.r === 'cor') h += `<div class="tt-et">${i.r === 'uni' ? '★ ' : ''}${rn.toUpperCase()}</div>`;
 if (i.box) h += `<div class="tt-box">${i.box.map(b => `<div><small>${b[0]}</small>${b[1]}</div>`).join('')}</div>`;
 if (i.score) h += `<div class="tt-score">SCORE <b>${i.score}</b></div>`;
 const cor = l => /Lend/.test(l) ? '#ffb03a' : /Épico/.test(l) ? '#c48bff' : /Raro/.test(l) ? '#6cb2ff' : /Incomum/.test(l) ? '#58dd84' : '#e4e6ea';
 const bloco = (t, a) => a && a.length ? `<div class="tt-t">${t}</div>` + a.map(l => `<p style="color:${cor(l)}">${l.replace(/(▲.*)/, '<em>$1</em>')}</p>`).join('') : '';
 h += bloco('PREFIXOS', i.pre) + bloco('SUFIXOS', i.suf);
 if (i.uni) h += `<div class="tt-t ouro">${i.uni[0].toUpperCase()}</div><p class="ouro">${i.uni[1]}</p>`;
 if (i.cor) h += `<div class="tt-t verm">CORRUPTED</div><p class="verm">${i.cor}</p>`;
 if (i.set) { const pcs = TITAN.map(s => { const tem = eq[s] && ITENS[eq[s]].set === i.set; return `<span class="${tem ? 'on' : ''}">${SLOTS[s]}</span>`; }).join(' · ');
  h += `<div class="tt-t azul">SET ${i.set.toUpperCase()}</div><p>${i.esta}</p><p class="pcs">${pcs}</p>`; }
 if (i.txt) h += `<p class="fraco">${i.txt}</p>`;
 const usado = !equipado && i.slot && eq[i.slot];
 if (usado) { const u = ITENS[usado]; const d = [['Dano','dano'],['Defesa','def'],['HP máximo','hp']].map(([n, k]) => [n, (i.st[k] || 0) - (u.st[k] || 0)]).filter(x => x[1]);
  h += `<div class="tt-cmp"><small>TROCANDO COM ${u.n.toUpperCase()}</small>${d.length ? d.map(([n, v]) => `<div class="${v > 0 ? 'sobe' : 'cai'}"><span>${n}</span><b>${v > 0 ? '▲ +' : '▼ −'}${fmt(Math.abs(v))}</b></div>`).join('') : '<div><span>Atributos iguais</span></div>'}${u.set === 'Titan' && i.set !== 'Titan' ? `<div class="cai"><span>Set Titan</span><b>▼ ${totais().titan} → ${totais().titan - 1} peças</b></div>` : ''}</div>`; }
 else if (!equipado && i.slot) h += `<div class="tt-cmp"><div class="sobe"><span>Casa vazia: ${SLOTS[i.slot].toLowerCase()}</span><b>equipar</b></div></div>`;
 h += `<div class="tt-pe">${trava.has(id) ? 'Travado: não vende, não solta' : id in bau || id in ext ? 'Botão direito traz para a bolsa' : bauAberto && !equipado ? 'Botão direito guarda no baú' : i.slot ? (equipado ? 'Botão direito tira' : 'Botão direito equipa') : 'Arraste para mover'}</div>`;
 return h + '</div>';
}

// Paineis do lado direito, com o jogo aparecendo atras. pan = caixa do painel; o bau encosta na esquerda dele.
const LADO = '<div class="ferr"></div><div class="zen"></div><div class="setp"></div><div class="stat"></div>';
const MOD = {
 i1: { nome:'Dragão de Prata', cel:44, pan:[794,42,790,600], bag:[826,176], brasa:['#4f9dff','#a9d4ff'], lat:{ x:[476,158], y:50, w:320, h:606, gx:32, gy:52, c:32, vao:5 }, hero:[1378,266,330], slots:{ helm:[1196,92,62,62], armor:[1196,166,62,80], gloves:[1196,258,62,56], pants:[1196,326,62,56], boots:[1196,394,62,56], wing:[1468,92,92,66], weapon:[1468,170,42,94], shield:[1518,170,42,94], pet:[1468,276,92,58], pend:[1468,346,42,42], ring1:[1518,346,42,42], ring2:[1518,400,42,42] },
  html:() => `<div class="fundo"></div><div class="nicho"></div><img class="moldura" src="img/p-prata.webp"><h2>Inventário</h2><div class="vest"><button class="on">Equipar</button><button data-fala="No jogo: troca para as skins">Skin</button></div><div class="extra"><button class="bt" data-fala="No jogo: conserta os itens">Reparar</button><button class="bt" data-d="ext">Bolsa extra</button></div><div class="med3"><button data-vai="p1" title="Personagem" aria-label="Personagem" style="--m:url(h/md-inf.webp);background-image:url(img/h/md-inf.webp)"></button><button data-vai="b1" title="Banco de Joias" aria-label="Banco de Joias" style="--m:url(h/md-ban.webp);background-image:url(img/h/md-ban.webp)"></button><button data-vai="lm" title="Minha loja pessoal" aria-label="Minha loja pessoal" style="--m:url(h/md-loj.webp);background-image:url(img/h/md-loj.webp)"></button></div><button class="b-solo" title="Mostrar só a bolsa" aria-label="Mostrar só a bolsa">»</button>` + LADO },
 iv: { nome:'Em pé', cls:'i1', cel:34, pan:[1224,34,360,718], bag:[1268,448], brasa:['#4f9dff','#a9d4ff'], lat:{ x:[866,508], y:50, w:360, h:718, gx:44, gy:56, c:34, vao:12 }, hero:[1400,210,222], slots:{ helm:[1246,98,42,42], armor:[1246,144,42,56], gloves:[1246,204,42,42], pants:[1246,250,42,42], boots:[1246,296,42,42], wing:[1484,98,78,50], weapon:[1484,152,37,64], shield:[1525,152,37,64], pet:[1484,220,78,42], pend:[1484,266,37,34], ring1:[1525,266,37,34], ring2:[1525,304,37,34] },
  html:() => `<div class="col"></div><div class="nicho"></div><h2>Inventário</h2><div class="vest"><button class="on">Equipar</button><button data-fala="No jogo: troca para as skins">Skin</button></div><div class="extra"><button class="bt" data-fala="No jogo: conserta os itens">Reparar</button><button class="bt" data-d="ext">Bolsa extra</button></div><div class="med3"><button data-vai="p1" title="Personagem" aria-label="Personagem" style="--m:url(h/md-inf.webp);background-image:url(img/h/md-inf.webp)"></button><button data-vai="b1" title="Banco de Joias" aria-label="Banco de Joias" style="--m:url(h/md-ban.webp);background-image:url(img/h/md-ban.webp)"></button><button data-vai="lm" title="Minha loja pessoal" aria-label="Minha loja pessoal" style="--m:url(h/md-loj.webp);background-image:url(img/h/md-loj.webp)"></button></div>` + LADO },
 i2: { nome:'Noite Limpa' , cel:36, pan:[1252,56,332,692], bag:[1274,408], brasa:['#7ab8ff','#ffd9a0'], hero:[1405,222,262], slots:{ helm:[1264,96,44,44], armor:[1264,144,44,66], gloves:[1264,214,44,44], pants:[1264,262,44,44], boots:[1264,310,44,44], wing:[1490,96,82,60], weapon:[1490,160,39,72], shield:[1533,160,39,72], pet:[1490,236,82,46], pend:[1490,286,25,25], ring1:[1518,286,25,25], ring2:[1547,286,25,25] },
  html:() => `<div class="fundo"></div><h2>Inventário</h2>` + LADO },
 i3: { nome:'Ouro Real', cel:38, pan:[1218,42,366,590], bag:[1249,178], brasa:['#ffb84a','#ff5a3a'], gav:[840,42,384,590], hero:[1032,262,310], slots:{ helm:[874,104,56,56], armor:[874,166,56,82], gloves:[874,254,56,56], pants:[874,316,56,56], boots:[874,378,56,56], wing:[1134,104,56,56], weapon:[1134,166,56,82], shield:[1134,254,56,56], pet:[1134,316,56,56], pend:[1134,378,26,26], ring1:[1164,378,26,26], ring2:[1134,408,26,26] },
  html:() => `<div class="gav"><div class="fundo2"></div><img class="moldura" src="img/p-ouro2.webp"><div class="arco"></div></div><div class="fundo"></div><img class="moldura m1" src="img/p-ouro.webp"><h2>Bolsa</h2><button class="b-gav"></button>` + LADO },
};
const cx4 = r => `left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`;

function desenhaInv(id, palco) {
 const M = MOD[id], c = M.cel, T = M.lat; palco.className = 'palco inv ' + (M.cls || '') + ' ' + id; palco.innerHTML = `<div class="jogo"></div><div class="tudo">${M.html()}<div class="heroi" style="left:${M.hero[0]}px;top:${M.hero[1]}px;height:${M.hero[2]}px"><img src="img/heroi.webp" alt="Seu personagem"></div><div class="slots"></div>
 <div class="bolsa b-bag" style="left:${M.bag[0]}px;top:${M.bag[1]}px;width:${c * N}px;height:${c * N}px;--c:${c}px"><div class="alvo"></div></div><button class="b-x" aria-label="Fechar inventário">✕</button></div>
 <div class="lat l-ext"><h2>Bolsa extra</h2><button class="b-x" aria-label="Fechar bolsa extra">✕</button><div class="bolsa b-ext" style="left:${T.gx}px;top:${T.gy}px;width:${T.c * N}px;height:${T.c * NE + T.vao * 3}px;--c:${T.c}px">${[0,1,2,3].map(p => `<div class="pgx ${p < LIBER ? '' : 'preso'}" style="top:${p * (4 * T.c + T.vao)}px;height:${4 * T.c}px">${p < LIBER ? '' : '<span></span><button class="bt" data-fala="No jogo: compra com moedas da loja">Comprar</button>'}</div>`).join('')}<div class="alvo"></div></div><div class="pe"><span>${LIBER} de 4 partes liberadas</span></div></div>
 <div class="lat l-bau"><h2>Baú</h2><button class="b-x" aria-label="Fechar baú">✕</button><div class="bolsa b-bau" style="left:${T.gx}px;top:${T.gy}px;width:${T.c * N}px;height:${T.c * NB}px;--c:${T.c}px"><div class="alvo"></div></div><div class="pe"><div class="din"><i></i><b class="z-bau"></b></div><span>Taxa <b>6.400</b></span><div class="pgs"><button data-pg="-1" aria-label="Página anterior">◀</button><b class="n-pg"></b><button data-pg="1" aria-label="Próxima página">▶</button></div></div><div class="pe2"><button class="bt" data-zen="1">Depositar</button><button class="bt" data-zen="-1">Retirar</button><button class="bt" data-orgb>Organizar</button><button class="cad" data-fala="No jogo: coloca senha no baú" aria-label="Senha"></button></div></div>
 <div class="demo"><button data-d="inv"></button><button data-d="bau"></button><button data-d="ext"></button></div><div class="aviso" role="status"></div>`;
 const $ = s => palco.querySelector(s), slots = $('.slots'), bolsa = $('.b-bag'), cofre = $('.b-bau'), sacola = $('.b-ext'), dom = {}; INV = { M, palco };
 const xBau = () => T.x[0], xExt = () => T.x[bauAberto ? 1 : 0], yE = y => y * T.c + (y >> 2) * T.vao;
 for (const q of ['.l-bau', '.l-ext']) Object.assign($(q).style, { top:T.y + 'px', width:T.w + 'px', height:T.h + 'px' });
 function abre() { $('.l-bau').style.left = xBau() + 'px'; $('.l-ext').style.left = xExt() + 'px'; $('.l-bau').classList.toggle('on', bauAberto && invAberto); $('.l-ext').classList.toggle('on', extAberto && invAberto); $('.tudo').classList.toggle('off', !invAberto); const d = palco.querySelectorAll('.demo button'); d[0].textContent = invAberto ? 'Fechar inventário (V)' : 'Abrir inventário (V)'; d[1].textContent = bauAberto && invAberto ? 'Fechar baú' : 'Abrir com o baú'; d[2].textContent = extAberto && invAberto ? 'Fechar bolsa extra' : 'Abrir bolsa extra'; }
 INV.abre = abre; palco.onclick = e => { const t = e.target, d = t.dataset; if (d.vai) return mostra(d.vai); if (t.classList.contains('b-solo')) { const so = palco.classList.toggle('solo'); t.textContent = so ? '«' : '»'; t.title = t.ariaLabel = so ? 'Mostrar o equipamento' : 'Mostrar só a bolsa'; return; }
  if (d.pg) { pgBau = (pgBau + +d.pg + 3) % 3; bau = baus[pgBau]; cofre.querySelectorAll('.it').forEach(x => { delete dom[x.dataset.id]; x.remove(); }); poe(); return; }
  if (d.zen) { const n = 1e6 * d.zen; if (zenBau + n < 0) return avisa('Não tem Zen no baú'); zenBau += n; poe(); return avisa(n > 0 ? '1.000.000 de Zen no baú' : '1.000.000 de Zen na bolsa'); }
  if ('orgb' in d) { const a = { ...bau }, ids = Object.keys(bau).sort((p, q) => ITENS[q].h * ITENS[q].w - ITENS[p].h * ITENS[p].w); ids.forEach(i => delete bau[i]); for (const i of ids) { const v = vaga(i, null, bau); if (!v) { Object.keys(bau).forEach(k => delete bau[k]); Object.assign(bau, a); return avisa('Não coube melhor do que está'); } bau[i] = v; } poe(); return avisa('Baú organizado'); }
  if (t.closest('.l-bau .b-x')) bauAberto = false; else if (t.closest('.l-ext .b-x')) extAberto = false; else if (t.closest('.tudo .b-x') || d.d === 'inv') { invAberto = !invAberto; if (!invAberto) bauAberto = extAberto = false; } else if (d.d === 'bau') { bauAberto = !(bauAberto && invAberto); if (bauAberto) invAberto = true; } else if (d.d === 'ext') { extAberto = !(extAberto && invAberto); if (extAberto) invAberto = true; } else return; abre(); };
 $('.ferr').innerHTML = `<label class="busca"><svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l5 5"/></svg><input placeholder="Buscar item" value="${busca}" aria-label="Buscar item"></label><div class="filtros">${FILTROS.map(f => `<button data-f="${f[0]}" title="${f[1]}">${f[1]}</button>`).join('')}</div>`;
 $('.zen').innerHTML = `<div class="din"><i></i><b>9.131.533</b><small>Zen</small></div><button class="b-org">Organizar</button><button class="b-tra">Travar</button>`;
 for (const s in M.slots) { const [x, y, w, h] = M.slots[s]; slots.insertAdjacentHTML('beforeend', `<div class="slot" data-s="${s}" data-k="${s.replace(/\d/, '')}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><small>${SLOTS[s]}</small></div>`); }
 const mk = id => { const i = ITENS[id], e = document.createElement('div'); e.className = 'it r-' + i.r; e.dataset.id = id; e.style.setProperty('--rc', RAR[i.r][1]); e.innerHTML = `<img src="img/i${i.ic}.webp" draggable="false" alt="${i.n}">${i.lv ? `<b>+${i.lv}</b>` : ''}${i.q ? `<b class="q">${i.q}</b>` : ''}<u></u>`; dom[id] = e; return e; };
 function casa(e, onde, x, y, w, h) { if (e.parentNode !== onde) onde.appendChild(e); Object.assign(e.style, { left:x + 'px', top:y + 'px', width:w + 'px', height:h + 'px' }); }
 function poe() {
  for (const s in M.slots) { const el = slots.querySelector(`[data-s=${s}]`), id = eq[s], v = id && ITENS[id]; el.classList.toggle('cheio', !!id); el.style.setProperty('--rc', v ? RAR[v.r][1] : 'transparent'); el.classList.toggle('falta', !id && s === 'boots'); el.querySelector('small').textContent = SLOTS[s];
   if (id) casa(dom[id] || mk(id), el, 0, 0, M.slots[s][2], M.slots[s][3]); }
  for (const id in bag) { const i = ITENS[id], [x, y] = bag[id]; casa(dom[id] || mk(id), bolsa, x * c, y * c, i.w * c, i.h * c); }
  for (const id in bau) { const i = ITENS[id], [x, y] = bau[id]; casa(dom[id] || mk(id), cofre, x * T.c, y * T.c, i.w * T.c, i.h * T.c); }
  for (const id in ext) { const i = ITENS[id], [x, y] = ext[id]; casa(dom[id] || mk(id), sacola, x * T.c, yE(y), i.w * T.c, i.h * T.c); }
  $('.z-bau').textContent = fmt(zenBau); $('.n-pg').textContent = pgBau + 1 + '/3';
  for (const id in dom) { const i = ITENS[id], q = busca.trim().toLowerCase(); dom[id].classList.toggle('apaga', !!(id in bag) && (filtro !== 'tudo' && i.k !== filtro || q && !i.n.toLowerCase().includes(q))); dom[id].classList.toggle('acha', !!q && i.n.toLowerCase().includes(q) && id in bag); dom[id].classList.toggle('trav', trava.has(id)); }
  palco.querySelectorAll('.filtros button').forEach(b => b.classList.toggle('on', b.dataset.f === filtro)); $('.b-tra').classList.toggle('on', modoTrava); palco.classList.toggle('travando', modoTrava);
  const t = totais(), L = [['Dano', fmt(t.dano)], ['Defesa', fmt(t.def)], ['HP', fmt(t.hp)], ['SD', fmt(t.sd)], ['Mana', fmt(t.mana)], ['Velocidade', t.vel]];
  $('.stat').innerHTML = L.map(l => `<div><span>${l[0]}</span><b>${l[1]}</b></div>`).join('');
  const cheio = t.titan === 5; palco.classList.toggle('setok', cheio);
  $('.setp').innerHTML = `<div class="set-c"><b>Set Titan</b><span>${t.titan} de 5 peças</span></div><div class="set-b">${TITAN.map(s => `<i class="${eq[s] && ITENS[eq[s]].set === 'Titan' ? 'on' : ''}"></i>`).join('')}</div><p>${cheio ? '<em>Completo:</em> Dano físico +9% · Proteção +3 · Dano de skill +25' : `Falta: <em>${TITAN.filter(s => !(eq[s] && ITENS[eq[s]].set === 'Titan')).map(s => SLOTS[s].toLowerCase()).join(', ')}</em>. Completo dá dano físico +9%, proteção +3 e dano de skill +25`}</p>`;
 }
 let avT; const avisa = t => { const a = $('.aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(avT); avT = setTimeout(() => a.classList.remove('on'), 2200); };
 function equipa(id, slot) { slot = slot || ITENS[id].slot; if (!slot) return avisa('Esse item não se equipa'); const old = eq[slot], de = bag[id]; if (old) { delete bag[id]; const v = cabe(old, ...de) ? de : vaga(old); if (!v) { bag[id] = de; return avisa('Sem espaço na bolsa para o item que sai'); } bag[old] = v; } else delete bag[id]; const antes = totais().titan; eq[slot] = id; poe(); if (totais().titan === 5 && antes < 5) { palco.classList.remove('festa'); void palco.offsetWidth; palco.classList.add('festa'); avisa('Set Titan completo'); } }
 function tira(id, slot, pos, G = bag) { const v = pos || vaga(id, null, G); if (!v) return avisa(G === bau ? 'Baú cheio' : G === ext ? 'Bolsa extra cheia' : 'Bolsa cheia'); eq[slot] = null; G[id] = v; poe(); }
 function passa(id, De, G, pos) { const v = pos || vaga(id, null, G); if (!v) return avisa(G === bau ? 'Baú cheio' : G === ext ? 'Bolsa extra cheia' : 'Bolsa cheia'); delete De[id]; G[id] = v; poe(); }
 const slotDe = id => Object.keys(eq).find(s => eq[s] === id);
 $('.busca input').oninput = e => { busca = e.target.value; poe(); };
 $('.filtros').onclick = e => { if (e.target.dataset.f) { filtro = e.target.dataset.f; poe(); } };
 $('.b-tra').onclick = () => { modoTrava = !modoTrava; poe(); avisa(modoTrava ? 'Clique nos itens para travar ou soltar' : 'Travas salvas'); };
 $('.b-org').onclick = () => { const fixo = {}, ids = []; for (const id in bag) trava.has(id) ? fixo[id] = bag[id] : ids.push(id); const antes = { ...bag }; bag = fixo; const ord = { arma:0, set:1, joia2:3, pet:3, outro:4, joia:5 }; ids.sort((a, b) => ITENS[b].h * ITENS[b].w - ITENS[a].h * ITENS[a].w || ord[ITENS[a].k] - ord[ITENS[b].k] || (ITENS[a].n < ITENS[b].n ? -1 : 1)); for (const id of ids) { const v = vaga(id); if (!v) { bag = antes; avisa('Não coube melhor do que está'); return; } bag[id] = v; } poe(); avisa('Organizado. Os travados ficaram no lugar'); };
 // arrastar
 let g = null; const tip = document.getElementById('dica');
 const some = () => { tip.classList.remove('on'); };
 const pt = e => { const r = palco.getBoundingClientRect(), k = r.width / 1600; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k, k]; };
 palco.onpointerdown = e => { const el = e.target.closest('.it'); if (!el || e.button) return; const id = el.dataset.id; if (modoTrava) { trava.has(id) ? trava.delete(id) : trava.add(id); poe(); return; } e.preventDefault(); const [x, y] = pt(e); g = { id, el, x0:x, y0:y, de:slotDe(id), on:false }; palco.setPointerCapture(e.pointerId); };
 palco.onpointermove = e => {
  if (g) { const [x, y] = pt(e), i = ITENS[g.id]; if (!g.on) { if (Math.hypot(x - g.x0, y - g.y0) < 5) return; g.on = true; some(); g.f = g.el.cloneNode(true); g.f.className += ' fant'; g.f.style.width = i.w * c + 'px'; g.f.style.height = i.h * c + 'px'; palco.appendChild(g.f); g.el.classList.add('saiu'); slots.querySelectorAll('.slot').forEach(s => s.classList.toggle('aceita', serve(g.id, s.dataset.s))); }
   g.f.style.left = x - i.w * c / 2 + 'px'; g.f.style.top = y - i.h * c / 2 + 'px'; const em = (X, A) => A && x > X + T.gx && x < X + T.gx + N * T.c && y > T.y + T.gy && y < T.y + T.gy + A, O = em(xBau(), bauAberto && NB * T.c) ? [xBau() + T.gx, T.y + T.gy, bau, cofre, NB, T.c] : em(xExt(), extAberto && NE * T.c + 3 * T.vao) ? [xExt() + T.gx, T.y + T.gy, ext, sacola, NE, T.c] : [M.bag[0], M.bag[1], bag, bolsa, N, c], k = O[5], pv = O[2] === ext ? Math.floor((y - O[1]) / (4 * k + T.vao)) * T.vao : 0, cx = Math.round((x - i.w * k / 2 - O[0]) / k), cy = Math.round((y - pv - i.h * k / 2 - O[1]) / k), dentro = x > O[0] && y > O[1] && x < O[0] + N * k && y < O[1] + O[4] * k + (O[2] === ext ? 3 * T.vao : 0); palco.querySelectorAll('.alvo').forEach(a => a.className = 'alvo'); const alvo = O[3].querySelector('.alvo'); g.G = O[2];
   g.cx = Math.max(0, Math.min(N - i.w, cx)); g.cy = Math.max(0, Math.min(O[4] - i.h, cy)); g.ok = dentro && cabe(g.id, g.cx, g.cy, null, g.G); g.dentro = dentro; alvo.className = 'alvo' + (dentro ? g.ok ? ' ok' : ' nao' : ''); Object.assign(alvo.style, { left:g.cx * k + 'px', top:(O[2] === ext ? yE(g.cy) : g.cy * k) + 'px', width:i.w * k + 'px', height:i.h * k + 'px' }); return; }
  const el = e.target.closest && e.target.closest('.it'); if (!el || el.classList.contains('apaga')) return some(); const id = el.dataset.id; if (tip.dataset.id !== id || !tip.classList.contains('on')) { tip.innerHTML = tooltip(id, !!slotDe(id)); tip.dataset.id = id; tip.classList.add('on'); } poeDica(e);
 };
 palco.onpointerup = e => { if (!g) return; const k = g; g = null; if (!k.on) return; k.f.remove(); k.el.classList.remove('saiu'); palco.querySelectorAll('.alvo').forEach(a => a.className = 'alvo'); slots.querySelectorAll('.slot').forEach(s => s.classList.remove('aceita')); const s = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest && x.closest('.slot')).find(Boolean);
  if (s && serve(k.id, s.dataset.s) && !k.de) { const de = k.id in bau ? bau : k.id in ext ? ext : null; if (de) { const v = vaga(k.id); if (!v) return avisa('Bolsa cheia'); delete de[k.id]; bag[k.id] = v; } equipa(k.id, s.dataset.s); } else if (k.dentro) { if (!k.ok) avisa('Não cabe aí'); else if (k.de) tira(k.id, k.de, [k.cx, k.cy], k.G); else passa(k.id, k.id in bau ? bau : k.id in ext ? ext : bag, k.G, [k.cx, k.cy]); } else if (s && s.dataset.s !== k.de) avisa('Esse item não vai nessa casa'); };
 palco.onpointercancel = () => { if (g && g.f) g.f.remove(); if (g) g.el.classList.remove('saiu'); g = null; };
 palco.onpointerleave = some;
 palco.oncontextmenu = e => { e.preventDefault(); const el = e.target.closest('.it'); if (!el) return; some(); const id = el.dataset.id, s = slotDe(id); s ? tira(id, s) : id in bau ? passa(id, bau, bag) : id in ext ? passa(id, ext, bag) : bauAberto ? passa(id, bag, bau) : equipa(id); };
 poe(); abre(); INV.poe = poe; INV.passa = passa; INV.equipa = equipa;
}
function poeDica(e) { const t = document.getElementById('dica'), w = t.offsetWidth, h = t.offsetHeight; let x = e.clientX + 22, y = e.clientY - 40; if (x + w > innerWidth - 8) x = e.clientX - w - 22; y = Math.max(8, Math.min(innerHeight - h - 8, y)); t.style.transform = `translate(${Math.max(8, x)}px,${y}px)`; }
addEventListener('keydown', e => { if (!INV || /INPUT/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (k === 'v' || k === 'i') INV.palco.querySelector('[data-d=inv]').click(); else if (k === 'escape') { if (bauAberto || extAberto) { bauAberto = extAberto = false; INV.abre(); } else if (invAberto) INV.palco.querySelector('[data-d=inv]').click(); } });
