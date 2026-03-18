const langBtns = document.querySelectorAll('.lang-btn');
const langMenu = document.querySelectorAll('.lang-menu');

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const menu = btn.nextElementSibling;
        menu.classList.toggle("show");
        btn.classList.toggle('active');
    });
})

document.addEventListener('click', (e) => {
    if(!e.target.closest('.lang')){
        document.querySelectorAll('.lang-menu').forEach(menu => {
            menu.classList.remove('show');
        });
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    }
})

const loginBtn = document.querySelector('.login button');
loginBtn.addEventListener('click', () => {
    window.location.href = 'login.html';
});

const detailBtn = document.querySelector('.detail');
detailBtn.addEventListener('click', () => {
    window.location.href = 'detail.html';
});

const block = document.querySelectorAll('.rising-content');

block.forEach(block => {
    const prev = block.querySelector('.prev');
    const wrapper = block.querySelector('.slider-wrapper');
    const cardList = block.querySelector('.cardlist');
    const card = block.querySelector('.card');
    const next = block.querySelector('.next');

    let position = 0;
    const cardWidth = card.offsetWidth + 20;
    const visibleWidth = wrapper.offsetWidth;
    const totalWidth = cardList.scrollWidth;

    const maxWidth = totalWidth - visibleWidth

    next.addEventListener('click', () => {
        position += cardWidth;

        if(position > maxWidth){
            position = maxWidth;
        }
        cardList.style.transform = `translateX(-${position}px)`;
        updateButtons();
    });

    prev.addEventListener('click', () => {
        position -= cardWidth;

        if(position < 0){
            position = 0;
        }
        cardList.style.transform = `translateX(-${position}px)`;
        updateButtons();
    })
});