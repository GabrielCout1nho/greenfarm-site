'use strict';
const faunaGroups = {
  fazenda: 'Vacas e touros, cavalos, burros, porcos, ovelhas, cabras, lhamas e alpacas.',
  aves: 'Galinhas e galos, patos, marrecos, gansos, perus, pombas e codornas. No catálogo, a diversidade também aparece no porte e na plumagem.',
  companhia: 'Gatos, coelhos e cães, incluindo pug, shiba e husky. Companhias de tamanhos e silhuetas diferentes para descobrir no catálogo do protótipo.',
  natureza: 'Veados, cervos, raposas, esquilos, corujas e outros animais também fazem parte do catálogo. A presença e as interações de cada espécie no mundo seguem em desenvolvimento.'
};
const crops = {
  cenoura: { type: 'Horta · semente', name: 'Cenoura', copy: 'Comece nos canteiros, acompanhe os estágios da planta e retire a raiz quando estiver pronta. Uma pequena colheita já pode abastecer uma cesta da vizinhança ou uma encomenda.' },
  melancia: { type: 'Horta · semente', name: 'Melancia', copy: 'Uma cultura de frutos grandes, que se desenvolve junto ao chão. Planeje os canteiros, cuide da rega e organize a colheita para levar os frutos até as caixas e aos compradores.' },
  macieira: { type: 'Pomar · muda frutífera', name: 'Macieira', copy: 'Da muda à árvore adulta, o pomar transforma a paisagem com o tempo. As maçãs podem ganhar destino nas cestas da vizinhança, nas receitas da Clara e em novas encomendas.' },
  mangueira: { type: 'Pomar · muda frutífera', name: 'Mangueira', copy: 'Outra espécie de árvore, outro fruto para a produção. Reserve espaço no pomar, acompanhe o desenvolvimento e diversifique o que você pode colher e oferecer aos clientes.' },
  carvalho: { type: 'Silvicultura · muda madeireira', name: 'Carvalho', copy: 'Nem toda árvore é plantada pelos frutos. Cultive carvalhos como parte da produção de madeira: corte, obtenha troncos e aproveite a serraria para preparar materiais usados nos projetos da fazenda.' }
};
const people = {
  bento: { role: 'Comerciante', name: 'Bento', copy: 'É quem apresenta a propriedade no início e ajuda a aproximar a produção da fazenda de quem quer comprar. Seu interesse vai da colheita bem organizada às receitas feitas com produtos da feira.', need: 'Entregas confiáveis e produção bem apresentada.', connection: 'Orientação para começar e uma nova parceria comercial.' },
  ana: { role: 'Loja rural', name: 'Ana', copy: 'Trabalha com ferramentas, sementes e mudas. Antes de indicar uma compra, quer entender o que você pretende fazer. Fora do atendimento, gosta de cuidar de uma horta de temperos.', need: 'Escolher a ferramenta e a muda que combinam com cada cultivo.', connection: 'Compras para a fazenda e conversas sobre como cuidar do que você planta.' },
  clara: { role: 'Vizinha agricultora', name: 'Clara', copy: 'Também conhece a lida do campo e gosta de observar como as plantas respondem aos cuidados. Cozinhar com frutas faz parte dos seus interesses, e as maçãs têm um lugar especial nas receitas.', need: 'Frutas para as receitas e entregas combinadas com clareza.', connection: 'O pedido de maçãs, troca de contato e uma vizinha com quem falar sobre cultivo.' }
};
const orderStages = [
  { title: 'Primeiro, conheça quem compra.', copy: 'Clara gosta de cozinhar com frutas. Uma conversa e a troca de contato permitem que novas propostas cheguem pelo celular.', hint: 'No jogo, trocar contato e aceitar um pedido são decisões separadas.', next: 'Ver o acordo' },
  { title: 'Aceite o que consegue produzir.', copy: 'Confira produto, quantidade e condições. No aplicativo, as propostas podem ter quantidades negociáveis: você decide qual compromisso cabe na rotina da fazenda.', hint: 'Exemplo: um pedido de maçãs para a Clara. Valores e quantidades dependem da proposta.', next: 'Preparar a carga' },
  { title: 'Agora a colheita vira uma viagem.', copy: 'Separe os produtos, embale e escolha o transporte. Na fazenda, carregue a pé ou use um veículo de carga para levar lotes maiores até o cliente.', hint: 'O GPS ajuda a encontrar o destino; a carga precisa ir com você.', next: 'Conhecer a entrega' },
  { title: 'Uma entrega feita. Uma relação que cresce.', copy: 'Encontre o cliente e entregue o combinado. O pagamento e a confiança conquistada participam das próximas oportunidades de venda.', hint: 'No jogo, a localização, a mercadoria e as condições da entrega são conferidas.', next: 'Recomeçar a demonstração' }
];
function node(tag, text, className) { const element = document.createElement(tag); element.textContent = text; if (className) element.className = className; return element; }
function bindChoices(selector, key, render) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach(button => button.addEventListener('click', () => { buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button))); render(button.dataset[key]); }));
}
bindChoices('[data-fauna]', 'fauna', key => { document.querySelector('#fauna-result').replaceChildren(node('p', faunaGroups[key])); });
bindChoices('[data-crop]', 'crop', key => { const crop = crops[key]; document.querySelector('#crop-result').replaceChildren(node('span', crop.type, 'tag'), node('h4', crop.name), node('p', crop.copy)); });
bindChoices('[data-person]', 'person', key => {
  const person = people[key]; const details = document.createElement('dl');
  for (const [title, value] of [['O que aproxima vocês', person.need], ['Uma conversa pode render', person.connection]]) { const row = document.createElement('div'); row.append(node('dt', title), node('dd', value)); details.append(row); }
  document.querySelector('#resident-profile').replaceChildren(node('span', person.role, 'eyebrow'), node('h3', person.name), node('p', person.copy), details);
});
let orderIndex = 0;
function setOrder(index) {
  orderIndex = Number(index); const stage = orderStages[orderIndex];
  document.querySelectorAll('[data-order]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.order) === orderIndex)));
  document.querySelector('#order-state').replaceChildren(node('span', 'Clara · Vizinha agricultora', 'order-person'), node('h4', stage.title), node('p', stage.copy), node('span', stage.hint, 'order-hint'));
  document.querySelector('#next-order').textContent = stage.next;
}
document.querySelectorAll('[data-order]').forEach(button => button.addEventListener('click', () => setOrder(button.dataset.order)));
document.querySelector('#next-order').addEventListener('click', () => setOrder((orderIndex + 1) % orderStages.length));
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.world-nav a')];
  const observer = new IntersectionObserver(entries => { const active = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (!active) return; links.forEach(link => { if (link.hash === '#' + active.target.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }); }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  links.forEach(link => { const target = document.querySelector(link.hash); if (target) observer.observe(target); });
}

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menu'); navigation.classList.remove('open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); navigation.classList.toggle('open', open); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
const lightbox = document.querySelector('#lightbox');
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => { const img = document.querySelector('#lightbox-image'); img.src = button.dataset.image; img.alt = button.querySelector('img').alt; document.querySelector('#lightbox-caption').textContent = button.dataset.caption; lightbox.showModal(); document.body.classList.add('modal-open'); }));
document.querySelector('#close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { const rect = lightbox.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close(); });
lightbox.addEventListener('close', () => document.body.classList.remove('modal-open'));
document.querySelector('#share-site').addEventListener('click', async () => {
  const feedback = document.querySelector('#share-feedback');
  if (!/^https?:$/.test(location.protocol)) { feedback.textContent = 'Abra a versão online para compartilhar o link do GreenFarm.'; return; }
  const share = { title: 'GreenFarm — Uma nova vida cria raízes.', text: 'Conheça o GreenFarm, da Immersive Game Studios. Lançamento planejado para 2027!', url: location.href.split('#')[0] };
  try { if (navigator.share && /^https?:$/.test(location.protocol)) { await navigator.share(share); feedback.textContent = 'Obrigado por espalhar essa história.'; } else if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(share.url); feedback.textContent = 'Link copiado! Compartilhe com quem vem cultivar com você.'; } else { feedback.textContent = 'Copie o endereço na barra do navegador para compartilhar.'; } } catch (error) { if (error.name !== 'AbortError') feedback.textContent = 'Copie o endereço na barra do navegador para compartilhar.'; }
});
document.querySelector('#year').textContent = new Date().getFullYear();
