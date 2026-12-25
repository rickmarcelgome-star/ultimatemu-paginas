'use strict';
// Banco de Joias encaixado no inventario (bj deitado, bjv em pe): guarda e retira direto na bolsa de verdade.
const BJ9 = (() => {
 const K9 = ic => ic[0] === 'j' ? ic : 'i' + ic;
 let base = null, S = { s:1, q:1 }; const Q = [1, 10, 20, 30];
 const zera = () => { base = base || JO.map(j => j.q); JO.forEach((j, i) => j.q = base[i]); S = { s:1, q:1 }; };
 const deBolsa = ic => Object.keys(bag).filter(id => K9(ITENS[id].ic) === ic), soma = ic => deBolsa(ic).reduce((a, id) => a + (ITENS[id].q || 1), 0);
 const html = () => { const j = JO[S.s], n = soma(j.ic), tem = JO.some(x => soma(x.ic));
  return `<div class="gb9">${JO.map((x, i) => `<button data-g="bj-j" data-x="${i}" title="${x.n}" class="${i === S.s ? 'on' : ''} ${x.q ? '' : 'zero'}"><img src="img/${x.ic}.webp" alt=""><b>${nn(x.q)}</b></button>`).join('')}<i></i><i></i></div>
  <div class="nb9"><img src="img/${j.ic}.webp" alt=""><h3>${j.n}</h3><p>No banco <b>${nn(j.q)}</b><span></span>Na bolsa <b>${nn(n)}</b></p></div>
  <div class="sel-c">${Q.map(k => `<button data-g="bj-q" data-x="${k}" class="${S.q === k ? 'on' : ''}">${k}</button>`).join('')}</div>
  <div class="bb9"><button class="bt azul" data-g="bj-g" ${n >= S.q ? '' : 'disabled'}>Depositar</button><button class="bt azul" data-g="bj-r" ${j.q >= S.q ? '' : 'disabled'}>Retirar</button><button class="bt" data-g="bj-t" ${tem ? '' : 'disabled'}>Guardar todas as joias</button></div>`; };
 const tiraN = (ic, n, A, fora) => { for (const id of deBolsa(ic)) { if (!n) break; const q = ITENS[id].q || 1, p = bag[id]; fora(id); if (q > n) { const r = novoItem(ITENS[id].ic, { ...ITENS[id], q:q - n }); bag[r] = p; n = 0; } else n -= q; } INV.poe(); };
 const guarda = (id, A, fora) => { const i = JO.findIndex(j => j.ic === K9(ITENS[id].ic)); if (i < 0) return A.fala('Aqui só entram joias'); const n = ITENS[id].q || 1; fora(id); INV.poe(); JO[i].q += n; S.s = i; A.pinta(); A.fala(`${n} ${JO[i].n} no banco`); };
 const tira = (i, n, A, por) => { const j = JO[i]; S.s = i; if (j.q < n) return A.pinta(), A.fala('Não tem tudo isso no banco'); const id = novoItem(j.ic.replace(/^i/, ''), { n:j.n, ic:j.ic.replace(/^i/, ''), slot:'', w:1, h:1, r:'joia', k:'joia', lv:0, q:n }); if (!por(id)) return; j.q -= n; A.pinta(); A.fala(`${n} ${j.n} na bolsa`); };
 const clica = (g, x, A, fora, por) => { if (g === 'bj-j') { S.s = +x; A.pinta(); } else if (g === 'bj-q') { S.q = +x; A.pinta(); } else if (g === 'bj-g') { const j = JO[S.s]; if (soma(j.ic) < S.q) return 1; tiraN(j.ic, S.q, A, fora); j.q += S.q; A.pinta(); A.fala(`${S.q} ${j.n} no banco`); } else if (g === 'bj-r') tira(S.s, S.q, A, por); else if (g === 'bj-t') { let t = 0; for (const j of JO) { const n = soma(j.ic); if (n) { tiraN(j.ic, n, A, fora); j.q += n; t += n; } } A.pinta(); A.fala(`${t} joias guardadas`); } else return 0; return 1; };
 return { zera, html, guarda, tira, clica, conta:() => JO.map(j => j.q + soma(j.ic)).join() };
})();
