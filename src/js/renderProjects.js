/**
 * renderProjects.js
 * Constrói e insere dinamicamente os cards de projetos no DOM
 * a partir dos dados exportados em src/data/projects.js.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Cria ícones vetoriais minimalistas (16px, traço 1.5) para os botões do card.
 */
function createActionIcon(kind) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  if (kind === 'external') {
    const path1 = document.createElementNS(SVG_NS, 'path');
    path1.setAttribute('d', 'M7 17L17 7');
    const path2 = document.createElementNS(SVG_NS, 'path');
    path2.setAttribute('d', 'M7 7h10v10');
    svg.append(path1, path2);
  } else {
    const path1 = document.createElementNS(SVG_NS, 'path');
    path1.setAttribute('d', 'M16 18l6-6-6-6');
    const path2 = document.createElementNS(SVG_NS, 'path');
    path2.setAttribute('d', 'M8 6l-6 6 6 6');
    svg.append(path1, path2);
  }

  return svg;
}

/**
 * Cria um link estilizado como botão para ações do projeto (Ver ao vivo / Repositório).
 */
function createActionLink(label, url, iconKind) {
  const link = document.createElement('a');
  link.className = 'btn btn--secondary btn--sm';
  link.href = url || '#';

  if (url && url !== '#') {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  const text = document.createElement('span');
  text.textContent = label;

  link.append(createActionIcon(iconKind), text);
  return link;
}

/**
 * Monta um único card de projeto usando textContent para evitar injeção de HTML.
 */
function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = project.featured
    ? 'project-card project-card--featured'
    : 'project-card';

  // Área da imagem/prévia do projeto
  const media = document.createElement('div');
  media.className = 'project-card__media';

  const img = document.createElement('img');
  img.className = 'project-card__img';
  img.src = project.image;
  img.alt = project.imageAlt;
  img.loading = 'lazy';
  img.width = 800;
  img.height = 500;
  media.appendChild(img);

  // Corpo textual do card
  const body = document.createElement('div');
  body.className = 'project-card__body';

  const head = document.createElement('div');
  head.className = 'project-card__head';

  const title = document.createElement('h3');
  title.className = 'project-card__title';
  title.textContent = project.title;
  head.appendChild(title);

  if (project.badge) {
    const badge = document.createElement('span');
    badge.className = 'featured-badge';
    badge.textContent = project.badge;
    head.appendChild(badge);
  }

  const description = document.createElement('p');
  description.className = 'project-card__description';
  description.textContent = project.description;

  const tagList = document.createElement('ul');
  tagList.className = 'tag-list';
  tagList.setAttribute('aria-label', `Tecnologias usadas em ${project.title}`);

  for (const tech of project.stack) {
    const item = document.createElement('li');
    item.className = 'tag';
    item.textContent = tech;
    tagList.appendChild(item);
  }

  const actions = document.createElement('div');
  actions.className = 'project-card__actions';
  actions.append(
    createActionLink('Ver ao vivo', project.liveUrl, 'external'),
    createActionLink('Repositório', project.repoUrl, 'code')
  );

  body.append(head, description, tagList, actions);
  article.append(media, body);

  return article;
}

/**
 * Renderiza toda a lista de projetos em uma única atualização no DOM via DocumentFragment.
 */
export function renderProjects(container, projectList) {
  if (!container || !Array.isArray(projectList)) {
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const project of projectList) {
    fragment.appendChild(createProjectCard(project));
  }

  container.replaceChildren(fragment);
}
