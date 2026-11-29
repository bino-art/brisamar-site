'use strict';
/* ================= Dados da marca (troque aqui) ================= */
var MARCA = {
  nome: 'Brisa Mar Imóveis', creci: 'CRECI 71592',
  zap: '5553999516106', fone: '(53) 99951-6106',
  cidade: 'Balneário Cassino, Rio Grande/RS',
  insta: 'https://www.instagram.com/brisamar.imob/', face: 'https://www.facebook.com/brisamar.imob',
  siteAtual: 'https://www.brisamarimoveis.com',
  endereco: '', horario: ''            /* ainda não informados: aparecem como "a preencher" */
};
var CAT = window.CATALOGO || [];
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
var BRL = function (n) { return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
function zapLink(msg) { return 'https://wa.me/' + MARCA.zap + '?text=' + encodeURIComponent(msg); }
var IC = {
  zap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.3-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1 2.700c.2.2 1.800 2.800 4.400 3.900 1.600.7 2.300.7 3.100.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.2-.3-.2-.5-.3Z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19 7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  insta: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".8" fill="currentColor"/></svg>',
  face: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/></svg>',
  escudo: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  lupa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/></svg>',
  mao: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l4-4 4 2 3-2 4 3 3-1"/><path d="M5 14l5 5 2-1 3 2 4-3-4-4"/></svg>',
  rota: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8"/></svg>'
};

/* troca os marcadores IC_NOME das páginas pelos ícones, antes de ligar qualquer evento */
(function(){var m=$('main');if(!m)return;m.innerHTML=m.innerHTML.replace(/IC_(MAO|LUPA|ROTA|ESCUDO|OK|ZAP|TEL|PIN|INSTA|FACE)/g,function(_,n){return IC[n.toLowerCase()==='escudo'?'escudo':n.toLowerCase()]||'';});})();

/* ================= cabeçalho e rodapé ================= */
(function montaCasca() {
  var pagina = document.body.dataset.pagina || 'home';
  var link = function (h, t, cur) { return '<a href="' + h + '"' + (cur ? ' aria-current="page"' : '') + '>' + t + '</a>'; };
  var msgGeral = 'Olá! Vi o site da Brisa Mar Imóveis e gostaria de ajuda para encontrar um imóvel.';
  var topo =
    '<div class="faixa"><div class="larg"><span>' + esc(MARCA.creci) + ' · ' + esc(MARCA.cidade) + '</span><span><span class="previa">Prévia do novo site</span></span></div></div>' +
    '<header class="topo"><div class="larg"><a class="logo" href="index.html" aria-label="Brisa Mar Imóveis, página inicial"><img src="img/logo-brisamar.png" alt="Brisa Mar Imóveis" width="80" height="46"></a>' +
    '<button class="burger" id="burger" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu"><i></i></button>' +
    '<nav class="menu" id="menu" aria-label="Principal">' +
    link('imoveis.html?pret=comprar', 'Comprar', pagina === 'lista' && /pret=comprar|^$/.test(location.search.slice(1)) ) +
    link('imoveis.html?pret=alugar', 'Alugar') + link('imoveis.html?pret=lancamento', 'Lançamentos') +
    link('index.html#vender', 'Venda seu imóvel') + link('index.html#por-que', 'Sobre') + link('index.html#contato', 'Contato') +
    '<a class="fone" href="tel:+' + MARCA.zap + '" style="margin-left:8px"><span>Fale conosco</span><b>' + esc(MARCA.fone) + '</b></a>' +
    '<a class="btn zap peq" data-zap href="' + zapLink(msgGeral) + '" target="_blank" rel="noopener">' + IC.zap + 'WhatsApp</a></nav></div></header>';
  var rodape =
    '<footer class="pe"><div class="larg"><div><img src="img/logo-brisamar.png" alt="Brisa Mar Imóveis" width="97" height="56"><p>Compra, venda e aluguel de imóveis no Cassino e em Rio Grande, com atendimento próximo e transparência em cada etapa.</p><p><b style="color:#fff">' + esc(MARCA.creci) + '</b></p></div>' +
    '<div><h4>Imóveis</h4><a href="imoveis.html?pret=comprar">Comprar</a><a href="imoveis.html?pret=alugar">Alugar</a><a href="imoveis.html?pret=lancamento">Lançamentos</a></div>' +
    '<div><h4>Brisa Mar</h4><a href="index.html#por-que">Sobre</a><a href="index.html#vender">Venda seu imóvel</a><a href="' + MARCA.siteAtual + '/blog" target="_blank" rel="noopener">Blog</a><a href="index.html#contato">Contato</a></div>' +
    '<div><h4>Fale conosco</h4><a href="' + zapLink(msgGeral) + '" target="_blank" rel="noopener">WhatsApp ' + esc(MARCA.fone) + '</a><a href="' + MARCA.insta + '" target="_blank" rel="noopener">Instagram @brisamar.imob</a><a href="' + MARCA.face + '" target="_blank" rel="noopener">Facebook</a></div>' +
    '<div class="fim">© 2026 Brisa Mar Imóveis. ' + esc(MARCA.creci) + '. Valores e condições sujeitos a alteração. <a style="display:inline" href="' + MARCA.siteAtual + '/politica-de-privacidade" target="_blank" rel="noopener">Política de privacidade</a> · <a style="display:inline" href="' + MARCA.siteAtual + '/termos-de-uso" target="_blank" rel="noopener">Termos de uso</a></div></div></footer>' +
    '<a class="zapflut" data-zap href="' + zapLink(msgGeral) + '" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">' + IC.zap + '</a>';
  $('#casca-topo').innerHTML = topo; $('#casca-pe').innerHTML = rodape;
  var b = $('#burger'), m = $('#menu');
  b.onclick = function () { var on = m.classList.toggle('aberto'); b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu'); };
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { m.classList.remove('aberto'); b.setAttribute('aria-expanded', false); }); });
})();

/* ================= cartão de imóvel ================= */
function titulo(x) { return x.bairro ? x.bairro : 'Rio Grande'; }
function card(x, pret) {
  var aluguel = pret === 'alugar' && x.aluguel;
  var preco = aluguel ? x.aluguel : x.preco;
  var esp = [];
  if (x.area) esp.push(x.area + ' m²'); if (x.quartos) esp.push(x.quartos + ' quarto' + (x.quartos > 1 ? 's' : ''));
  if (x.banheiros) esp.push(x.banheiros + ' banheiro' + (x.banheiros > 1 ? 's' : '')); if (x.vagas) esp.push(x.vagas + ' vaga' + (x.vagas > 1 ? 's' : ''));
  var selos = (x.tour ? '<span class="selo tour">Tour em vídeo</span>' : '') + (x.mob ? '<span class="selo">' + esc(x.mob) + '</span>' : '') + (x.aluguel && x.preco && pret !== 'alugar' ? '<span class="selo az">Venda e aluguel</span>' : '');
  var cidade = x.cidade || 'Rio Grande';
  var ext = !x.tour;
  var alt = x.tipo + ' no ' + (x.bairro || 'Rio Grande') + (x.quartos ? ', ' + x.quartos + ' quartos' : '') + ', cód. ' + (x.tour ? 'a preencher' : x.id);
  return '<a class="card" href="' + esc(x.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
    '<div class="foto"><img src="' + esc(x.foto) + '" alt="' + esc(alt) + '" loading="lazy" width="640" height="480"><div class="selos">' + selos + '</div></div>' +
    '<div class="corpo"><span class="tipo">' + esc(x.tipo) + (x.destaque ? ' · ' + esc(x.destaque) : '') + '</span>' +
    '<span class="local">' + (x.bairro ? esc(x.bairro) + ', ' : '') + esc(cidade) + (x.tour && !x.bairro ? ' <span class="ph">bairro: a preencher</span>' : '') + '</span>' +
    '<span class="esp">' + esp.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</span>' +
    '<span class="rodape"><span class="preco"><small>' + (aluguel ? 'Alugar, por mês' : 'Comprar') + '</small>' + (preco ? BRL(preco) : 'Valor sob consulta' + (x.aPreencher ? ' <span class="ph">a preencher</span>' : '')) + '</span>' +
    '<span class="cod">' + (x.tour ? 'Cód. <span class="ph">a preencher</span>' : 'Cód. ' + esc(x.id)) + '</span></span></div></a>';
}

/* ================= filtros compartilhados ================= */
var TIPOS = []; CAT.forEach(function (x) { if (x.tipo && TIPOS.indexOf(x.tipo) < 0) TIPOS.push(x.tipo); }); TIPOS.sort();
var BAIRROS = {}; CAT.forEach(function (x) { if (x.bairro) BAIRROS[x.bairro] = (BAIRROS[x.bairro] || 0) + 1; });
var BAIRROS_ORD = Object.keys(BAIRROS).sort(function (a, b) { return BAIRROS[b] - BAIRROS[a] || a.localeCompare(b); });
var PRECOS = [[0, 'Sem limite'], [300000, 'Até R$ 300 mil'], [500000, 'Até R$ 500 mil'], [800000, 'Até R$ 800 mil'], [1200000, 'Até R$ 1,2 milhão']];
function opts(arr, sel, vazio) { return (vazio ? '<option value="">' + vazio + '</option>' : '') + arr.map(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join(''); }
function filtra(f) {
  var r = CAT.filter(function (x) {
    if (f.pret === 'alugar' && !x.aluguel) return false;
    if (f.pret === 'comprar' && !x.preco && !x.tour) return false;
    if (f.tipo && f.tipo.length && f.tipo.indexOf(x.tipo) < 0) return false;
    if (f.bairro && x.bairro !== f.bairro) return false;
    if (f.quartos && x.quartos < +f.quartos) return false;
    if (f.vagas && x.vagas < +f.vagas) return false;
    var p = f.pret === 'alugar' ? x.aluguel : x.preco;
    if (f.max && p && p > +f.max) return false;
    if (f.max && !p && !x.tour) return false;
    if (f.mob && !/mobiliado/i.test(x.mob)) return false;
    if (f.cod && String(x.id) !== String(f.cod).trim()) return false;
    return true;
  });
  var pr = function (x) { return f.pret === 'alugar' ? x.aluguel : x.preco; };
  if (f.ordem === 'menor') r.sort(function (a, b) { return (pr(a) || 1e12) - (pr(b) || 1e12); });
  else if (f.ordem === 'maior') r.sort(function (a, b) { return (pr(b) || 0) - (pr(a) || 0); });
  else if (f.ordem === 'area') r.sort(function (a, b) { return (b.area || 0) - (a.area || 0); });
  return r;
}

/* ================= HOME ================= */
function iniciaHome() {
  var comprar = CAT.filter(function (x) { return x.preco || x.tour; });
  var cassino = CAT.filter(function (x) { return x.bairro === 'Cassino'; }).length;
  $('#n-imoveis').textContent = comprar.length; $('#n-cassino').textContent = cassino; $('#n-bairros').textContent = BAIRROS_ORD.length;
  // busca
  var pret = 'comprar', aba = $$('.abas button');
  aba.forEach(function (b) { b.onclick = function () { pret = b.dataset.p; aba.forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); }; });
  $('#f-bairro').innerHTML = opts(BAIRROS_ORD.map(function (b) { return [b, b + ' (' + BAIRROS[b] + ')']; }), '', 'Todos os bairros');
  $('#f-tipo').innerHTML = opts(TIPOS, '', 'Todos os tipos');
  $('#f-quartos').innerHTML = opts([[1, '1 ou mais'], [2, '2 ou mais'], [3, '3 ou mais'], [4, '4 ou mais']], '', 'Qualquer');
  $('#f-max').innerHTML = opts(PRECOS.slice(1), '', 'Sem limite');
  $('#busca').onsubmit = function (e) {
    e.preventDefault();
    var cod = $('#f-cod').value.trim();
    if (cod) { var x = CAT.filter(function (i) { return String(i.id) === cod; })[0]; if (x) { location.href = x.url; return; } location.href = 'imoveis.html?cod=' + encodeURIComponent(cod); return; }
    var q = new URLSearchParams({ pret: pret });
    [['bairro', '#f-bairro'], ['tipo', '#f-tipo'], ['quartos', '#f-quartos'], ['max', '#f-max']].forEach(function (c) { var v = $(c[1]).value; if (v) q.set(c[0], v); });
    location.href = 'imoveis.html?' + q.toString();
  };
  // destaques e bairros
  var destaques = [CAT[0]].concat(CAT.slice(1).filter(function (x) { return ['10', '13', '64', '72', '15', '45', '34'].indexOf(String(x.id)) >= 0; }));
  $('#destaques-grade').innerHTML = destaques.map(function (x) { return card(x, 'comprar'); }).join('');
  $('#bairros').innerHTML = BAIRROS_ORD.slice(0, 4).map(function (b, i) { return '<a class="bairro' + (i % 2 ? ' a' : '') + '" href="imoveis.html?pret=comprar&bairro=' + encodeURIComponent(b) + '"><b>' + esc(b) + '</b><span>' + BAIRROS[b] + ' imóve' + (BAIRROS[b] > 1 ? 'is' : 'l') + '</span></a>'; }).join('') +
    '<a class="bairro" href="imoveis.html?pret=comprar" style="background:linear-gradient(150deg,#b86f0c,#f2a33a);color:#00124d"><b>Todos os imóveis</b><span style="color:#00124d">Ver a lista completa</span></a>';
  // formulário de contato
  var tel = $('#c-fone');
  tel.addEventListener('input', function () { var d = tel.value.replace(/\D/g, '').slice(0, 11); tel.value = !d ? '' : d.length < 3 ? '(' + d : '(' + d.slice(0, 2) + ') ' + (d.length < 4 ? d.slice(2) : d.slice(2, 3) + ' ' + d.slice(3, 7) + (d.length > 7 ? '-' + d.slice(7) : '')); });
  $('#contato-form').onsubmit = function (e) {
    e.preventDefault();
    var nome = $('#c-nome').value.trim(), d = tel.value.replace(/\D/g, ''), ok = true;
    $('#e-nome').textContent = nome.length < 2 ? 'Escreva seu nome.' : ''; if (nome.length < 2) ok = false;
    var bom = /^[1-9][1-9]9\d{8}$/.test(d); $('#e-fone').textContent = bom ? '' : 'Informe o WhatsApp com DDD e o 9.'; if (!bom) ok = false;
    if (!ok) return;
    var msg = 'Olá! Sou ' + nome + '. Quero falar com a Brisa Mar sobre: ' + $('#c-assunto').value + '. Meu WhatsApp: ' + tel.value + '.';
    $('#contato-form').hidden = true; $('#contato-ok').hidden = false; $('#contato-ok-t').textContent = 'Recebemos seus dados, ' + nome.split(' ')[0];
    $('#contato-ok-zap').href = zapLink(msg);
  };
  $$('[data-msg]').forEach(function (a) { a.href = zapLink(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; });
}

/* ================= LISTA ================= */
function iniciaLista() {
  var P = new URLSearchParams(location.search), por = 12, vis = por;
  var f = { pret: P.get('pret') || 'comprar', tipo: P.getAll('tipo'), bairro: P.get('bairro') || '', quartos: P.get('quartos') || '', vagas: P.get('vagas') || '', max: P.get('max') || '', mob: P.get('mob') === '1', cod: P.get('cod') || '', ordem: P.get('ordem') || '' };
  if (f.tipo.length === 1 && f.tipo[0].indexOf(',') > -1) f.tipo = f.tipo[0].split(',');
  var form = $('#filtros');
  $('#g-tipo').innerHTML = TIPOS.map(function (t) { return '<label><input type="checkbox" name="tipo" value="' + esc(t) + '"' + (f.tipo.indexOf(t) > -1 ? ' checked' : '') + '>' + esc(t) + '</label>'; }).join('');
  $('#g-bairro').innerHTML = opts(BAIRROS_ORD.map(function (b) { return [b, b + ' (' + BAIRROS[b] + ')']; }), f.bairro, 'Todos os bairros');
  $('#g-quartos').innerHTML = opts([[1, '1 ou mais'], [2, '2 ou mais'], [3, '3 ou mais'], [4, '4 ou mais']], f.quartos, 'Qualquer');
  $('#g-vagas').innerHTML = opts([[1, '1 ou mais'], [2, '2 ou mais'], [3, '3 ou mais']], f.vagas, 'Qualquer');
  $('#g-max').innerHTML = opts(PRECOS.slice(1), f.max, 'Sem limite');
  $('#g-ordem').innerHTML = opts([['', 'Mais relevantes'], ['menor', 'Menor preço'], ['maior', 'Maior preço'], ['area', 'Maior área']], f.ordem);
  $('#g-mob').checked = f.mob; $('#g-cod').value = f.cod;
  $$('input[name=pret]').forEach(function (r) { r.checked = r.value === f.pret; });
  function le() {
    f.pret = ($('input[name=pret]:checked') || {}).value || 'comprar';
    f.tipo = $$('input[name=tipo]:checked').map(function (i) { return i.value; });
    f.bairro = $('#g-bairro').value; f.quartos = $('#g-quartos').value; f.vagas = $('#g-vagas').value; f.max = $('#g-max').value; f.mob = $('#g-mob').checked; f.cod = $('#g-cod').value.trim(); f.ordem = $('#g-ordem').value;
  }
  function url() { var q = new URLSearchParams(); q.set('pret', f.pret); f.tipo.forEach(function (t) { q.append('tipo', t); }); ['bairro', 'quartos', 'vagas', 'max', 'cod', 'ordem'].forEach(function (k) { if (f[k]) q.set(k, f[k]); }); if (f.mob) q.set('mob', '1'); return q.toString(); }
  function desenha() {
    var tit = { comprar: 'Imóveis à venda', alugar: 'Imóveis para alugar', lancamento: 'Lançamentos' }[f.pret];
    var onde = f.bairro ? ' no ' + f.bairro : ' no Cassino e em Rio Grande';
    $('#tit').textContent = tit + (f.pret === 'lancamento' ? '' : onde);
    document.title = tit + onde + ' | Brisa Mar Imóveis';
    var lanc = f.pret === 'lancamento';
    $('#filtros').hidden = lanc && window.innerWidth > 960 ? false : false;
    var r = lanc ? [] : filtra(f);
    $('#cont').textContent = lanc ? '1 lançamento' : r.length + (r.length === 1 ? ' imóvel encontrado' : ' imóveis encontrados');
    var at = [];
    if (f.bairro) at.push(['bairro', f.bairro]); f.tipo.forEach(function (t) { at.push(['tipo:' + t, t]); });
    if (f.quartos) at.push(['quartos', f.quartos + '+ quartos']); if (f.vagas) at.push(['vagas', f.vagas + '+ vagas']);
    if (f.max) at.push(['max', 'Até ' + BRL(+f.max)]); if (f.mob) at.push(['mob', 'Mobiliado']); if (f.cod) at.push(['cod', 'Cód. ' + f.cod]);
    $('#ativos').innerHTML = at.map(function (a) { return '<button type="button" data-k="' + esc(a[0]) + '">' + esc(a[1]) + '</button>'; }).join('');
    $$('#ativos button').forEach(function (b) { b.onclick = function () { var k = b.dataset.k; if (k.indexOf('tipo:') === 0) { var t = k.slice(5); $$('input[name=tipo]').forEach(function (i) { if (i.value === t) i.checked = false; }); } else if (k === 'mob') $('#g-mob').checked = false; else if (k === 'bairro') $('#g-bairro').value = ''; else if (k === 'quartos') $('#g-quartos').value = ''; else if (k === 'vagas') $('#g-vagas').value = ''; else if (k === 'max') $('#g-max').value = ''; else if (k === 'cod') $('#g-cod').value = ''; aplica(); }; });
    var g = $('#resultados');
    if (lanc) { g.innerHTML = '<a class="card" href="' + MARCA.siteAtual + '/lancamentos" target="_blank" rel="noopener"><div class="foto" style="display:grid;place-items:center;background:linear-gradient(150deg,#00124d,#2a5bb5);color:#fff"><b style="font-size:26px;text-align:center;padding:16px">Ilha Di Capri</b></div><div class="corpo"><span class="tipo">Lançamento</span><span class="local">Rua Giusepe Renato Pernigotti, Rio Grande</span><span class="rodape"><span class="preco"><small>Condições</small>Sob consulta</span><span class="ver">Ver no site atual</span></span></div></a>'; $('#mais').hidden = true; return; }
    if (!r.length) { g.innerHTML = ''; var nv = $('#vazio'); nv.hidden = false; $('#vazio-zap').href = zapLink('Olá! Procuro um imóvel e não encontrei no site. Posso contar o que estou buscando?'); $('#mais').hidden = true; return; }
    $('#vazio').hidden = true;
    g.innerHTML = r.slice(0, vis).map(function (x) { return card(x, f.pret); }).join('');
    $('#mais').hidden = r.length <= vis; $('#mais button').textContent = 'Ver mais imóveis (' + (r.length - vis) + ')';
    $('#mais button').onclick = function () { vis += por; desenha(); };
  }
  function aplica() { le(); vis = por; history.replaceState(null, '', 'imoveis.html?' + url()); desenha(); }
  form.addEventListener('change', aplica);
  $('#g-ordem').addEventListener('change', aplica);
  form.addEventListener('submit', function (e) { e.preventDefault(); aplica(); $('#filtros').classList.remove('aberto'); });
  $('#g-cod').addEventListener('input', function () { clearTimeout(window.__t); window.__t = setTimeout(aplica, 350); });
  $('#abre-filtros').onclick = function () { $('#filtros').classList.add('aberto'); };
  $$('.fecha-filtros').forEach(function (b) { b.onclick = function () { $('#filtros').classList.remove('aberto'); }; });
  $('#limpa').onclick = function () { history.replaceState(null, '', 'imoveis.html?pret=' + f.pret); location.reload(); };
  desenha();
}

/* revelar ao rolar */
(function () { var el = $$('.sobe'); if (!('IntersectionObserver' in window)) { el.forEach(function (e) { e.classList.add('viu'); }); return; } var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('viu'); o.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); el.forEach(function (e) { o.observe(e); }); })();
var PAG = document.body.dataset.pagina; if (PAG === 'lista') iniciaLista(); else if (PAG === 'home') iniciaHome();
