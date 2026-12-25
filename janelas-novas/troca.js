'use strict';
// Troca: as cores e os botoes do jogo (azul, vermelho quando a oferta muda, verde quando aceita), com amarelo para "falta voce".
const TR9 = (() => {
 let t1 = 0, t2 = 0, rel = 0; const para = () => { clearTimeout(t1); clearTimeout(t2); clearInterval(rel); rel = 0; };
 const corZen = v => v >= 1e7 ? '#ff4b3e' : v >= 1e6 ? '#ff9600' : v >= 1e5 ? '#2fd64a' : '#ffdc96', ESPERA = 6;
 const est = eu => eu ? TRO.eu ? 'verde' : TRO.ele ? 'amar' : 'azul' : TRO.mud.size ? 'verm' : TRO.ele ? 'verde' : TRO.eu ? 'amar' : 'azul';
 const DIZ = { azul:'Escolhendo', amar:'Esperando', verm:'Mudou a oferta', verde:'Aceitou' };
 const lado = (eu, c) => { const s = est(eu), z = eu ? TRO.zen : TRO.zenD, L = eu ? TRO.meu : TRO.dele; let g = G8(L, 8, 4, c); for (const id of TRO.mud) g = g.replace(new RegExp(`(<div class="it loj [^"]*)(" data-id="${id}"[^>]*>)`), '$1 mudou9$2<u class="at-t">Atenção!</u>');
  return `<section class="pt9 e-${s} ${eu ? 'meu' : 'dele'}"><header><b>${eu ? 'WaNTeD' : 'Noob'}</b>${eu ? '' : '<span class="nv-t">Lv. 400</span>'}<em>${DIZ[s]}</em></header>${g}<footer><i class="moe"></i><small>Zen</small><strong style="color:${corZen(z)}">${nn(z)}</strong>${eu ? `<button class="bt bz-t" data-g="tzen" title="Pôr Zen na troca">Pôr Zen</button>` : ''}</footer></section>`; };
 const aviso = () => TRO.mud.size ? ['verm', 'Atenção! Noob mudou a oferta', 'Confira o item marcado antes de aceitar'] : TRO.eu && TRO.ele ? ['verde', 'Os dois aceitaram', 'Trocando os itens'] : TRO.eu ? ['amar', 'Você aceitou', 'Esperando o Noob aceitar'] : TRO.ele ? ['amar', 'Noob aceitou', 'Falta você'] : ['azul', 'Monte sua oferta', 'Confira o nível e os itens do Noob'];
 const modal = () => { const m = TRO.modal; if (!m) return ''; const q = (t, p, s, n) => `<div class="mo-t"><div><h3>${t}</h3>${p}<div class="bts-t"><button class="bt" data-g="mnao">${n}</button><button class="bt azul" data-g="msim">${s}</button></div></div></div>`;
  if (m === 'zen') return q('Zen na troca', `<input class="cp-t" inputmode="numeric" maxlength="13" aria-label="Quanto Zen" value="${TRO.val ? nn(+TRO.val) : ''}" placeholder="0"><div class="ra-t">${[['+1 mi', 1e6], ['+10 mi', 1e7], ['Tudo', -1], ['Limpar', 0]].map(x => `<button class="bt" data-g="mz" data-x="${x[1]}">${x[0]}</button>`).join('')}</div><p>Você tem ${nn(zenB + TRO.zen)}</p>`, 'Pôr', 'Voltar');
  if (m === 'alerta') return q('Aceitar mesmo assim?', `<p>${TRO.txt}</p><p class="ve-t">A oferta ficou pior que antes.</p>`, 'Aceitar', 'Voltar');
  return q('Pedido de troca', '<p><b>Noob</b> <span class="nv-t">Lv. 400</span></p><p>quer trocar itens com você.</p>', 'Aceitar', 'Recusar'); };
 const html = c => { const a = aviso(); return `<div class="tr9">${lado(0, c)}<div class="av-t a-${a[0]}"><span class="gr-t" data-kk="${a[0]}"><img class="gi9" src="img/c/an-${a[0]}.webp" alt=""><img class="md-t" src="img/c/m-${{ azul:'trocar', amar:'esp', verm:'al', verde:'ok' }[a[0]]}-n.webp" alt=""></span><p><b>${a[1]}</b><span>${a[2]}</span></p></div>${lado(1, c)}<div class="bts-t fim"><button class="bt" data-g="x">Cancelar</button><button class="bt azul si-t ${TRO.eu ? 'on' : ''} ${TRO.trava ? 'esp9' : ''}" data-g="ace" ${TRO.trava ? 'disabled' : ''}><span>${TRO.trava ? 'Aguarde ' + TRO.trava : TRO.eu ? 'Desfazer' : 'Aceitar'}</span></button></div>${modal()}</div>`; };
 const segura = A => { TRO.trava = ESPERA; clearInterval(rel); const T = TRO; rel = setInterval(() => { if (T !== TRO || !A.d.isConnected) return para(); T.trava = Math.max(0, T.trava - 1); if (!T.trava) { clearInterval(rel); rel = 0; } const b = A.d.querySelector('.fim .si-t'); if (b) { b.disabled = !!T.trava; b.classList.toggle('esp9', !!T.trava); b.querySelector('span').textContent = T.trava ? 'Aguarde ' + T.trava : 'Aceitar'; } }, 1000); };
 // Qualquer mudanca minha derruba os dois aceites e trava o botao, como no jogo.
 const muda = A => { clearTimeout(t1); clearTimeout(t2); if (TRO.eu || TRO.ele) { TRO.eu = TRO.ele = false; segura(A); A.fala('A troca mudou. Os dois precisam aceitar de novo'); } };
 // So da para aceitar se o que vem cabe na bolsa.
 const cabeTudo = () => { const pos = []; let ok = true; for (const o of TRO.dele) { const v = vaga(o.id); if (!v) { ok = false; break; } bag[o.id] = v; pos.push(o.id); } for (const id of pos) delete bag[id]; return ok; };
 const noobMuda = A => { const o = TRO.dele.find(o => ITENS[o.id].ic === '7-21'); if (!o) return; const v = ITENS[o.id], id = novoItem('7-21', { lv:9 }); TRO.txt = `${v.n} +${v.lv} virou ${ITENS[id].n} +9.`; o.id = id; TRO.mud = new Set([id]); TRO.eu = TRO.ele = false; TRO.fase = 1; segura(A); A.pinta(); };
 const fecha = A => { if (!cabeTudo()) { TRO.eu = TRO.ele = false; A.pinta(); return A.fala('Sem espaço na bolsa'); } for (const o of TRO.dele) bag[o.id] = vaga(o.id); zenB += TRO.zenD; TRO.dele = []; TRO.meu = []; TRO.zen = TRO.zenD = 0; TRO.feita = 1; INV.poe(); A.fala('Troca feita'); A.some(); };
 const aceita = A => { TRO.eu = true; TRO.mud = new Set(); A.pinta(); const T = TRO; if (!TRO.fase) t1 = setTimeout(() => T === TRO && A.d.isConnected && T.eu && noobMuda(A), 1500); else t1 = setTimeout(() => { if (T !== TRO || !A.d.isConnected || !T.eu) return; T.ele = true; A.pinta(); t2 = setTimeout(() => T === TRO && A.d.isConnected && T.eu && T.ele && fecha(A), 1500); }, 1500); };
 const cancela = A => { para(); if (!TRO.feita) { for (const o of TRO.meu) bag[o.id] = o.vem && cabe(o.id, o.vem[0], o.vem[1]) ? o.vem : vaga(o.id) || o.vem; zenB += TRO.zen; } novo(); INV.poe(); A.some(); };
 const novo = () => { para(); TRO = { dele:[poe1('7-21',0,0), poe1('14-13',2,0)], zenD:25e5, meu:[], zen:0, eu:false, ele:false, mud:new Set(), trava:0, fase:0, modal:'', val:'' }; };
 const clica = (g, x, A) => {
  if (g === 'ace') { if (TRO.trava) return 1; if (TRO.eu) { clearTimeout(t1); clearTimeout(t2); TRO.eu = TRO.ele = false; return A.pinta(), 1; } if (!cabeTudo()) return A.fala('Sem espaço na bolsa para o que você vai receber'), 1; if (TRO.mud.size) { TRO.modal = 'alerta'; return A.pinta(), 1; } return aceita(A), 1; }
  if (g === 'tzen') { TRO.modal = 'zen'; TRO.val = TRO.zen ? '' + TRO.zen : ''; A.pinta(); A.d.querySelector('.cp-t').focus(); return 1; }
  if (g === 'mz') { const m = zenB + TRO.zen, v = +x; TRO.val = '' + (v < 0 ? m : v ? Math.min(m, (+TRO.val || 0) + v) : 0); return A.pinta(), 1; }
  if (g === 'mnao') { const p = TRO.modal === 'pedido'; TRO.modal = ''; if (p) A.some(); else A.pinta(); return 1; }
  if (g === 'msim') { const m = TRO.modal; if (m === 'zen') { const v = +TRO.val || 0; if (v > zenB + TRO.zen) return A.fala('Zen insuficiente'), 1; TRO.modal = ''; if (v !== TRO.zen) { zenB += TRO.zen - v; TRO.zen = v; muda(A); } return A.pinta(), 1; } TRO.modal = ''; if (m === 'alerta') aceita(A); else A.pinta(); return 1; }
  if (g === 'x') return cancela(A), 1; return 0; };
 const digita = e => { const c = e.target.closest('.cp-t'); if (!c) return; TRO.val = c.value.replace(/\D/g, '').slice(0, 10); c.value = TRO.val ? nn(+TRO.val) : ''; };
 return { html, clica, muda, cancela, novo, digita };
})();
GMOD.tr.html = TR9.html;
