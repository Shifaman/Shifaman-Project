// Script commun à toutes les pages du portfolio.
document.addEventListener('DOMContentLoaded', () => {
    const NAV_DELAY = 800; // Durée de l'animation "slide-up" (voir css/style.css)
    const headerImage = document.querySelector('header img');

    // Apparition progressive des éléments
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('show'));

    // Le logo descend à l'arrivée sur la page
    headerImage.classList.add('fall-in');

    // Le logo remonte avant de changer de page
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', event => {
            // Laisse fonctionner Ctrl+clic, Maj+clic, etc.
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;

            event.preventDefault();
            headerImage.classList.remove('fall-in', 'show');
            headerImage.classList.add('slide-up');
            setTimeout(() => { window.location.href = link.href; }, NAV_DELAY);
        });
    });

    // Au retour arrière du navigateur, le logo redevient visible
    window.addEventListener('pageshow', () => headerImage.classList.remove('slide-up'));
});
