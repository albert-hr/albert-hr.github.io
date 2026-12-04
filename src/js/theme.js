/**
 * theme.js
 * Gerencia a alternância entre tema claro e tema escuro.
 * Respeita a preferência do sistema no primeiro acesso e persiste
 * a escolha explícita do usuário no localStorage.
 */

const STORAGE_KEY = 'portfolio-theme';

/**
 * Retorna 'dark' ou 'light' considerando primeiro o localStorage
 * e, na ausência de escolha salva, a preferência do sistema operacional.
 */
export function getPreferredTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
  } catch {
    // Ignora falhas de acesso ao storage em contextos restritos
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

/**
 * Aplica o tema no atributo data-theme do elemento <html>
 * e sincroniza os atributos de acessibilidade do botão alternador.
 */
function applyTheme(theme, toggleButton) {
  document.documentElement.setAttribute('data-theme', theme);

  if (!toggleButton) {
    return;
  }

  const isDark = theme === 'dark';
  toggleButton.setAttribute('aria-pressed', String(isDark));
  toggleButton.setAttribute(
    'aria-label',
    isDark ? 'Ativar tema claro' : 'Ativar tema escuro'
  );
}

/**
 * Salva a preferência do usuário no localStorage após clique manual.
 */
function saveThemePreference(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Falha silenciosa caso o armazenamento local esteja indisponível
  }
}

/**
 * Inicializa o tema na carga da página e conecta os eventos
 * do botão alternador e de mudança de preferência do sistema.
 */
export function initTheme(toggleButton) {
  const initialTheme = getPreferredTheme();
  applyTheme(initialTheme, toggleButton);

  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      const currentTheme =
        document.documentElement.getAttribute('data-theme') === 'dark'
          ? 'dark'
          : 'light';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

      applyTheme(nextTheme, toggleButton);
      saveThemePreference(nextTheme);
    });
  }

  // Atualiza automaticamente se o usuário mudar o tema do SO e não tiver escolha fixa salva
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) {
        return;
      }
    } catch {
      return;
    }

    applyTheme(event.matches ? 'dark' : 'light', toggleButton);
  });
}
