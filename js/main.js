const owl = $('.owl-carousel');
owl.owlCarousel({
    margin: 20,
    center: true,
    loop: true,
    startPosition: 0,
    items: 1,
    responsive: {
        // breakpoint from 0 up
        500: {
            items: 2,
        },
        850: {

            items: 3,
            startPosition: 1,

        },

        1200: {
            items: 3,
            margin: 30,
        },
    },
});

$('.slider_btn--prev').click(function() {
    owl.trigger('prev.owl.carousel');
});

$('.slider_btn--next').click(function() {
    owl.trigger('next.owl.carousel');
});
//Nav icon//
const navBtn = document.querySelector('.nav_toggle');
const nav = document.querySelector('.nav');
const menuIcon = document.querySelector('.menu-icon');

navBtn.onclick = function() {
    nav.classList.toggle('nav--mobile');
    menuIcon.classList.toggle('menu-icon--active');
};