// Cabeçalho: fundo ao rolar a página
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
toggle.addEventListener('click', () => {
    const open = header.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    });
});

// Animação de entrada dos elementos ao rolar
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(el => observer.observe(el));
} else {
    revealItems.forEach(el => el.classList.add('is-visible'));
}

// Atividades ainda sem link: mostra o botão como indisponível
document.querySelectorAll('a.btn-link').forEach(link => {
    if (!link.getAttribute('href')) {
        link.classList.add('is-unavailable');
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('title', 'Link ainda não disponível');
        link.removeAttribute('target');
        link.addEventListener('click', e => e.preventDefault());
    }
});

// Ano no rodapé
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
