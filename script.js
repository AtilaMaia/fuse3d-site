/* fuse3D — conteúdo e interações.
   Para atualizar o site, edite os arrays abaixo (serviços, projetos, depoimentos, FAQ)
   e o número de WhatsApp em WHATSAPP. */
{
const WHATSAPP = '5584996279475'; // DDI + DDD + número, só dígitos

/* Ícones: sprite Lucide (ISC) definido no topo do index.html; use o nome sem o prefixo "i-" */
const icon = name => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const svg = (paths, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${paths}</svg>`; // ilustrações da galeria

const services = [
  {ic:'box', t:'Modelagem 3D', d:'Transformamos esboço, foto ou medida em um arquivo 3D pronto para imprimir.', li:['Peças de engenharia e funcionais','Personagens e esculturas','Ajuste e reparo de STL']},
  {ic:'layers', t:'Impressão FDM', d:'Filamento para peças resistentes, grandes e com ótimo custo-benefício.', li:['PLA, PETG, ABS e TPU','Peças grandes divididas em partes','Ideal para protótipos e suportes']},
  {ic:'droplet', t:'Impressão em resina', d:'Altíssimo nível de detalhe e superfície lisa para peças pequenas.', li:['Miniaturas e colecionáveis','Joias e modelos odontológicos','Camadas finíssimas, superfície lisa']},
  {ic:'cog', t:'Prototipagem rápida', d:'Valide forma, encaixe e função antes de investir em molde ou produção.', li:['Iterações rápidas','Testes de encaixe e montagem','Pequenos lotes']},
  {ic:'gift', t:'Brindes e personalizados', d:'Chaveiros, troféus, placas e peças com a marca da sua empresa ou evento.', li:['Logotipos em relevo','Lotes para eventos','Embalagem para presente']},
  {ic:'tooth', t:'Odontologia digital', d:'Modelos impressos em resina de alta precisão a partir do escaneamento intraoral (STL).', li:['Modelos de estudo e de trabalho','Modelos para planejamento de casos','Moldes para placas e alinhadores'], note:'Peças para uso clínico só com resina biocompatível certificada e validação do profissional responsável.'},
];

const steps = [
  {t:'Briefing', d:'Você envia a ideia, o arquivo ou referências. Entendemos uso, tamanho e prazo.', time:'Mesmo dia útil'},
  {t:'Orçamento e modelo', d:'Enviamos valor e prazo. Se precisar, modelamos e mostramos a prévia em 3D para aprovação.', time:'1 a 3 dias'},
  {t:'Impressão', d:'Fatiamos com os parâmetros ideais e imprimimos com controle de qualidade.', time:'Conforme tamanho e lote'},
  {t:'Acabamento e entrega', d:'Removemos suportes, damos acabamento e embalamos. Retirada ou envio para todo o Brasil.', time:'Envio rastreado'},
];

const mats = [
  {n:'PLA', u:'Decoração, protótipos visuais, maquetes', s:[60,55,40]},
  {n:'PETG', u:'Peças funcionais, contato com umidade', s:[75,65,55]},
  {n:'ABS', u:'Engenharia, resistência a calor', s:[80,70,75]},
  {n:'TPU', u:'Peças flexíveis, vedações, capas', s:[70,95,45]},
  {n:'Resina', u:'Miniaturas, joias, alto detalhe', s:[45,30,98]},
];
const matLabels = ['Resistência','Flexibilidade','Detalhe'];

/* Galeria — troque "art" por <img src="assets/sua-foto.webp" alt="..."> quando tiver as fotos reais */
const ART = {
  gear:'<circle cx="60" cy="60" r="16"/><path d="M60 14v14M60 92v14M14 60h14M92 60h14M27 27l10 10M83 83l10 10M27 93l10-10M83 37l10-10"/><circle cx="60" cy="60" r="34"/>',
  vase:'<path d="M42 18h36M46 18c0 14-14 22-14 44 0 20 12 40 28 40s28-20 28-40c0-22-14-30-14-44"/><path d="M36 50h48M33 64h54M35 78h50M41 92h38"/>',
  knight:'<path d="M38 104h44M42 104l4-14h28l4 14"/><path d="M46 90c-2-18 8-26 4-38l-8-6 10-18c10-6 26-2 30 14 4 14 0 30-8 48"/><circle cx="58" cy="40" r="2.5"/>',
  drone:'<rect x="46" y="48" width="28" height="24" rx="6"/><path d="M46 52L28 34M74 52l18-18M46 68L28 86M74 68l18 18"/><ellipse cx="26" cy="32" rx="14" ry="4"/><ellipse cx="94" cy="32" rx="14" ry="4"/><ellipse cx="26" cy="88" rx="14" ry="4"/><ellipse cx="94" cy="88" rx="14" ry="4"/>',
  house:'<path d="M20 98h80M28 98V56l32-26 32 26v42"/><path d="M50 98V74h20v24M36 62h12v10H36zM72 62h12v10H72z"/>',
  robot:'<path d="M60 20v10"/><circle cx="60" cy="17" r="3"/><rect x="38" y="30" width="44" height="28" rx="8"/><circle cx="50" cy="44" r="4"/><circle cx="70" cy="44" r="4"/><rect x="32" y="62" width="56" height="26" rx="6"/><path d="M48 70h24M48 78h12"/><circle cx="40" cy="96" r="9"/><circle cx="80" cy="96" r="9"/><path d="M26 70H18M94 70h8"/>',
  key:'<rect x="26" y="34" width="52" height="52" rx="12"/><path d="M78 48h16a8 8 0 0 1 0 16H78"/><path d="M40 70l8-20 8 20M44 62h8M62 50v20"/>',
};

const G = 'assets/galeria/';
const projects = [
  {t:'Engrenagem de reposição', c:'Engenharia', img:G+'engrenagem', alt:'Render de engrenagem cinza impressa em 3D de pé, com engrenagem menor ciano ao lado', d:'Engrenagem de eletrodoméstico fora de linha, modelada a partir da peça quebrada e impressa em material resistente.', sp:{Material:'PETG',Técnica:'FDM',Prazo:'3 dias'}},
  {t:'Prototipagem de carcaça', c:'Protótipos', img:G+'prototipagem', alt:'Render de carcaça branca de produto aberta, com placa eletrônica e tampa translúcida suspensa', d:'Carcaça de produto eletrônico em várias iterações para validar forma, encaixe da tampa e posição dos parafusos antes do molde.', sp:{Material:'PETG',Técnica:'FDM',Iterações:'4 versões'}},
  {t:'Kit de robótica educacional', c:'Ensino', img:G+'robotica', alt:'Render de robô educacional branco com rodas, sensor ultrassônico e placa no topo', d:'Chassi, suportes de sensores e rodas para kit de robótica usado em sala de aula, com encaixes pensados para montar e desmontar várias vezes.', sp:{Material:'PLA e PETG',Técnica:'FDM',Uso:'Robótica educacional'}},
  {t:'Modelo odontológico', c:'Odontologia', img:G+'odontologia', alt:'Render de modelo de arcada dentária em resina, com gengiva rosada e dentes', d:'Modelo de arcada em resina a partir de escaneamento intraoral (STL), para estudo, planejamento e apresentação ao paciente. Não é peça de uso clínico.', sp:{Material:'Resina para modelos',Técnica:'Resina',Arquivo:'STL do scanner'}},
  {t:'Dispositivo para startup', c:'Inovação', img:G+'inovacao', alt:'Render de dispositivo redondo branco com anel de luz ciano e módulo grafite ao lado', d:'Do conceito ao protótipo validado: peças de um produto novo modeladas e impressas em ciclos rápidos para testes com usuários e investidores.', sp:{Material:'PETG e resina',Técnica:'FDM e resina',Etapa:'Conceito → protótipo'}},
  {t:'Vaso paramétrico', c:'Decoração', img:G+'vaso', alt:'Render de vaso em PLA seda roxo-azulado com textura ondulada em camadas', d:'Vaso com textura em camadas gerada por algoritmo, impresso em espiral contínua.', sp:{Material:'PLA seda',Técnica:'FDM',Altura:'22 cm'}},
  {t:'Plaquinha pet', c:'Pet', img:G+'pet', alt:'Render de plaquinha de identificação roxa em forma de osso, com pegada em relevo e argola', d:'Plaquinha de identificação em forma de osso, com pegada em relevo e espaço para nome e telefone do tutor.', sp:{Material:'PETG',Técnica:'FDM',Personalização:'Nome e telefone'}},
  {t:'Miniatura de RPG', c:'Miniaturas', img:G+'miniatura', alt:'Render de miniatura de guerreiro em resina cinza, com elmo, escudo e espada', d:'Miniatura em escala 32 mm com detalhes finos, pronta para pintura.', sp:{Material:'Resina 8K',Técnica:'Resina',Escala:'32 mm'}},
  {t:'Protótipo de drone', c:'Protótipos', img:G+'drone', alt:'Render de estrutura de drone grafite com quatro motores e hélices translúcidas', d:'Estrutura leve de drone para validar encaixe de motores e eletrônica antes da produção.', sp:{Material:'PETG',Técnica:'FDM',Iterações:'3 versões'}},
  {t:'Maquete arquitetônica', c:'Protótipos', img:G+'maquete', alt:'Render de maquete arquitetônica branca de casa com telhado, janelas e árvores', d:'Maquete volumétrica de residência para apresentação a cliente final.', sp:{Material:'PLA branco',Técnica:'FDM',Escala:'1:100'}},
  {t:'Utensílios para casa', c:'Utensílios', img:G+'utensilios', alt:'Render de porta-utensílios verde-água com nervuras e organizador de gaveta branco com divisórias', d:'Organizadores de cozinha, suportes, ganchos e porta-utensílios sob medida para o seu espaço. Peças sem contato direto com alimentos.', sp:{Material:'PETG e PLA',Técnica:'FDM',Uso:'Organização da casa'}},
  {t:'Chaveiros corporativos', c:'Brindes', img:G+'chaveiros', alt:'Render de dois chaveiros, azul e branco, com logotipo hexagonal em relevo e argola', d:'Lote de chaveiros com logotipo em relevo e duas cores para evento de empresa.', sp:{Material:'PLA bicolor',Técnica:'FDM',Lote:'200 unidades'}},
];

/* Depoimentos de EXEMPLO — substitua pelos reais (nome, cargo/cidade e texto autorizados) */
const testis = [
  {n:'Cliente de engenharia', r:'Indústria — exemplo', q:'O protótipo chegou com encaixe perfeito já na segunda versão. Economizamos semanas antes de ir para o molde.'},
  {n:'Cliente pessoa física', r:'Colecionador — exemplo', q:'As miniaturas em resina vieram com um nível de detalhe impressionante, bem embaladas e no prazo.'},
  {n:'Cliente de arquitetura', r:'Escritório — exemplo', q:'A maquete ajudou muito a fechar o projeto com o cliente. Atendimento rápido e atencioso.'},
  {n:'Cliente de eventos', r:'Agência — exemplo', q:'Os brindes personalizados fizeram sucesso. Ajudaram até a ajustar o logo para ficar bom em 3D.'},
];

const faqs = [
  {q:'Preciso ter o arquivo 3D?', a:'Não. Se você tiver o arquivo (STL, OBJ, 3MF ou STEP), imprimimos direto. Se não tiver, modelamos a partir de desenho, foto, medidas ou da peça original.'},
  {q:'Qual o prazo de entrega?', a:'Peças simples costumam ficar prontas em 2 a 5 dias úteis. Projetos com modelagem, lotes maiores ou pintura têm prazo combinado no orçamento.'},
  {q:'Qual o tamanho máximo de impressão?', a:'Peças maiores que a área da impressora são divididas em partes e unidas com encaixes e colagem, quase sem marca aparente.'},
  {q:'Vocês enviam para outras cidades?', a:'Sim, enviamos para todo o Brasil com código de rastreio. Também é possível combinar retirada.'},
  {q:'Meu projeto fica em sigilo?', a:'Sim. Arquivos e ideias de clientes não são divulgados sem autorização, e podemos assinar termo de confidencialidade.'},
];

/* Render */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('servicesList').innerHTML = services.map(s => `
  <article class="card reveal">
    <div class="ic">${icon(s.ic)}</div>
    <h3>${s.t}</h3><p>${s.d}</p>
    <ul>${s.li.map(l => `<li>${l}</li>`).join('')}</ul>
    ${s.note ? `<p class="card-note">${s.note}</p>` : ''}
  </article>`).join('');

$('stepsList').innerHTML = steps.map(s => `
  <li class="reveal"><h3>${s.t}</h3><p>${s.d}</p><span class="time">${s.time}</span></li>`).join('');

$('matsList').innerHTML = mats.map(m => `
  <div class="mat reveal" role="listitem">
    <div><b>${m.n}</b><small>${m.u}</small></div>
    <div>${m.s.map((v, i) => `<div class="meter" aria-label="${matLabels[i]}: ${v} de 100"><span>${matLabels[i]}</span><i style="--w:${v}%"></i></div>`).join('')}</div>
  </div>`).join('');

const cats = ['Todos', ...new Set(projects.map(p => p.c))];
$('filters').innerHTML = cats.map((c, i) => `<button class="chip" aria-pressed="${i === 0}" data-c="${c}">${c}</button>`).join('');

const artHTML = p => p.img
  ? `<div class="art photo"><img src="${esc(p.img)}-600.webp" srcset="${esc(p.img)}-600.webp 600w, ${esc(p.img)}-1200.webp 1200w" sizes="(max-width: 700px) 92vw, 400px" alt="${esc(p.alt || p.t)} (imagem ilustrativa)" width="1200" height="900" loading="lazy" decoding="async"></div>`
  : `<div class="art" style="--c1:${p.col}">${svg(ART[p.a], '0 0 120 120')}</div>`;
const credText = c => `Imagem: ${c.nome} por ${c.autor}, MakerWorld, licença ${c.lic}`;
$('gallery').innerHTML = projects.map((p, i) => `
  <button class="proj reveal" data-i="${i}" data-c="${p.c}" aria-label="Ver detalhes: ${p.t}">
    ${artHTML(p)}
    <div class="meta"><span class="tag">${p.c}</span><h3>${p.t}</h3>${p.cred ? `<small class="credit">${esc(credText(p.cred))}</small>` : ''}</div>
  </button>`).join('');

$('testis').innerHTML = testis.map(t => `
  <figure class="testi">
    <div class="stars" role="img" aria-label="5 de 5 estrelas">${icon('star').repeat(5)}</div>
    <blockquote>“${t.q}”</blockquote>
    <figcaption><span class="av">${t.n[0]}</span><span><b>${t.n}</b>${t.r}</span></figcaption>
  </figure>`).join('');

$('faqList').innerHTML = faqs.map((f, i) => `
  <details${i === 0 ? ' open' : ''}><summary>${f.q}${icon('chevron-down')}</summary><p>${f.a}</p></details>`).join('');

/* SEO: FAQ em dados estruturados */
const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',
  mainEntity: faqs.map(f => ({'@type':'Question', name:f.q, acceptedAnswer:{'@type':'Answer', text:f.a}}))});
document.head.appendChild(ld);

$('year').textContent = new Date().getFullYear();

/* Menu mobile */
const nav = $('nav'), menuBtn = $('menuBtn');
const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* Link ativo conforme a seção visível */
const links = [...nav.querySelectorAll('a[href^="#"]')];
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
}), {rootMargin: '-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* Filtro da galeria */
$('filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  $('filters').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
  document.querySelectorAll('.proj').forEach(p => { p.hidden = !(b.dataset.c === 'Todos' || p.dataset.c === b.dataset.c); });
});

/* Lightbox */
const lb = $('lightbox');
$('gallery').addEventListener('click', e => {
  const card = e.target.closest('.proj'); if (!card) return;
  const p = projects[card.dataset.i];
  $('lbArt').innerHTML = artHTML(p);
  $('lbTag').textContent = p.c;
  $('lbTitle').textContent = p.t;
  $('lbDesc').textContent = p.d;
  $('lbSpecs').innerHTML = Object.entries(p.sp).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  const cr = $('lbCredit');
  cr.hidden = !p.cred;
  cr.innerHTML = p.cred ? `<a href="${esc(p.cred.url)}" target="_blank" rel="noopener">${esc(credText(p.cred))}</a>` : '';
  if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
});
$('lbClose').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* Carrossel de depoimentos */
const track = $('testis');
const slide = dir => { const w = track.querySelector('.testi')?.offsetWidth || 300; track.scrollBy({left: dir * (w + 18), behavior: 'smooth'}); };
$('prevT').addEventListener('click', () => slide(-1));
$('nextT').addEventListener('click', () => slide(1));
track.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') slide(-1); if (e.key === 'ArrowRight') slide(1); });

/* Formulário → WhatsApp */
const form = $('quoteForm'), out = $('formOut');
form.addEventListener('submit', e => {
  e.preventDefault();
  const req = ['fName', 'fPhone', 'fMsg'];
  let ok = true;
  req.forEach(id => { const el = $(id), bad = !el.value.trim(); el.classList.toggle('invalid', bad); el.setAttribute('aria-invalid', bad); if (bad) ok = false; });
  if (!ok) { out.textContent = 'Preencha nome, WhatsApp e a descrição do projeto.'; return; }
  const msg = `Olá, fuse3D! Gostaria de um orçamento.\n\nNome: ${$('fName').value}\nWhatsApp: ${$('fPhone').value}\nE-mail: ${$('fEmail').value || '—'}\nServiço: ${$('fService').value}\nQuantidade: ${$('fQty').value}\n\nProjeto: ${$('fMsg').value}`;
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  out.innerHTML = `Mensagem pronta! <a href="${url}" target="_blank" rel="noopener">Toque aqui para abrir o WhatsApp</a> e enviar.`;
  out.querySelector('a').focus();
});

/* Animação de entrada */
const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }), {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => rv.observe(el));
}
