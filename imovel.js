'use strict';
/* Página do imóvel (casa com tour). Usa MARCA, CAT, BRL, zapLink, card, esc, $, $$ de site.js. */
var PIXEL_ID = '';   /* ID do Pixel da Meta, só números. Vazio = não carrega o Pixel. */
var FOTOS = window.FOTOS_CASA || [], COMODOS = window.COMODOS_CASA || [];
var NOME_IMOVEL = 'casa com área gourmet, garagem coberta e pátio em Rio Grande';

/* ---------- Pixel e eventos ---------- */
(function (f) { if (f.fbq) return; var n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = []; })(window);
if (PIXEL_ID) { var sp = document.createElement('script'); sp.async = true; sp.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(sp); window.fbq('init', String(PIXEL_ID)); }
window.dataLayer = window.dataLayer || [];
function uid() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 9); }
var PADRAO = { PageView: 1, ViewContent: 1, Contact: 1, Lead: 1 };
function evento(nome, dados) { dados = dados || {}; var id = uid(); window.fbq(PADRAO[nome] ? 'track' : 'trackCustom', nome, dados, { eventID: id }); window.dataLayer.push(Object.assign({ event: nome, eventID: id }, dados)); return id; }

/* ---------- WhatsApp com mensagem pela origem ---------- */
var Q = new URLSearchParams(location.search);
var ORIGEM = (Q.get('origem') || '').toLowerCase() === 'placa' ? 'placa' : (Q.get('utm_source') || Q.get('fbclid')) ? 'anuncio' : 'site';
var VI = { placa: 'Vi a placa', anuncio: 'Vi o anúncio', site: 'Vi o imóvel no site' }[ORIGEM];
var MSG = 'Olá! ' + VI + ' da ' + NOME_IMOVEL + ' (Brisa Mar Imóveis) e quero agendar uma visita.';
$$('[data-zap]').forEach(function (a) { a.href = zapLink(MSG); a.addEventListener('click', function () { evento('Contact', { posicao: a.dataset.zap || 'topo', origem: ORIGEM, content_name: NOME_IMOVEL }); }); });
/* ícones nos botões (o site.js troca os marcadores só dentro de <main>; aqui já foram trocados) */
evento('PageView', { origem: ORIGEM }); evento('ViewContent', { content_name: NOME_IMOVEL, content_category: 'Casa', origem: ORIGEM });

/* ---------- galeria em mosaico e lightbox ---------- */
var porId = {}; FOTOS.forEach(function (f, i) { porId[f.id] = i; });
var DESTAQUE = ['garagem-1', 'gourmet-2', 'sala-3', 'patio-1', 'quarto-1'].map(function (id) { return porId[id]; });
$('#galeria').innerHTML = '<div class="mosaico">' + DESTAQUE.map(function (i, k) {
  var f = FOTOS[i];
  return '<button type="button" class="m m' + k + '" data-i="' + i + '" aria-label="Abrir foto: ' + esc(f.comodo) + '"><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" width="1080" height="1440"' + (k === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + '>' +
    (k === 4 ? '<span class="mais-fotos">Ver todas as fotos (' + FOTOS.length + ')</span>' : '') + '</button>';
}).join('') + '</div>';
var lb = $('#lb'), li = 0;
function abreLb(i) {
  li = (i + FOTOS.length) % FOTOS.length; var f = FOTOS[li];
  $('#lb-img').src = f.src; $('#lb-img').alt = f.alt; $('#lb-cont').textContent = (li + 1) + ' de ' + FOTOS.length + ' · ' + f.comodo; $('#lb-leg').textContent = f.alt;
  [li + 1, li - 1].forEach(function (k) { var o = FOTOS[(k + FOTOS.length) % FOTOS.length]; var im = new Image(); im.src = o.src; });
  if (!lb.open) { if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); evento('GaleriaAberta', { foto: f.id }); }
}
$$('#galeria .m').forEach(function (b) { b.onclick = function () { abreLb(+b.dataset.i); }; });
$('#ver-fotos').onclick = function () { abreLb(0); }; $('#ver-fotos2').onclick = function () { abreLb(0); };

/* ---------- abertura: as fotos trocam conforme a rolagem ---------- */
var CINE = [['garagem-1', 'Chegar em casa.'], ['sala-3', 'A sala de entrada.'], ['hall-2', 'Um hall que liga tudo.'], ['gourmet-2', 'Churrasco em casa.'], ['patio-1', 'E ainda tem pátio.']];
(function () {
  var cena = $('#cine'), palco = $('.cine-palco'), leg = $('#cine-leg'), at = -1, reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#cine-fotos').innerHTML = CINE.map(function (c, k) { var f = FOTOS[porId[c[0]]]; return '<img src="' + esc(f.src) + '" alt="" width="1080" height="1440" decoding="async"' + (k === 0 ? ' fetchpriority="high"' : '') + '>'; }).join('');
  var ims = $$('#cine-fotos img');
  function mostra(i) {
    if (i === at) return; var primeira = at < 0; at = i;
    ims.forEach(function (im, k) { im.classList.toggle('on', k === i); });
    $('#cine-n').textContent = '0' + (i + 1); $('#cine-b').style.width = ((i + 1) / CINE.length * 100) + '%';
    if (primeira) { leg.textContent = CINE[i][1]; return; }
    leg.classList.add('troca'); setTimeout(function () { leg.textContent = CINE[i][1]; leg.classList.remove('troca'); }, 220);
  }
  function rola() {
    if (reduz) { mostra(0); return; }
    /* o palco gruda a 72 px do topo (altura do cabeçalho) e solta quando a cena acaba */
    var r = cena.getBoundingClientRect(), total = r.height - palco.offsetHeight;
    var p = total > 0 ? Math.min(.9999, Math.max(0, (72 - r.top) / total)) : 0;
    mostra(Math.floor(p * CINE.length));
  }
  addEventListener('scroll', rola, { passive: true }); addEventListener('resize', rola); rola();
  window.__cineEstado = function () { return at; };
})();

/* ---------- diferenciais ---------- */
var DIF = [
  ['Área gourmet', 'Churrasqueira de tijolos e fogão a lenha no mesmo ambiente. Dá para cozinhar e receber sem sair de casa.', 'gourmet-2', 'gourmet'],
  ['Garagem coberta', 'Garagem com portão automático, ligada ao pátio dos fundos.', 'garagem-3', 'garagem'],
  ['Pátio nos fundos', 'Com depósito e banheiro externo, para guardar o que precisa e aproveitar o espaço.', 'patio-1', 'patio'],
  ['Espaço para morar', 'Dois quartos, um cômodo extra que pode virar escritório, quarto de hóspedes ou ateliê, e lavanderia separada.', 'quarto-1', 'quarto']
];
$('#dif-lista').innerHTML = DIF.map(function (d, k) {
  var i = porId[d[2]], f = FOTOS[i];
  return '<article class="dif"><div class="dif-txt"><div><span class="dif-n">0' + (k + 1) + ' · Diferencial</span><h3>' + esc(d[0]) + '</h3><p>' + esc(d[1]) + '</p></div>' +
    '<button type="button" class="dif-link" data-i="' + i + '">Ver fotos</button></div>' +
    '<button type="button" class="dif-foto" data-i="' + i + '" aria-label="Abrir foto: ' + esc(f.comodo) + '"><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" width="1080" height="1440" loading="lazy"></button></article>';
}).join('');
$$('#dif-lista [data-i]').forEach(function (b) { b.onclick = function () { abreLb(+b.dataset.i); }; });
(function () { var f = FOTOS[porId['sala-1']]; var im = $('#foto-comod'); im.src = f.src; im.alt = f.alt; })();
$('#lb-x').onclick = function () { lb.close(); };
$('#lb-ant').onclick = function () { abreLb(li - 1); }; $('#lb-prox').onclick = function () { abreLb(li + 1); };
lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') abreLb(li - 1); else if (e.key === 'ArrowRight') abreLb(li + 1); });
lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
var sx = null; $('#lb-palco').addEventListener('pointerdown', function (e) { sx = e.clientX; });
$('#lb-palco').addEventListener('pointerup', function (e) { if (sx === null) return; var d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) abreLb(li + (d < 0 ? 1 : -1)); });

/* ---------- planta clicável ---------- */
function quebra(nome, w, h) { var ps = nome.split(' '); return nome.length * 2.3 > w - 2 && ps.length > 1 && h > 12 ? ps : [nome]; }
var svg = '<svg viewBox="-1 -6 102 135" role="group" aria-label="Planta esquemática da casa, sem medidas"><text class="ponta" x="50" y="-3">Fundos</text><text class="ponta" x="50" y="125.5">Rua</text>';
COMODOS.forEach(function (c) {
  var p = c.planta, l = quebra(c.nome, p[2], p[3]), mx = Math.max.apply(null, l.map(function (t) { return t.length; })), fs = Math.min(4.3, (p[2] - 1) / (mx * .57));
  svg += '<g class="area' + (/patio|garagem/.test(c.id) ? ' fora' : '') + '" data-foto="' + c.foto + '" role="button" tabindex="0" aria-label="' + esc(c.nome) + ', ' + c.qtd + ' foto' + (c.qtd > 1 ? 's' : '') + '"><rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '"/>' +
    l.map(function (t, i) { return '<text font-size="' + fs.toFixed(2) + '" x="' + (p[0] + p[2] / 2) + '" y="' + (p[1] + p[3] / 2 + (i - (l.length - 1) / 2) * fs * 1.2).toFixed(2) + '">' + esc(t) + '</text>'; }).join('') + '</g>';
});
$('#planta-svg').innerHTML = svg + '</svg>';
$$('#planta-svg .area').forEach(function (g) { g.onclick = function () { abreLb(+g.dataset.foto); }; g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abreLb(+g.dataset.foto); } }; });

/* ---------- tour em vídeo (5 trechos em sequência, sem controle de navegação) ---------- */
var CLIPES = [
  { src: 'clipes/01-rua-sala.mp4', texto: 'Da rua para dentro da sala' },
  { src: 'clipes/02-sala-hall.mp4', texto: 'Da sala ao hall' },
  { src: 'clipes/03-hall-gourmet.mp4', texto: 'Do hall até a área gourmet' },
  { src: 'clipes/04-gourmet-churrasqueira.mp4', texto: 'Área gourmet: churrasqueira e fogão a lenha' },
  { src: 'clipes/05-garagem-patio.mp4', texto: 'Pela garagem coberta até o pátio' }
];
$('#trechos').innerHTML = CLIPES.map(function (c) { return '<li>' + esc(c.texto) + '</li>'; }).join('');
(function () {
  var V = [$('#vv0'), $('#vv1')], at = 0, idx = 0, rodando = false, troca = false, FUSAO = 0.6, rapido = /[?&]rapido=1/.test(location.search);
  CLIPES.forEach(function () { var i = document.createElement('i'); i.appendChild(document.createElement('b')); $('#vstories').appendChild(i); });
  var bs = $('#vstories').querySelectorAll('b'); bs = Array.prototype.slice.call(bs);
  function pinta(i, k) { bs.forEach(function (b, j) { b.style.width = (j < i ? 100 : j === i ? Math.round(k * 100) : 0) + '%'; }); }
  function carrega(v, i) { v.src = CLIPES[i].src; v.load(); if (rapido) v.playbackRate = 4; }
  function toca(i) {
    idx = i; var v = V[at]; carrega(v, i);
    v.onloadeddata = function () { v.currentTime = 0; v.classList.add('on'); V[1 - at].classList.remove('on'); var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    $('#vlegenda').textContent = CLIPES[i].texto; troca = false; rodando = true;
    if (i + 1 < CLIPES.length) carrega(V[1 - at], i + 1);
  }
  function proximo() {
    if (troca) return; troca = true;
    if (idx + 1 >= CLIPES.length) { rodando = false; V.forEach(function (v) { v.pause(); }); pinta(CLIPES.length, 0); $('#vfim').hidden = false; evento('TourVideoCompleto', {}); return; }
    var de = V[at], para = V[1 - at]; idx++; at = 1 - at; $('#vlegenda').textContent = CLIPES[idx].texto;
    para.currentTime = 0; para.classList.add('on'); var p = para.play(); if (p && p.catch) p.catch(function () {}); de.classList.remove('on');
    setTimeout(function () { de.pause(); if (idx + 1 < CLIPES.length) carrega(de, idx + 1); troca = false; }, FUSAO * 1000 + 100);
  }
  (function laco() { var v = V[at]; if (rodando && v.duration) { pinta(idx, v.currentTime / v.duration); if (!troca && v.duration - v.currentTime <= FUSAO / (rapido ? 4 : 1) + 0.05) proximo(); } requestAnimationFrame(laco); })();
  $('#vcomeca').onclick = function () { $('#vcapa').hidden = true; evento('TourVideoInicio', {}); toca(0); };
  $('#vdenovo').onclick = function () { $('#vfim').hidden = true; V.forEach(function (v) { v.classList.remove('on'); }); at = 0; toca(0); };
  $('#vpausa').onclick = function () { var v = V[at]; if (v.paused) { v.play(); this.textContent = 'Pausar'; } else { v.pause(); this.textContent = 'Continuar'; } };
  $('#vsom').onclick = function () { var m = !V[0].muted; V.forEach(function (v) { v.muted = m; }); this.textContent = m ? 'Som desligado' : 'Som ligado'; };
  window.__tourEstado = function () { return { idx: idx, rodando: rodando, fim: !$('#vfim').hidden }; };
})();

/* ---------- formulário ---------- */
var tel = $('#i-fone');
function dig(v) { var d = v.replace(/\D/g, ''); if (d.length > 11 && d.slice(0, 2) === '55') d = d.slice(2); return d.slice(0, 11); }
tel.addEventListener('input', function () { var d = dig(tel.value); tel.value = !d ? '' : d.length < 3 ? '(' + d : '(' + d.slice(0, 2) + ') ' + (d.length < 4 ? d.slice(2) : d.slice(2, 3) + ' ' + d.slice(3, 7) + (d.length > 7 ? '-' + d.slice(7) : '')); });
$('#form-i').onsubmit = function (e) {
  e.preventDefault();
  var nome = $('#i-nome').value.trim(), d = dig(tel.value), ok = true;
  $('#ei-nome').textContent = nome.length < 2 ? 'Escreva seu nome.' : ''; if (nome.length < 2) ok = false;
  var bom = /^[1-9][1-9]9\d{8}$/.test(d); $('#ei-fone').textContent = bom ? '' : 'Informe o WhatsApp com DDD e o 9.'; if (!bom) ok = false;
  if (!ok) { (nome.length < 2 ? $('#i-nome') : tel).focus(); return; }
  var inte = $('#i-int').value; evento('Lead', { interesse: inte, origem: ORIGEM, content_name: NOME_IMOVEL });
  $('#ok-t').textContent = 'Recebemos seus dados, ' + nome.split(' ')[0];
  $('#ok-zap').href = zapLink('Olá! Sou ' + nome + '. ' + VI + ' da ' + NOME_IMOVEL + ' (Brisa Mar Imóveis) e preenchi o formulário. Interesse: ' + inte + '.');
  $('#form-i').hidden = true; $('#ok-i').hidden = false; $('#ok-i').focus({ preventScroll: true });
};

/* ---------- favoritar e compartilhar ---------- */
var CH = 'brisamar-fav-casa-gourmet';
function pintaFav(on) { $('#fav').setAttribute('aria-pressed', on); $('#fav').textContent = on ? '♥' : '♡'; }
try { pintaFav(localStorage.getItem(CH) === '1'); } catch (e) {}
$('#fav').onclick = function () { var on = $('#fav').getAttribute('aria-pressed') !== 'true'; pintaFav(on); try { localStorage.setItem(CH, on ? '1' : '0'); } catch (e) {} };
$('#comp').onclick = function () { var u = location.href.split('#')[0]; if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { $('#comp').textContent = 'Link copiado'; setTimeout(function () { $('#comp').textContent = 'Compartilhar'; }, 2200); }); };

/* ---------- casas parecidas e barra fixa ---------- */
$('#parecidos').innerHTML = ['10', '13', '64', '34'].map(function (id) { var x = CAT.filter(function (c) { return String(c.id) === id; })[0]; return x ? card(x, 'comprar') : ''; }).join('');
(function () {
  var barra = $('#barra-m'), cont = $('#contato'), alvo = $('#tour'); var noAlto = true, naCard = false;
  function atualiza() { barra.classList.toggle('on', !naCard && scrollY > 500); }
  new IntersectionObserver(function (es) { naCard = es[0].isIntersecting; atualiza(); }, { threshold: .05 }).observe(cont);
  addEventListener('scroll', atualiza, { passive: true }); atualiza();
})();
