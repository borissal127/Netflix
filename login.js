const helpBtn = document.querySelector('.login-help button');
const helpBtni = document.querySelector('.login-help button i');
const helpMenu = document.querySelector('.help-menu');
helpBtn.addEventListener('click', () => {
    helpBtni.classList.toggle('show');
    helpMenu.classList.toggle('show');
});

const langBtns = document.querySelectorAll('.lang-btn');
const langMenu = document.querySelectorAll('.lang-menu');

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const menu = btn.nextElementSibling;
        menu.classList.toggle("show");
        btn.classList.toggle('active');
    });
});

document.addEventListener('click', (e) => {
    if(!e.target.closest('.lang')){
        document.querySelectorAll('.lang-menu').forEach(menu => {
            menu.classList.remove('show');
        });
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    }
});