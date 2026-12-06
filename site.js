const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');
const drops = document.querySelectorAll('.drop');

toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
});

drops.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) drops.forEach(x => { if (x !== d) x.open = false; });
}));

document.addEventListener('click', e => {
    if (!e.target.closest('.drop')) drops.forEach(d => d.open = false);
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        drops.forEach(d => d.open = false);
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    }
});

