(() => {
    'use strict';

    /* ===== DARK / LIGHT THEME TOGGLE ===== */
    const themeToggle = document.getElementById('theme-toggle');
    const rootEl = document.documentElement;
    const savedTheme = localStorage.getItem('portfolio-theme');

    if (savedTheme === 'dark') {
        rootEl.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        const syncThemeLabel = () => {
            const isDark = rootEl.getAttribute('data-theme') === 'dark';
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            themeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        };
        syncThemeLabel();

        themeToggle.addEventListener('click', () => {
            const isDark = rootEl.getAttribute('data-theme') === 'dark';
            if (isDark) {
                rootEl.removeAttribute('data-theme');
                localStorage.setItem('portfolio-theme', 'light');
            } else {
                rootEl.setAttribute('data-theme', 'dark');
                localStorage.setItem('portfolio-theme', 'dark');
            }
            syncThemeLabel();
        });
    }

    /* ===== HEADER SCROLL STATE ===== */
    const header = document.getElementById('site-header');
    const onScroll = () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ===== MOBILE NAVIGATION ===== */
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    const closeMenu = () => {
        if (!menuToggle || !navLinks) return;
        menuToggle.classList.remove('open');
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    };

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.classList.toggle('open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ===== ACTIVE NAV LINK ON SCROLL ===== */
    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-link:not(.nav-cta)');

    if ('IntersectionObserver' in window && sections.length && navItems.length) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navItems.forEach((link) => {
                            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: '-38% 0px -52% 0px' }
        );

        sections.forEach((section) => navObserver.observe(section));
    }

    /* ===== SCROLL REVEAL ANIMATIONS ===== */
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    /* ===== PORTFOLIO CATEGORY FILTERS ===== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioCards = Array.from(document.querySelectorAll('.portfolio-card'));

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', String(isActive));
            });

            portfolioCards.forEach((card) => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
                if (match) {
                    card.classList.add('is-visible');
                }
            });
        });
    });

    /* ===== PORTFOLIO LIGHTBOX ===== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTag = document.getElementById('lightbox-tag');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const prevBtn = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
    const nextBtn = lightbox ? lightbox.querySelector('.lightbox-next') : null;

    let visibleCards = [];
    let currentIndex = 0;

    const getVisibleCards = () =>
        portfolioCards.filter((card) => !card.classList.contains('is-hidden'));

    const renderLightbox = (index) => {
        if (!visibleCards.length || !lightboxImg) return;
        currentIndex = (index + visibleCards.length) % visibleCards.length;
        const card = visibleCards[currentIndex];
        const img = card.querySelector('img');
        const tag = card.querySelector('.portfolio-tag');
        const title = card.querySelector('h3');
        const desc = card.querySelector('.portfolio-info p');

        lightboxImg.src = img ? img.getAttribute('src') : '';
        lightboxImg.alt = img ? img.getAttribute('alt') : '';
        if (lightboxTag) lightboxTag.textContent = tag ? tag.textContent : '';
        if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
        if (lightboxDesc) lightboxDesc.textContent = desc ? desc.textContent : '';

        const showNav = visibleCards.length > 1;
        if (prevBtn) prevBtn.style.display = showNav ? 'flex' : 'none';
        if (nextBtn) nextBtn.style.display = showNav ? 'flex' : 'none';
    };

    const openLightbox = (card) => {
        if (!lightbox) return;
        visibleCards = getVisibleCards();
        const idx = visibleCards.indexOf(card);
        if (idx === -1) return;

        renderLightbox(idx);
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    portfolioCards.forEach((card) => {
        card.addEventListener('click', () => openLightbox(card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(card);
            }
        });
    });

    if (lightbox) {
        lightbox.querySelectorAll('[data-close]').forEach((el) => {
            el.addEventListener('click', closeLightbox);
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => renderLightbox(currentIndex - 1));
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => renderLightbox(currentIndex + 1));
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMenu();
                if (lightbox.classList.contains('open')) closeLightbox();
            }
            if (!lightbox.classList.contains('open')) return;
            if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
            if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
        });
    }
})();
