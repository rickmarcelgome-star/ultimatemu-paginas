'use strict';
// HUD nova (barra de baixo + barra de cima), 4 modelos. Uso: desenhaHud9(elemento, 1..4). O elemento e o palco de 1600x900.
// hud9Valor({ hp:.8, sd:.5 }) muda os niveis (0 a 1). hud9Luta() simula uma luta.
{
const HV9 = { hp:[4783, 5633], mp:[1794, 2100], sd:[3900, 5210], ag:[1120, 1406], xp:[98.2, 100], st:[74, 100] }, NOME = { hp:'HP', mp:'Mana', sd:'SD', ag:'AG', xp:'Experiência', st:'Stamina' };
const EST = { hp:0, mp:0, sd:0, ag:0, xp:0, st:0 }, BATE = { hp:0, mp:0 }, nf9 = v => Math.round(v).toLocaleString('pt-BR'), px = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
const POC9 = { Q:['i14-3', 184, 'HP'], W:['i14-6', 121, 'Mana'], E:['', 0, ''] };
let helper = false, aviso = 2;
// ---- pecas
const cas = (cx, cy, s, dentro, a = '', c = '') => `<button class="h9-casa ${c}" ${a} style="${px(cx - s / 2, cy - s / 2, s, s)}">${dentro}<i class="h9-rec"></i></button>`;
const poc = (k, cx, cy, s) => { const [i, n, t] = POC9[k]; return cas(cx, cy, s, (i ? `<img src="img/${i}.webp" alt=""><small>${n}</small>` : '') + `<em>${k}</em>`, `data-t="${k}" title="${i ? 'Poção de ' + t : 'Espaço vazio'}" aria-label="${i ? 'Poção de ' + t : 'Espaço vazio'} (${k})"`, i ? '' : 'vazia'); };
const pod = (cx, cy, s) => cas(cx, cy, s, '<img class="ch" src="img/h/flash.webp" alt=""><em>F</em>', 'data-t="F" title="Flash" aria-label="Flash (F)"');
const mag = (cx, cy, s) => `<button class="h9-casa h9-mag" data-t="S" title="Skill em uso" aria-label="Skill em uso" style="${px(cx - s / 2, cy - s / 2, s, s)}"><img class="ch" src="img/h/sk0.webp" alt=""><i class="h9-rec"></i></button>`;
const MEN = { bau:['Inventário (V)', 'i1'], lupa:['Personagem (C)', 'p1'], inventory:['Baú e bolsa extra', 'jd'], xshop:['X Shop (X)', 'xs'], coroa:['Comandos (K)', 'km'], sword:['Guild (G)', 'gd'], amigos:['Party (P)', 'pt'] };
const men = (k, cx, cy, s) => cas(cx, cy, s, `<img class="ic" src="img/h9/ic-${k}.webp" alt="">`, `data-ir="${MEN[k][1]}" title="${MEN[k][0]}" aria-label="${MEN[k][0]}"`);
const orb = (k, cx, cy, furo) => { const R = furo + 14; return `<canvas class="h9-orb" data-orb="${k}" data-furo="${furo}" width="${Math.round(R * 4.4)}" height="${Math.round(R * 4.4)}" style="${px(cx - R, cy - R, 2 * R, 2 * R)}"></canvas>`; };
const num = (k, cx, y) => `<b class="h9-num" data-n="${k}" style="left:${cx - 50}px;top:${y}px;width:100px"></b>`;
const dica = (t, x, y, w, h, r = '') => `<i class="h9-dic" data-d="${t}" style="${px(x, y, w, h)};${r}"></i>`;
const trilho = (k, x, y, w) => `<div class="h9-tri" title="${NOME[k]}" style="${px(x - 1, y - 1, w + 2, 7)}"><u class="l-${k}" data-b="${k}"></u></div>`;
const bola = (k, t, at, cx, cy, s = 28, x = '') => `<button class="h9-bola ${k === 'play' ? 'h9-play' : ''}" ${at} title="${t}" aria-label="${t}" style="${px(cx - s / 2, cy - s / 2, s, s)}"><img src="img/h9/ic-${k}.webp" alt="">${x}</button>`;
const tx = (c, x, y, w, h = '') => `<span class="h9-tx ${c}" style="${px(x, y, w, 20)}">${h}</span>`, aba = (l, cx, y) => `<button class="h9-aba" data-aba="${l}" title="Recolher" aria-label="Recolher a barra de cima" style="${px(cx - 24, y, 48, 18)}"></button>`;
const REL = (x, y, w) => tx('h9-rel', x, y, w), MAPA = (x, y, w) => tx('', x, y, w, 'Lorencia <i>122, 112</i>'), EXP = (x, y, w) => tx('v', x, y, w, '<i>EXP</i> <span data-n="xp"></span>'), FPS = (x, y, w) => tx('v', x, y, w, '<i>FPS</i> 118'), PING = (x, y, w) => tx('v', x, y, w, '<i>Ping</i> 34');
const AJ = (x, y, s) => bola('configuracoes', 'Ajustes do Helper', 'data-ir="he"', x, y, s), PL = (x, y, s) => bola('play', 'Ligar o Helper', 'data-play', x, y, s), HI = (x, y, s) => bola('historico', 'Registro de caça (L)', 'data-ir="cc"', x, y, s), SI = (x, y, s) => bola('sino', 'Notificações (N)', 'data-ir="nt"', x, y, s, '<em data-av></em>'), MI = (x, y, s) => bola('minimapa', 'Minimapa (Tab)', 'data-t="Tab"', x, y, s);
const base = (n, x, y, w, h) => `<img class="h9-base" src="img/h9/base${n}.webp" alt="" style="${px(x, y, w, h)}">`;
const lado = (n, l, dentro, ab) => `<section class="h9-topo ${l}" data-lado="${l}"><div class="h9-des"><i class="h9-tb" style="background-image:url(img/h9/topo${n}.webp)"></i>${dentro}</div>${ab}</section>`;
const doOrb = (k, cx, cy, f) => dica(k, cx - f, cy - f, 2 * f, 2 * f, 'border-radius:50%');
const linha = (L, x0, d, cy, s) => L.map((k, i) => k in MEN ? men(k, x0 + i * d, cy, s) : k === 'F' ? pod(x0 + i * d, cy, s) : poc(k, x0 + i * d, cy, s)).join('');
const MOD9 = {
 1: () => orb('hp', 530, 826, 54) + orb('mp', 1070, 826, 54) + trilho('xp', 618, 828, 168) + trilho('st', 814, 828, 168) + base(1, 200, 690, 1200, 210) + '<i class="h9-olho" style="left:294px;top:802px"></i><i class="h9-olho" style="left:1306px;top:802px"></i>'
  + linha(['Q', 'W', 'E', 'F'], 634, 38.5, 866, 36) + mag(800, 865, 48) + linha(['bau', 'lupa', 'inventory', 'xshop'], 850.5, 38.5, 866, 36) + men('coroa', 415, 848, 32) + tx('pq', 392, 870.5, 46, '122 112') + men('amigos', 1185, 845, 32) + men('sword', 1185, 880, 32)
  + num('hp', 530, 850) + num('mp', 1070, 850) + doOrb('hp', 530, 826, 54) + doOrb('mp', 1070, 826, 54)
  + lado(1, 'e', REL(56, 17, 90) + MAPA(168, 17, 170) + AJ(470, 27) + PL(502, 27) + HI(534, 27), aba('e', 299, 49)) + lado(1, 'd', EXP(1058, 17, 100) + FPS(1172, 17, 80) + PING(1266, 17, 80) + SI(1502, 27) + MI(1534, 27), aba('d', 1301, 49)),
 2: () => orb('duo', 800, 806, 66) + trilho('xp', 506, 854, 152) + trilho('st', 942, 854, 152) + base(2, 420, 680, 760, 220)
  + men('coroa', 485, 882, 28) + linha(['Q', 'W', 'E', 'F'], 520, 37, 881, 34) + mag(684, 873, 46) + cas(916, 873, 46, '<img class="ic" src="img/h9/ic-bau.webp" alt="">', 'data-ir="i1" title="Inventário (V)" aria-label="Inventário (V)"') + linha(['lupa', 'inventory', 'xshop', 'amigos'], 969, 37, 881, 34) + men('sword', 1115, 882, 28)
  + num('hp', 768, 832) + num('mp', 832, 832) + dica('hp', 734, 740, 66, 132, 'border-radius:66px 0 0 66px') + dica('mp', 800, 740, 66, 132, 'border-radius:0 66px 66px 0')
  + lado(2, 'u', MAPA(504, 14, 128) + AJ(618 + 24, 24, 23) + PL(669, 24, 23) + REL(740, 16, 120) + `<div class="h9-min">${EXP(728, 36, 74)}${FPS(806, 36, 68)}</div>` + PING(926, 14, 90) + HI(1032, 24, 23) + SI(1060, 24, 23) + MI(1088, 24, 23), aba('u', 604, 41)),
 3: () => orb('hp', 696, 828, 50) + orb('mp', 904, 828, 50) + trilho('xp', 456, 838, 164) + trilho('st', 980, 838, 164) + base(3, 420, 680, 760, 220)
  + linha(['amigos', 'Q', 'W', 'E', 'F'], 463, 38, 873, 36) + mag(800, 803, 46) + men('coroa', 800, 848, 28) + linha(['bau', 'lupa', 'inventory', 'xshop', 'sword'], 985, 38, 873, 36) + tx('pq', 770, 874, 60, '122 112')
  + num('hp', 696, 848) + num('mp', 904, 848) + doOrb('hp', 696, 828, 50) + doOrb('mp', 904, 828, 50)
  + lado(3, 'e', REL(42, 12, 84) + MAPA(140, 12, 140) + AJ(340, 21.5, 26) + PL(371, 21.5, 26) + HI(402, 21.5, 26), aba('e', 225, 39)) + lado(3, 'd', MI(1198, 21.5, 26) + SI(1229, 21.5, 26) + EXP(1300, 12, 90) + FPS(1400, 12, 74) + PING(1482, 12, 76), aba('d', 1375, 39)),
 4: () => orb('hp', 86, 824, 58) + orb('mp', 1514, 824, 58) + trilho('xp', 612, 837, 166) + trilho('st', 822, 837, 166) + base(4, 0, 690, 1600, 210)
  + linha(['Q', 'W', 'E', 'F'], 628, 38.5, 873, 36) + mag(800, 871, 46) + linha(['bau', 'lupa', 'inventory', 'xshop'], 856.5, 38.5, 873, 36) + men('coroa', 276, 879, 30) + tx('pq gr', 300, 869, 118, 'Lorencia <i>122, 112</i>') + men('amigos', 1243, 879, 30) + men('sword', 1281, 879, 30)
  + num('hp', 86, 850) + num('mp', 1514, 850) + doOrb('hp', 86, 824, 58) + doOrb('mp', 1514, 824, 58)
  + lado(4, 'u', MAPA(24, 3, 130) + AJ(668, 19) + PL(702, 19) + HI(736, 19) + SI(881, 19) + MI(915, 19) + REL(752, 9, 96) + EXP(1290, 3, 100) + FPS(1404, 3, 76) + PING(1492, 3, 80), aba('u', 430, 26)),
};
// ---- liquido (WebGL): um desenhista so para todos os orbes
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform float t,hp,mp,sd,ag,furo,R,modo,bh,bm;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 cor(float x,float az){vec3 a=mix(vec3(.07,.0,.004),vec3(.0,.025,.09),az),b=mix(vec3(.58,.012,.015),vec3(.01,.20,.56),az),c=mix(vec3(1.,.30,.13),vec3(.32,.84,1.),az);return x<.5?mix(a,b,x*2.):mix(b,c,(x-.5)*2.);}
vec4 bola(vec2 p){float r=length(p);if(r>1.03)return vec4(0.);float z=sqrt(max(0.,1.-r*r));vec2 q=p*(r>.001?asin(min(r,1.))/r:1.);
 float dv=p.x+.035*sin(p.y*5.+t*.9)+.02*sin(p.y*11.-t*1.3),az=modo<.5?0.:modo<1.5?1.:smoothstep(-.012,.012,dv);float nv=mix(hp,mp,az),b=mix(bh,bm,az);
 float L=mix(-1.04,1.04,nv),on=(.022+.05*b)*sin(q.x*4.5+t*1.7)+.012*sin(q.x*9.-t*2.3);
 vec2 w=vec2(fb(q*1.5+vec2(t*.07,-t*.10)+az*7.),fb(q*1.5+vec2(5.2-t*.06,1.3-t*.05)+az*7.));float f=fb(q*1.9+w*2.6+vec2(0.,-t*.13));float ve=pow(1.-abs(2.*fb(q*2.3+w*1.9+vec2(t*.05,-t*.16)+9.)-1.),9.);
 vec3 c=cor(clamp(f*1.15-.18+.28*(1.-r),0.,1.),az)+cor(.95,az)*ve*.55;
 c+=cor(.8,az)*.45*exp(-pow((p.y+.62)/.33,2.))*(1.-r*r*.7);
 for(int i=0;i<7;i++){float k=float(i),s=h(vec2(k,3.7)),y=fract(t*(.05+.06*s)+s*7.),x=(h(vec2(k,9.1))-.5)*1.3+.04*sin(t*1.5+k*2.);float yy=mix(-1.,L,y),d=length(p-vec2(x,yy)),ra=.018+.028*s;c+=cor(1.,az)*(smoothstep(ra,ra*.7,d)*.10+smoothstep(ra*.32,0.,abs(d-ra*.82))*.55*step(length(p-vec2(x-ra*.4,yy+ra*.4)),ra*1.1))*smoothstep(1.,.85,y)*step(r,.93);}
 c*=.34+.92*pow(z,.75);
 float sup=L+on;float mw=sqrt(max(0.,1.-L*L)),el=length(vec2(p.x/max(mw,.01),(p.y-L)/.13));
 vec3 vz=vec3(.012,.016,.024)+vec3(.05,.07,.10)*pow(1.-z,2.5)+vec3(.02,.03,.045)*fb(q*2.+4.);
 vec3 tp=cor(.62+.25*f,az)*.75+cor(1.,az)*.5*smoothstep(.16,0.,abs(el-.93));
 float dentro=smoothstep(.012,-.012,p.y-sup);vec3 o=mix(vz,c,dentro);if(nv<.985&&nv>.01)o=mix(o,tp,(1.-dentro)*smoothstep(1.02,.94,el));
 o+=cor(1.,az)*smoothstep(.035,0.,abs(p.y-sup))*.35*step(nv,.985)*step(.01,nv);
 if(modo>1.5){float g=exp(-abs(dv)*26.);o+=vec3(.62,.80,1.)*g*.42+vec3(.8,.9,1.)*exp(-abs(dv)*110.)*.55;}
 o*=1.+b*.9;
 vec2 a=p-vec2(-.30,.56);a=mat2(.86,.5,-.5,.86)*a;float jan=smoothstep(1.,.35,length(a/vec2(.42,.17)));o+=vec3(.86,.93,1.)*jan*.42;
 o+=vec3(1.)*smoothstep(.07,.0,length(p-vec2(-.52,.36)))*.55;o+=vec3(.45,.65,1.)*smoothstep(.12,0.,abs(r-.90))*smoothstep(.2,1.,dot(normalize(p+1e-4),vec2(.62,-.78)))*.42;
 o+=vec3(.55,.70,.95)*smoothstep(.09,0.,abs(r-.93))*smoothstep(.3,1.,dot(normalize(p+1e-4),vec2(-.5,.86)))*.35;
 o*=1.-.75*smoothstep(.90,1.02,r);return vec4(o,1.);}
void main(){vec2 u=v*R;float r=length(u);vec4 o=bola(u/furo);
 if(r>furo+1.5){float k=(r-(furo+6.6))/6.4;o=vec4(.010,.013,.018,1.);if(k>0.&&k<1.){float an=abs(atan(u.x,-u.y))/3.14159,la=modo<.5?0.:modo<1.5?1.:step(0.,u.x),va=mix(sd,ag,la);float s=atan(u.y,u.x);float q=fb(vec2(s*5.,k*.8)+vec2(-t*.35*sign(u.x),t*.1));
  vec3 a=mix(vec3(.30,.09,.0),vec3(.10,.03,.24),la),b=mix(vec3(.98,.50,.05),vec3(.50,.18,.92),la),c=mix(vec3(1.,.93,.65),vec3(.90,.76,1.),la);float cil=sqrt(max(0.,1.-pow(k*2.-1.,2.)));vec3 w=mix(a,b,clamp(q*1.5*cil,0.,1.));w+=c*(.55*exp(-pow((k-.68)/.11,2.))+pow(q,3.)*.7)*cil;float ch=smoothstep(va+.006,va-.006,an);o.rgb=mix(o.rgb,w,ch);o.rgb+=c*exp(-abs(an-va)*90.)*.8*step(.01,va)*step(va,.99)*cil;}}
 float A=smoothstep(R-.2,R-1.2,r);gl_FragColor=vec4(pow(o.rgb,vec3(.92))*A,A);}`;
let gl, GC, U = {}, laco = 0, tela9 = null, ult = 0;
const abreGL = () => { if (gl !== undefined) return gl; GC = document.createElement('canvas'); GC.width = GC.height = 352; gl = GC.getContext('webgl', { premultipliedAlpha:true, alpha:true, preserveDrawingBuffer:true }) || null; if (!gl) return null;
 const s = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; }, p = gl.createProgram(); gl.attachShader(p, s(gl.VERTEX_SHADER, VS)); gl.attachShader(p, s(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); for (const k of ['t', 'hp', 'mp', 'sd', 'ag', 'furo', 'R', 'modo', 'bh', 'bm']) U[k] = gl.getUniformLocation(p, k); return gl; };
const alvo = k => Math.max(0, Math.min(1, HV9[k][0] / HV9[k][1]));
const quadro = T => { if (!tela9 || !tela9.isConnected) return laco = 0; laco = requestAnimationFrame(quadro); if (T - ult < 30) return; const dt = Math.min(.1, (T - ult) / 1000); ult = T; const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
 for (const k in EST) { const a = alvo(k); EST[k] += (a - EST[k]) * Math.min(1, dt * 6); } BATE.hp *= 1 - Math.min(1, dt * 4); BATE.mp *= 1 - Math.min(1, dt * 4);
 tela9.querySelectorAll('[data-b]').forEach(b => b.style.width = EST[b.dataset.b] * 100 + '%');
 for (const c of tela9.querySelectorAll('[data-orb]')) { const g = c.getContext('2d'), w = c.width, f = +c.dataset.furo; if (!abreGL()) { g.clearRect(0, 0, w, w); g.fillStyle = '#05070b'; g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, 7); g.fill(); continue; }
  if (GC.width !== w) GC.width = GC.height = w; gl.viewport(0, 0, w, w); const u = (k, x) => gl.uniform1f(U[k], x); u('t', parado ? 8 : T / 1000 % 3600); for (const k of ['hp', 'mp', 'sd', 'ag']) u(k, EST[k]); u('furo', f + .8); u('R', f + 14); u('modo', { hp:0, mp:1, duo:2 }[c.dataset.orb]); u('bh', BATE.hp); u('bm', BATE.mp); gl.drawArrays(gl.TRIANGLES, 0, 3); g.clearRect(0, 0, w, w); g.drawImage(GC, 0, 0); } };
const textos = () => { if (!tela9) return; tela9.querySelectorAll('[data-n]').forEach(b => { const k = b.dataset.n; b.textContent = k === 'xp' ? HV9.xp[0].toLocaleString('pt-BR') + '%' : nf9(HV9[k][0]); }); tela9.querySelectorAll('[data-d]').forEach(e => { const k = e.dataset.d, m = k === 'hp' ? 'sd' : 'ag', x = q => `${NOME[q]} ${nf9(HV9[q][0])} de ${nf9(HV9[q][1])}`; e.title = x(k) + '\n' + x(m); }); tela9.querySelectorAll('.h9-rel').forEach(e => e.textContent = new Date().toLocaleTimeString('pt-BR')); tela9.querySelectorAll('[data-av]').forEach(e => { e.textContent = aviso || ''; e.hidden = !aviso; }); tela9.querySelectorAll('.h9-play').forEach(b => { b.classList.toggle('on', helper); b.title = helper ? 'Parar o Helper' : 'Ligar o Helper'; b.setAttribute('aria-label', b.title); b.firstChild.src = `img/h9/ic-${helper ? 'pause' : 'play'}.webp`; }); };
setInterval(textos, 1000);
function hud9Valor(o) { for (const k in o) { const v = Math.max(0, Math.min(1, o[k])); if (k in BATE && v < alvo(k)) BATE[k] = 1; HV9[k][0] = HV9[k][1] * v; } textos(); }
let lt = 0; function hud9Luta() { clearInterval(lt); let n = 0; lt = setInterval(() => { n++; if (n < 9) hud9Valor({ sd:alvo('sd') - .11, hp:alvo('hp') - .07, mp:alvo('mp') - .06, ag:alvo('ag') - .07, st:alvo('st') - .06 }); else if (n === 11) usa('Q'); else if (n > 13) { hud9Valor(Object.fromEntries(['hp', 'mp', 'sd', 'ag', 'st'].map(k => [k, alvo(k) + .09]))); if (n > 22) clearInterval(lt); } }, 380); }
const usa = k => { const b = tela9.querySelector(`[data-t="${k}"]`); if (!b || b.classList.contains('rec')) return; if (k in POC9) { const p = POC9[k]; if (!p[1]) return; p[1]--; b.querySelector('small').textContent = p[1]; hud9Valor(k === 'Q' ? { hp:alvo('hp') + .3 } : { mp:alvo('mp') + .3 }); } if ('QWEF'.includes(k)) { b.classList.add('rec'); setTimeout(() => b.classList.remove('rec'), k === 'F' ? 3000 : 1200); } };
function desenhaHud9(el, modelo = 1) { el.innerHTML = `<div class="h9 h9-m${modelo}">${MOD9[modelo]()}</div>`; tela9 = el.firstChild;
 tela9.onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.aba) { const s = tela9.querySelector(`[data-lado="${d.aba}"]`), f = s.classList.toggle('fechada'); b.title = f ? 'Mostrar' : 'Recolher'; b.setAttribute('aria-label', b.title + ' a barra de cima'); s.querySelector('.h9-des').inert = f; } else if ('play' in d) { helper = !helper; textos(); } else if (d.ir) { if (d.ir === 'nt') { aviso = 0; textos(); } tela9.dispatchEvent(new CustomEvent('hud9', { bubbles:true, detail:d.ir })); if (typeof mostra === 'function') location.hash = d.ir; } else if (d.t) usa(d.t); };
 textos(); if (!laco) { ult = 0; laco = requestAnimationFrame(quadro); } }
Object.assign(window, { desenhaHud9, hud9Valor, hud9Luta, HUDS9:[[1, 'Dragões'], [2, 'Asas'], [3, 'Catedral'], [4, 'Cantos']] });
}
