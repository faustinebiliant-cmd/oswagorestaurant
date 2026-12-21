// ============================================================
// Oswago Restaurant - Site: phone menu button and the About Us photo slider (every page)
// ============================================================
// The active menu link is marked in each page's HTML (class="nav-link active"), so no script is needed for it.

(function () {
    'use strict';

    var SLIDE_EVERY_MS = 4000;  // About Us photos change every 4 seconds
    var SWIPE_MIN_PX = 50;      // a finger or mouse must move this far to count as a swipe

    // Phone menu: the three-line button opens and closes the links; a tap on a link or outside closes it
    function initMobileMenu() {
        var button = document.getElementById('hamburgerBtn');
        var links = document.getElementById('navLinks');
        if (!button || !links) return;

        function setOpen(open) {
            button.classList.toggle('active', open);
            links.classList.toggle('active', open);
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        button.addEventListener('click', function () {
            setOpen(!links.classList.contains('active'));
        });
        links.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setOpen(false); });
        });
        document.addEventListener('click', function (event) {
            if (!links.contains(event.target) && !button.contains(event.target)) setOpen(false);
        });
    }

    // About Us slider (home page only): changes by itself, by the dots, or by a swipe; pauses under the mouse
    function initSlider() {
        var slides = document.querySelectorAll('.slider-slide');
        var dots = document.querySelectorAll('.slider-dots .dot');
        var box = document.querySelector('.slider-container');
        if (slides.length === 0 || !box) return;

        var current = 0;
        var timer = null;
        var startX = null;

        function show(index) {
            current = (index + slides.length) % slides.length;
            slides.forEach(function (slide, i) { slide.classList.toggle('active', i === current); });
            dots.forEach(function (dot, i) { dot.classList.toggle('active', i === current); });
        }
        function start() { stop(); timer = setInterval(function () { show(current + 1); }, SLIDE_EVERY_MS); }
        function stop() { if (timer) clearInterval(timer); timer = null; }
        function finishSwipe(endX) {
            if (startX === null) return;
            var moved = startX - endX;
            startX = null;
            if (Math.abs(moved) > SWIPE_MIN_PX) show(moved > 0 ? current + 1 : current - 1);
            start();
        }

        dots.forEach(function (dot, i) {
            dot.addEventListener('click', function () { show(i); start(); });
        });
        box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
        box.addEventListener('touchend', function (e) { finishSwipe(e.changedTouches[0].clientX); }, { passive: true });
        box.addEventListener('mousedown', function (e) { startX = e.clientX; stop(); });
        box.addEventListener('mouseup', function (e) { finishSwipe(e.clientX); });
        box.addEventListener('mouseenter', stop);
        box.addEventListener('mouseleave', function () { startX = null; start(); });

        show(0);
        start();
    }

    document.addEventListener('DOMContentLoaded', function () {
        initMobileMenu();
        initSlider();
    });
})();
