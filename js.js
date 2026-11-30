// ===== Всё запускается после построения страницы =====
document.addEventListener('DOMContentLoaded', function () {

    // Бургер-меню
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');

    if (burger && nav) {
        burger.addEventListener('click', function () {
            burger.classList.toggle('active');
            nav.classList.toggle('nav-open');
            burger.setAttribute('aria-expanded', nav.classList.contains('nav-open'));
        });

        // Закрывать меню при клике на пункт
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                burger.classList.remove('active');
                nav.classList.remove('nav-open');
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Плавное появление карточек при скролле
    const revealItems = document.querySelectorAll('.card, .build-card, .sig-card, .stat-card');

    if (revealItems.length) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach(function (item) {
            item.classList.add('reveal');
            observer.observe(item);
        });
    }
});
