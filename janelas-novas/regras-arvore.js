// REGRAS DA ÁRVORE — módulo puro (sem tela). A página usa este arquivo e o servidor deve seguir exatamente a mesma lógica:
// comprar (rascunho + confirmação), devolver (marcar + confirmação), validar e ler/gravar o código da build.
// O cliente nunca é confiável: o servidor refaz validar()/importar() em tudo o que receber.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.ARVRegras = factory(); })(this, function () {
  'use strict';
  function criar(D) {
    var by = {}; D.nos.forEach(function (n) { by[n.id] = n; });
    var CFG = D.pontos.config, ARO = D.nos.filter(function (n) { return n.aro; }).map(function (n) { return n.id; });
    var cfg = function (k, d) { return CFG[k] == null ? d : CFG[k]; };
    var GUARDA = +cfg('Tree.Master.MinSectorPoints', 0);
    var PRECO = { ponto: +cfg('Tree.Refund.ZenPerPoint', 1000), asc: +cfg('Tree.Refund.AscensionZenPerPoint', cfg('Tree.Refund.ZenPerPoint', 1000)), reset: +cfg('Tree.Reset.Cost', 100000),
      mult: { small: +cfg('Tree.Refund.Mult.Small', 1), notable: +cfg('Tree.Refund.Mult.Notable', 1), master: +cfg('Tree.Refund.Mult.Master', 1) }, moeda: cfg('Tree.Refund.Currency', 'zen') };

    function existe(id) { return Object.prototype.hasOwnProperty.call(by, id); }
    function ehAsc(id) { return !!by[id].asc; }
    function ehTeia(id) { return !by[id].classe; }
    function custo(id) { var n = by[id]; return n.classe ? 1 : (n.custo == null ? 1 : n.custo); }
    function soma(ids) { var k = 0; ids.forEach(function (id) { k += custo(id); }); return k; }
    function doJogador(classe, id) { var n = by[id]; return n.tipo !== 'start' && (!n.classe || (n.classe === classe && !!n.asc)); }
    function ascMax(classe) { return D.classes[classe].ascensao.pontos_max; }
    function inicio(classe) { return classe + '_start'; }

    function novo(classe, o) { o = o || {}; return { classe: classe, tem: new Set(), rasc: new Set(), dev: new Set(), hist: [], total: o.total == null ? D.pontos.total : o.total, ascPts: Math.max(0, Math.min(ascMax(classe), o.ascPts || 0)), zen: o.zen == null ? 0 : o.zen, resets: o.resets == null ? +cfg('Tree.Respec.FreeFullResets', 0) : o.resets }; }
    function posse(S) { var p = new Set(S.tem); S.rasc.forEach(function (id) { p.add(id); }); return p; }
    function restante(S) { var p = new Set(S.tem); S.dev.forEach(function (id) { p.delete(id); }); return p; }
    function gastosDe(ids) { var k = 0; ids.forEach(function (id) { if (ehTeia(id)) k += custo(id); }); return k; }
    function ascDe(ids) { var k = 0; ids.forEach(function (id) { if (ehAsc(id)) k++; }); return k; }
    function gastos(S) { return gastosDe(posse(S)); }
    function ascGastos(S) { return ascDe(posse(S)); }
    function ptsSetor(ids, st) { var k = 0; ids.forEach(function (id) { var n = by[id]; if (!n.classe && !n.mestre && n.setor === st) k += custo(id); }); return k; }
    function guardaFalta(ids) { var r = null; if (!GUARDA) return r; ids.forEach(function (id) { var n = by[id]; if (r || !n.mestre) return; var k = ptsSetor(ids, n.setor); if (k < GUARDA) r = { mestre: id, tem: k, falta: GUARDA - k }; }); return r; }

    // componentes da teia dentro de um conjunto
    function componentes(set) { var visto = new Set(), out = []; set.forEach(function (id) { if (visto.has(id) || !ehTeia(id)) return; var c = [id], q = [id]; visto.add(id); while (q.length) { var u = q.pop(); by[u].conexoes.forEach(function (v) { if (set.has(v) && ehTeia(v) && !visto.has(v)) { visto.add(v); c.push(v); q.push(v); } }); } out.push(c); }); return out; }
    function ascLigados(classe, set) { var visto = new Set([inicio(classe)]), q = [inicio(classe)]; while (q.length) { var u = q.pop(); by[u].conexoes.forEach(function (v) { if (set.has(v) && ehAsc(v) && !visto.has(v)) { visto.add(v); q.push(v); } }); } return visto; }

    // REGRA CENTRAL: um conjunto de pontos é válido se (1) todos existem e são do jogador, (2) a teia é UMA peça só que contém
    // pelo menos um ponto do aro, (3) todo ponto de ascensão liga ao emblema por pontos de ascensão, (4) a trava do Mestre (se ligada).
    function valido(classe, ids) {
      var set = ids instanceof Set ? ids : new Set(ids), ruim = null;
      set.forEach(function (id) { if (!ruim && (!existe(id) || !doJogador(classe, id))) ruim = id; }); if (ruim) return { ok: false, erro: 'ponto-invalido', id: ruim };
      var comps = componentes(set);
      if (comps.length > 1) return { ok: false, erro: 'ilha' };
      if (comps.length === 1 && !comps[0].some(function (id) { return by[id].aro; })) return { ok: false, erro: 'sem-aro' };
      var lig = ascLigados(classe, set), solto = null; set.forEach(function (id) { if (!solto && ehAsc(id) && !lig.has(id)) solto = id; }); if (solto) return { ok: false, erro: 'ascensao-solta', id: solto };
      var g = guardaFalta(set); if (g) return { ok: false, erro: 'guarda', id: g.mestre };
      return { ok: true };
    }
    // quem "depende" de um ponto: o que teria de sair junto para o resto continuar válido (nunca sobra ilha)
    function dependentes(classe, ids, id) {
      var set = new Set(ids); set.delete(id); var fora = [];
      for (var volta = 0; volta < 50; volta++) {
        var mudou = false, comps = componentes(set);
        if (comps.length) { var comAro = comps.filter(function (c) { return c.some(function (x) { return by[x].aro; }); }), fica = null; comAro.forEach(function (c) { if (!fica || c.length > fica.length) fica = c; });
          comps.forEach(function (c) { if (c !== fica) c.forEach(function (x) { set.delete(x); fora.push(x); mudou = true; }); }); }
        var lig = ascLigados(classe, set); Array.from(set).forEach(function (x) { if (ehAsc(x) && !lig.has(x)) { set.delete(x); fora.push(x); mudou = true; } });
        var g = guardaFalta(set); if (g) { set.delete(g.mestre); fora.push(g.mestre); mudou = true; }
        if (!mudou) break;
      }
      return fora;
    }

    // ---- comprar: caminho mais barato (todo ponto custa: comum 1, notável 2, Mestre 3; ascensão 1 do bolso de ascensão)
    function caminho(S, alvo) {
      if (!existe(alvo) || !doJogador(S.classe, alvo)) return null;
      var p = posse(S), tA = ehAsc(alvo), dist = {}, prev = {}, feito = {}, fila = [];
      if (tA) { dist[inicio(S.classe)] = 0; prev[inicio(S.classe)] = null; fila.push(inicio(S.classe)); p.forEach(function (id) { if (ehAsc(id)) { dist[id] = 0; prev[id] = null; fila.push(id); } }); }
      else { var temTeia = false; p.forEach(function (id) { if (ehTeia(id)) { temTeia = true; dist[id] = 0; prev[id] = null; fila.push(id); } }); if (!temTeia) ARO.forEach(function (id) { dist[id] = custo(id) + .001; prev[id] = null; fila.push(id); }); }
      while (fila.length) {
        var bi = 0; for (var i = 1; i < fila.length; i++) if (dist[fila[i]] < dist[fila[bi]]) bi = i;
        var u = fila.splice(bi, 1)[0]; if (feito[u]) continue; feito[u] = 1; if (u === alvo) break;
        var c = by[u].conexoes; for (var j = 0; j < c.length; j++) { var v = c[j]; if (feito[v] || !doJogador(S.classe, v) || ehAsc(v) !== tA) continue; var nd = dist[u] + custo(v) + .001; if (!(v in dist) || nd < dist[v]) { dist[v] = nd; prev[v] = u; fila.push(v); } }
      }
      if (!feito[alvo]) return null; var out = [], x = alvo; while (x && !p.has(x) && x !== inicio(S.classe)) { out.push(x); x = prev[x]; } return out.reverse();
    }
    function olhar(S, alvo) { // o que aconteceria ao clicar para comprar (não muda nada)
      if (!existe(alvo) || !doJogador(S.classe, alvo)) return { ok: false, motivo: 'invalido' };
      if (posse(S).has(alvo)) return { ok: false, motivo: 'ja-tem' };
      if (S.dev.size) return { ok: false, motivo: 'devolucao-aberta' };
      var p = caminho(S, alvo); if (!p || !p.length) return { ok: false, motivo: 'sem-caminho' };
      var asc = ehAsc(alvo), pc = asc ? p.length : soma(p), sobra = asc ? S.ascPts - ascGastos(S) : S.total - gastos(S);
      if (pc > sobra) return { ok: false, motivo: asc ? 'sem-ascensao' : 'sem-pontos', ids: p, custo: pc, sobra: sobra, falta: pc - sobra };
      if (!asc) { var todos = posse(S); p.forEach(function (id) { todos.add(id); }); var g = guardaFalta(todos); if (g) return { ok: false, motivo: 'guarda', ids: p, custo: pc, sobra: sobra, mestre: g.mestre, tem: g.tem, falta: g.falta }; }
      return { ok: true, ids: p, custo: pc, sobra: sobra, asc: asc };
    }
    function marcar(S, alvo) { var r = olhar(S, alvo); if (!r.ok) return r; r.ids.forEach(function (id) { S.rasc.add(id); }); S.hist.push({ add: r.ids.slice() }); return r; }
    function desmarcar(S, id) { // tira um ponto do rascunho (grátis): só ponta
      if (!S.rasc.has(id)) return { ok: false, motivo: 'nao-rascunho' };
      var dep = dependentes(S.classe, posse(S), id); if (dep.length) return { ok: false, motivo: 'preso', dependentes: dep };
      S.rasc.delete(id); S.hist.push({ del: id }); return { ok: true };
    }
    function desfazer(S) { if (S.dev.size) return { ok: false, motivo: 'devolucao-aberta' }; var a = S.hist.pop(); if (!a) return { ok: false, motivo: 'nada' }; if (a.add) a.add.forEach(function (id) { S.rasc.delete(id); }); else S.rasc.add(a.del);
      if (!valido(S.classe, posse(S)).ok) { if (a.add) a.add.forEach(function (id) { S.rasc.add(id); }); else S.rasc.delete(a.del); S.hist.push(a); return { ok: false, motivo: 'preso' }; } return { ok: true }; }
    function limparRascunho(S) { var k = S.rasc.size; S.rasc = new Set(); S.hist = []; return { ok: k > 0, apagados: k }; }
    // CONFIRMAR é o único jeito de um ponto virar "aprendido"
    function confirmar(S) {
      if (!S.rasc.size) return { ok: false, motivo: 'nada' };
      var p = posse(S), v = valido(S.classe, p); if (!v.ok) return { ok: false, motivo: 'invalido', erro: v.erro };
      if (gastosDe(p) > S.total) return { ok: false, motivo: 'sem-pontos' }; if (ascDe(p) > S.ascPts) return { ok: false, motivo: 'sem-ascensao' };
      var r = { ok: true, pontos: gastosDe(S.rasc), ascPontos: ascDe(S.rasc), ids: Array.from(S.rasc) }; S.rasc.forEach(function (id) { S.tem.add(id); }); S.rasc = new Set(); S.hist = []; return r;
    }

    // ---- devolver: só pontos confirmados, da ponta para dentro; preço por PONTO GASTO (Mestre = 3×)
    function precoDe(id) { var n = by[id]; if (n.asc) return PRECO.asc; return Math.round(PRECO.ponto * custo(id) * (n.mestre ? PRECO.mult.master : n.tipo === 'notable' ? PRECO.mult.notable : PRECO.mult.small)); }
    function precoDevolucao(S, ids) { var r = { pontos: 0, ascPontos: 0, zen: 0, nos: 0 }; (ids || S.dev).forEach(function (id) { r.nos++; if (ehAsc(id)) r.ascPontos++; else r.pontos += custo(id); r.zen += precoDe(id); }); return r; }
    function marcarDevolucao(S, id, comDependentes) {
      if (S.rasc.size) return { ok: false, motivo: 'rascunho-aberto' };
      if (!S.tem.has(id)) return { ok: false, motivo: 'nao-tem' }; if (S.dev.has(id)) return { ok: false, motivo: 'ja-marcado' };
      var dep = dependentes(S.classe, restante(S), id);
      if (dep.length && !comDependentes) return { ok: false, motivo: 'preso', dependentes: dep };
      S.dev.add(id); dep.forEach(function (x) { S.dev.add(x); }); return { ok: true, marcados: [id].concat(dep) };
    }
    function desmarcarDevolucao(S, id) { // ao voltar atrás, volta junto o que for preciso para o ponto não ficar solto
      if (!S.dev.has(id)) return { ok: false, motivo: 'nao-marcado' };
      var r = restante(S), junto = [];
      if (ehAsc(id)) { var visto = {}, q = [id], prev = {}, achou = null; visto[id] = 1; while (q.length && !achou) { var u = q.shift(); by[u].conexoes.forEach(function (v) { if (achou || visto[v]) return; if (v === inicio(S.classe) || (r.has(v) && ehAsc(v))) { achou = u; return; } if (S.dev.has(v) && ehAsc(v)) { visto[v] = 1; prev[v] = u; q.push(v); } }); } for (var x = achou; x && x !== id; x = prev[x]) junto.push(x); }
      else { var temTeia = false; r.forEach(function (x) { if (ehTeia(x)) temTeia = true; });
        var visto2 = {}, q2 = [id], prev2 = {}, fim = null; visto2[id] = 1;
        while (q2.length && !fim) { var u2 = q2.shift(); if (temTeia ? by[u2].conexoes.some(function (v) { return r.has(v) && ehTeia(v); }) : !!by[u2].aro) { fim = u2; break; } by[u2].conexoes.forEach(function (v) { if (!visto2[v] && S.dev.has(v) && ehTeia(v)) { visto2[v] = 1; prev2[v] = u2; q2.push(v); } }); }
        if (!fim) return { ok: false, motivo: 'preso' }; for (var y = fim; y && y !== id; y = prev2[y]) junto.push(y); }
      var teste = new Set(r); teste.add(id); junto.forEach(function (z) { teste.add(z); }); if (!valido(S.classe, teste).ok) return { ok: false, motivo: 'preso' };
      S.dev.delete(id); junto.forEach(function (z) { S.dev.delete(z); }); return { ok: true, desmarcados: [id].concat(junto) };
    }
    function limparDevolucao(S) { var k = S.dev.size; S.dev = new Set(); return { ok: k > 0 }; }
    function confirmarDevolucao(S) {
      if (!S.dev.size) return { ok: false, motivo: 'nada' }; if (S.rasc.size) return { ok: false, motivo: 'rascunho-aberto' };
      var bad = null; S.dev.forEach(function (id) { if (!S.tem.has(id)) bad = id; }); if (bad) return { ok: false, motivo: 'invalido' };
      var r = restante(S), v = valido(S.classe, r); if (!v.ok) return { ok: false, motivo: 'ilha', erro: v.erro };
      var p = precoDevolucao(S); if (p.zen > S.zen) return { ok: false, motivo: 'sem-zen', preco: p.zen, falta: p.zen - S.zen };
      S.zen -= p.zen; var ids = Array.from(S.dev); S.tem = r; S.dev = new Set(); return { ok: true, pontos: p.pontos, ascPontos: p.ascPontos, zen: p.zen, ids: ids };
    }
    function precoReset(S) { var conf = S.tem.size; if (!conf) return { zen: 0, gratis: false, confirmados: 0 }; if (S.resets > 0) return { zen: 0, gratis: true, confirmados: conf }; return { zen: PRECO.reset, gratis: false, confirmados: conf }; }
    function resetar(S) { if (!S.tem.size && !S.rasc.size) return { ok: false, motivo: 'nada' }; var p = precoReset(S); if (p.zen > S.zen) return { ok: false, motivo: 'sem-zen', preco: p.zen, falta: p.zen - S.zen };
      S.zen -= p.zen; if (p.gratis) S.resets--; var r = { ok: true, zen: p.zen, gratis: p.gratis, pontos: gastosDe(S.tem), ascPontos: ascDe(S.tem) }; S.tem = new Set(); S.rasc = new Set(); S.dev = new Set(); S.hist = []; return r; }
    function trocarClasse(S, c) { if (!D.classes[c]) return { ok: false }; [S.tem, S.rasc, S.dev].forEach(function (set) { Array.from(set).forEach(function (id) { if (by[id].classe) set.delete(id); }); }); S.hist = []; S.classe = c; S.ascPts = Math.min(S.ascPts, ascMax(c)); return { ok: true }; }

    // ---- conferência completa do estado (o servidor roda isto antes de aceitar qualquer coisa)
    function validar(S) {
      var e = [], p = posse(S);
      if (!D.classes[S.classe]) e.push('classe');
      S.rasc.forEach(function (id) { if (S.tem.has(id)) e.push('rascunho-repetido:' + id); });
      S.dev.forEach(function (id) { if (!S.tem.has(id)) e.push('devolucao-fora:' + id); });
      var v = valido(S.classe, p); if (!v.ok) e.push('posse:' + v.erro); var v1 = valido(S.classe, S.tem); if (!v1.ok) e.push('confirmados:' + v1.erro); var v2 = valido(S.classe, restante(S)); if (!v2.ok) e.push('restante:' + v2.erro);
      if (gastosDe(p) > S.total) e.push('pontos-demais'); if (ascDe(p) > S.ascPts) e.push('ascensao-demais'); if (S.ascPts > ascMax(S.classe)) e.push('ascensao-max');
      if (!(S.zen >= 0)) e.push('zen-negativo'); if (S.resets < 0) e.push('resets-negativos'); if (S.rasc.size && S.dev.size) e.push('rascunho-e-devolucao');
      return e;
    }
    function totais(ids) { var t = {}; ids.forEach(function (id) { by[id].stats.forEach(function (s) { if (!s.condicao) t[s.stat] = Math.round(((t[s.stat] || 0) + s.valor) * 100) / 100; }); }); return t; }

    // ---- código da build: "UMU1:CLASSE:pontos da teia:pontos de ascensão" (só o que está confirmado)
    function exportar(S) {
      var teia = [], asc = [], visto = new Set(), q = []; S.tem.forEach(function (id) { if (ehTeia(id) && by[id].aro && !q.length) { q.push(id); visto.add(id); } });
      while (q.length) { var u = q.shift(); teia.push(u); by[u].conexoes.forEach(function (v) { if (S.tem.has(v) && ehTeia(v) && !visto.has(v)) { visto.add(v); q.push(v); } }); }
      var lig = [inicio(S.classe)], va = new Set(lig); while (lig.length) { var a = lig.shift(); by[a].conexoes.forEach(function (v) { if (S.tem.has(v) && ehAsc(v) && !va.has(v)) { va.add(v); asc.push(v); lig.push(v); } }); }
      return 'UMU1:' + S.classe + ':' + teia.join('.') + ':' + asc.join('.');
    }
    // importar: por padrão REJEITA qualquer código que não seja 100% válido; com {sanear:true} aproveita só a parte válida
    function importar(str, o) {
      o = o || {}; if (typeof str !== 'string' || str.length > 20000) return { ok: false, erro: 'formato' };
      var m = /^UMU1:([A-Z]{2,3}):([A-Za-z0-9_.]*):([A-Za-z0-9_.]*)$/.exec(str.trim()); if (!m) return { ok: false, erro: 'formato' };
      var classe = m[1]; if (!D.classes[classe]) return { ok: false, erro: 'classe' };
      var lista = (m[2] ? m[2].split('.') : []).concat(m[3] ? m[3].split('.') : []), total = o.total == null ? D.pontos.total : o.total, ascPts = o.ascPts == null ? ascMax(classe) : Math.min(o.ascPts, ascMax(classe));
      if (!o.sanear) {
        var set = new Set(); for (var i = 0; i < lista.length; i++) { var id = lista[i]; if (!existe(id)) return { ok: false, erro: 'ponto-desconhecido', id: id }; if (set.has(id)) return { ok: false, erro: 'repetido', id: id }; set.add(id); }
        var v = valido(classe, set); if (!v.ok) return { ok: false, erro: v.erro, id: v.id };
        if (gastosDe(set) > total) return { ok: false, erro: 'pontos-demais' }; if (ascDe(set) > ascPts) return { ok: false, erro: 'ascensao-demais' };
        return { ok: true, classe: classe, ids: Array.from(set), removidos: [] };
      }
      var S = novo(classe, { total: total, ascPts: ascPts }), resto = lista.filter(function (id, k) { return existe(id) && doJogador(classe, id) && lista.indexOf(id) === k; }), andou = true;
      while (andou) { andou = false; for (var j = 0; j < resto.length; j++) { var x = resto[j], p = posse(S), liga = ehAsc(x) ? by[x].conexoes.some(function (v) { return v === inicio(classe) || (p.has(v) && ehAsc(v)); }) : (gastos(S) === 0 ? !!by[x].aro : by[x].conexoes.some(function (v) { return p.has(v) && ehTeia(v); }));
          if (!liga) continue; var r = olhar(S, x); if (r.ok && r.ids.length === 1) { S.rasc.add(x); resto.splice(j, 1); j--; andou = true; } } }
      return { ok: true, classe: classe, ids: Array.from(S.rasc), removidos: lista.filter(function (id) { return !S.rasc.has(id); }) };
    }
    function carregar(S, ids) { // põe uma lista já validada como RASCUNHO (ainda precisa de confirmar)
      var set = new Set(ids), v = valido(S.classe, set); if (!v.ok) return { ok: false, motivo: 'invalido', erro: v.erro }; if (gastosDe(set) > S.total) return { ok: false, motivo: 'sem-pontos' }; if (ascDe(set) > S.ascPts) return { ok: false, motivo: 'sem-ascensao' };
      S.tem = new Set(); S.dev = new Set(); S.rasc = set; S.hist = [{ add: Array.from(set) }]; return { ok: true };
    }

    return { by: by, ARO: ARO, GUARDA: GUARDA, PRECO: PRECO, custo: custo, soma: soma, ehAsc: ehAsc, ehTeia: ehTeia, doJogador: doJogador, ascMax: ascMax, inicio: inicio, novo: novo, posse: posse, restante: restante, gastos: gastos, ascGastos: ascGastos, gastosDe: gastosDe, ascDe: ascDe, ptsSetor: ptsSetor, guardaFalta: guardaFalta,
      valido: valido, dependentes: dependentes, caminho: caminho, olhar: olhar, marcar: marcar, desmarcar: desmarcar, desfazer: desfazer, limparRascunho: limparRascunho, confirmar: confirmar,
      precoDe: precoDe, precoDevolucao: precoDevolucao, marcarDevolucao: marcarDevolucao, desmarcarDevolucao: desmarcarDevolucao, limparDevolucao: limparDevolucao, confirmarDevolucao: confirmarDevolucao, precoReset: precoReset, resetar: resetar, trocarClasse: trocarClasse,
      validar: validar, totais: totais, exportar: exportar, importar: importar, carregar: carregar };
  }
  return { criar: criar };
});
