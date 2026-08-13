document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('menu');
    menu.addEventListener('click', () => {
        menu.classList.toggle('menu-active');
    });
});
