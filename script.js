const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

navToggle.addEventListener('click', ()=> {
    nav.classList.toggle('visible');

    navToggle.classList.toggle('open');

    const isExpanded = nav.classList.contains('visible');
    navToggle.setAttribute('aria-expanded', isExpanded);

    if (isExpanded) {
        navToggle.setAttribute('aria-labrl', 'Cerrar Menu');
    } else {
        navToggle.setAttribute('aria-label', 'Abrir Menu');
    }
})