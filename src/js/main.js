/**
 * main.js
 * Ponto de entrada da aplicação (ES Module).
 * Orquestra tema, renderização dos projetos, menu mobile,
 * cópia do e-mail e ano dinâmico do rodapé.
 */

import { initTheme } from './theme.js';
import { projects } from '../data/projects.js';
import { renderProjects } from './renderProjects.js';

/**
 * Controla abertura e fechamento do menu de navegação em telas pequenas,
 * garantindo acessibilidade via aria-expanded e fechamento por Escape ou clique fora.
 */
function initMobileMenu(toggleButton, navElement, headerElement) {
  if (!toggleButton || !navElement || !headerElement) {
    return;
  }

  const closeMenu = () => {
    navElement.classList.remove('site-nav--open');
    toggleButton.setAttribute('aria-expanded', 'false');
    toggleButton.setAttribute('aria-label', 'Abrir menu de navegação');
  };

  const openMenu = () => {
    navElement.classList.add('site-nav--open');
    toggleButton.setAttribute('aria-expanded', 'true');
    toggleButton.setAttribute('aria-label', 'Fechar menu de navegação');
  };

  toggleButton.addEventListener('click', () => {
    const isOpen = navElement.classList.contains('site-nav--open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Fecha o menu ao selecionar qualquer link ou botão interno no mobile
  navElement.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  // Fecha ao clicar fora do cabeçalho
  document.addEventListener('click', (event) => {
    if (!headerElement.contains(event.target)) {
      closeMenu();
    }
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  // Garante estado limpo caso a janela seja redimensionada para desktop
  window.matchMedia('(min-width: 769px)').addEventListener('change', (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
}

/**
 * Copia o endereço de e-mail para a área de transferência e exibe
 * feedback visual temporário ao usuário.
 */
function initCopyEmail(copyButton, feedbackElement) {
  if (!copyButton || !feedbackElement) {
    return;
  }

  let resetTimerId = null;

  const showFeedback = () => {
    feedbackElement.textContent = 'E-mail copiado!';
    copyButton.classList.add('btn--copied');

    if (resetTimerId) {
      window.clearTimeout(resetTimerId);
    }

    resetTimerId = window.setTimeout(() => {
      feedbackElement.textContent = '';
      copyButton.classList.remove('btn--copied');
      resetTimerId = null;
    }, 2400);
  };

  copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.email;
    if (!email) {
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      showFeedback();
    } catch {
      // Fallback caso navigator.clipboard não esteja disponível no ambiente
      const tempInput = document.createElement('textarea');
      tempInput.value = email;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'absolute';
      tempInput.style.left = '-9999px';
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      showFeedback();
    }
  });
}

/**
 * Preenche o ano atual no rodapé automaticamente.
 */
function initFooterYear(yearElement) {
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}

/**
 * Inicializa todos os módulos da página.
 */
function init() {
  const themeToggle = document.getElementById('theme-toggle');
  const projectsGrid = document.getElementById('projects-grid');
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  const siteHeader = document.querySelector('.site-header');
  const copyButton = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  const currentYear = document.getElementById('current-year');

  initTheme(themeToggle);
  renderProjects(projectsGrid, projects);
  initMobileMenu(menuToggle, siteNav, siteHeader);
  initCopyEmail(copyButton, copyFeedback);
  initFooterYear(currentYear);
}

init();
