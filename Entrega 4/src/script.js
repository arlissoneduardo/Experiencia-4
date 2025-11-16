document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Função para aplicar o tema
    function applyTheme(theme) {
        body.className = theme;
        themeToggle.setAttribute('aria-label', 
            theme === 'theme-light' ? 'Alternar para Modo Escuro' : 'Alternar para Modo Claro');
        themeToggle.textContent = theme === 'theme-light' ? '☀️ Modo Escuro' : '🌙 Modo Claro';
        localStorage.setItem('user-theme', theme);
    }

    // Carrega o tema do usuário (ou padrão)
    const storedTheme = localStorage.getItem('user-theme') || 'theme-light';
    applyTheme(storedTheme);

    // Listener para o botão de alternância
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.className;
        let newTheme;
        
        if (currentTheme === 'theme-light') {
            newTheme = 'theme-dark';
        } else if (currentTheme === 'theme-dark') {
            newTheme = 'theme-high-contrast';
        } else {
            newTheme = 'theme-light';
        }
        
        applyTheme(newTheme);
    });

    // Demonstração: Navegação por Teclado em um componente customizado
    // Neste exemplo simples, usamos HTML nativo, mas para um dropdown customizado:
    // Você usaria keydown listeners (Enter, Spacebar, Arrow keys) 
    // e aria-expanded/aria-controls para leitores de tela.
});