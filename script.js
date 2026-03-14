const barberTrack = document.getElementById('barberTrack');
let barberSlides = [];
let barberRealCount = 0;
let barberCurrent = 1;
let barberAnimating = false;

function initBarberSlider() {
    if (!barberTrack) return;
    const originals = Array.from(barberTrack.querySelectorAll('img'));
    if (!originals.length) return;

    barberRealCount = originals.length;

    const firstClone = originals[0].cloneNode(true);
    const lastClone = originals[originals.length - 1].cloneNode(true);
    firstClone.classList.add('clone');
    lastClone.classList.add('clone');

    barberTrack.insertBefore(lastClone, originals[0]);
    barberTrack.appendChild(firstClone);

    barberSlides = Array.from(barberTrack.querySelectorAll('img'));
    barberCurrent = 1;

    setBarberPosition(false);
}

function setBarberPosition(withAnimation = true) {
    if (!barberSlides.length) return;
    const slider = document.querySelector('.about-slider');
    if (!slider) return;

    if (withAnimation) {
        barberTrack.style.transition = 'transform 0.6s cubic-bezier(0.68,-0.55,0.265,1.55)';
    } else {
        barberTrack.style.transition = 'none';
    }

    const slide = barberSlides[barberCurrent];
    const centerOffset = slide.offsetLeft + slide.offsetWidth / 2 - slider.clientWidth / 2;
    barberTrack.style.transform = `translateX(-${centerOffset}px)`;
}

function moveBarber(dir) {
    if (!barberSlides.length || barberAnimating) return;
    barberAnimating = true;
    barberCurrent += dir;
    setBarberPosition(true);
}

if (barberTrack) {
    barberTrack.addEventListener('transitionend', () => {
        if (!barberSlides.length) return;
        if (barberSlides[barberCurrent].classList.contains('clone')) {
            if (barberCurrent === 0) {
                barberCurrent = barberRealCount;
            } else if (barberCurrent === barberSlides.length - 1) {
                barberCurrent = 1;
            }
            setBarberPosition(false);
        }
        barberAnimating = false;
    });
}

const cosmeticTrack = document.getElementById('cosmeticTrack');
const progressBar = document.getElementById('progressBar');
let cosmeticSlides = [];
let cosmeticRealCount = 0;
let cosmeticIndex = 1;
let cosmeticAnimating = false;

function initCosmeticSlider() {
    if (!cosmeticTrack) return;

    const originals = Array.from(cosmeticTrack.querySelectorAll('img'));
    if (!originals.length) return;

    cosmeticRealCount = originals.length;

    const firstClone = originals[0].cloneNode(true);
    const lastClone = originals[originals.length - 1].cloneNode(true);
    firstClone.classList.add('clone');
    lastClone.classList.add('clone');

    cosmeticTrack.insertBefore(lastClone, originals[0]);
    cosmeticTrack.appendChild(firstClone);

    cosmeticSlides = Array.from(cosmeticTrack.querySelectorAll('img'));
    cosmeticIndex = 1;

    setCosmeticPosition(false);
    updateCosmeticProgress();
}

function setCosmeticPosition(withAnimation = true) {
    if (!cosmeticSlides.length) return;
    const slider = document.querySelector('.about-bottom');
    if (!slider) return;

    if (withAnimation) {
        cosmeticTrack.style.transition = 'transform 0.6s cubic-bezier(0.68,-0.55,0.265,1.55)';
    } else {
        cosmeticTrack.style.transition = 'none';
    }

    const slide = cosmeticSlides[cosmeticIndex];

    if (window.innerWidth <= 768) {
        const offset = slide.offsetLeft;
        cosmeticTrack.style.transform = `translateX(-${offset}px)`;
    } else {
        const centerOffset = slide.offsetLeft + slide.offsetWidth / 2 - slider.clientWidth / 2;
        cosmeticTrack.style.transform = `translateX(-${centerOffset}px)`;
    }
}

function updateCosmeticProgress() {
    if (!cosmeticRealCount) return;
    let logicalIndex = cosmeticIndex - 1;
    if (logicalIndex < 0) logicalIndex = cosmeticRealCount - 1;
    if (logicalIndex >= cosmeticRealCount) logicalIndex = 0;

    const widthPercent = ((logicalIndex + 1) / cosmeticRealCount) * 100;
    progressBar.style.width = widthPercent + '%';
}

function moveCosmetic(dir) {
    if (!cosmeticSlides.length || cosmeticAnimating) return;
    cosmeticAnimating = true;
    cosmeticIndex += dir;
    setCosmeticPosition(true);
}

if (cosmeticTrack) {
    cosmeticTrack.addEventListener('transitionend', () => {
        if (!cosmeticSlides.length) return;
        if (cosmeticSlides[cosmeticIndex].classList.contains('clone')) {
            if (cosmeticIndex === 0) {
                cosmeticIndex = cosmeticRealCount;
            } else if (cosmeticIndex === cosmeticSlides.length - 1) {
                cosmeticIndex = 1;
            }
            setCosmeticPosition(false);
        }
        cosmeticAnimating = false;
        updateCosmeticProgress();
    });
}

const servicesTrack = document.getElementById('servicesTrack');
const servicesProgress = document.getElementById('servicesProgress');
let servicesSlides = [];
let serviceRealCount = 0;
let currentServiceIndex = 1;
let servicesAnimating = false;

function initServicesSlider() {
    if (!servicesTrack) return;
    const originals = Array.from(servicesTrack.querySelectorAll('img'));
    if (!originals.length) return;

    serviceRealCount = originals.length;

    const firstClone = originals[0].cloneNode(true);
    const lastClone = originals[originals.length - 1].cloneNode(true);
    firstClone.classList.add('clone');
    lastClone.classList.add('clone');

    servicesTrack.insertBefore(lastClone, originals[0]);
    servicesTrack.appendChild(firstClone);

    servicesSlides = Array.from(servicesTrack.querySelectorAll('img'));
    currentServiceIndex = 1;

    setServicePosition(false);
    updateServicesProgress();
}

function setServicePosition(withAnimation = true) {
    if (!servicesSlides.length) return;
    const slider = document.querySelector('.services-slider');
    if (!slider) return;

    if (withAnimation) {
        servicesTrack.style.transition = 'transform 0.7s cubic-bezier(0.68,-0.55,0.265,1.55)';
    } else {
        servicesTrack.style.transition = 'none';
    }

    const slide = servicesSlides[currentServiceIndex];

    if (window.innerWidth <= 768) {
        const offset = slide.offsetLeft;
        servicesTrack.style.transform = `translateX(-${offset}px)`;
    } else {
        const centerOffset = slide.offsetLeft + slide.offsetWidth / 2 - slider.clientWidth / 2;
        servicesTrack.style.transform = `translateX(-${centerOffset}px)`;
    }
}

function updateServicesProgress() {
    if (!serviceRealCount) return;
    let logicalIndex = currentServiceIndex - 1;
    if (logicalIndex < 0) logicalIndex = serviceRealCount - 1;
    if (logicalIndex >= serviceRealCount) logicalIndex = 0;
    const widthPercent = ((logicalIndex + 1) / serviceRealCount) * 100;
    servicesProgress.style.width = widthPercent + '%';
}

function moveService(dir) {
    if (!servicesSlides.length || servicesAnimating) return;
    servicesAnimating = true;
    currentServiceIndex += dir;
    setServicePosition(true);
}

if (servicesTrack) {
    servicesTrack.addEventListener('transitionend', () => {
        if (!servicesSlides.length) return;
        if (servicesSlides[currentServiceIndex].classList.contains('clone')) {
            if (currentServiceIndex === 0) {
                currentServiceIndex = serviceRealCount;
            } else if (currentServiceIndex === servicesSlides.length - 1) {
                currentServiceIndex = 1;
            }
            setServicePosition(false);
        }
        servicesAnimating = false;
        updateServicesProgress();
    });
}

window.addEventListener('resize', () => {
    setBarberPosition(false);
    setCosmeticPosition(false);
    setServicePosition(false);
});

initBarberSlider();
initCosmeticSlider();
initServicesSlider();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && document.querySelector(targetId)) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
            window.scrollTo({
                top: offsetTop - 90,
                behavior: 'smooth'
            });
        }
    });
});

const burger = document.querySelector('.burger');
const mobileNav = document.querySelector('.mobile-nav');
const menuOverlay = document.querySelector('.menu-overlay');

function closeMenu() {
    burger.classList.remove('active');
    mobileNav.classList.remove('open');
    menuOverlay.classList.remove('visible');
    document.body.classList.remove('menu-open');
}

if (burger && mobileNav && menuOverlay) {
    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !mobileNav.classList.contains('open');
        burger.classList.toggle('active', willOpen);
        mobileNav.classList.toggle('open', willOpen);
        menuOverlay.classList.toggle('visible', willOpen);
        document.body.classList.toggle('menu-open', willOpen);
    });

    menuOverlay.addEventListener('click', () => {
        closeMenu();
    });

    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    const mobileLangButtons = mobileNav.querySelectorAll('.lang-switch button');
    mobileLangButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            closeMenu();
        });
    });

    document.addEventListener('click', (e) => {
        if (
            mobileNav.classList.contains('open') &&
            !mobileNav.contains(e.target) &&
            !burger.contains(e.target)
        ) {
            closeMenu();
        }
    });
}

// Language handling
let currentLang = localStorage.getItem('cult_lang') || 'ru';

function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('cult_lang', lang);
    document.documentElement.lang = lang;
    const t = translations[lang];

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t && t[key]) {
            if (t[key].includes('<')) {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    // Update buttons active state
    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Update desktop label
    const langLabel = document.querySelector('.lang-label');
    if (langLabel) {
        langLabel.textContent = lang.toUpperCase();
    }

    // Update reviews if loaded
    if (typeof cultRenderReview === 'function') {
        cultRenderReview();
    }

    // Update reviews summary if loaded
    if (typeof updateReviewsSummary === 'function') {
        updateReviewsSummary();
    }
}

const langDesktop = document.querySelector('.lang-desktop');
if (langDesktop) {
    const langToggle = langDesktop.querySelector('.lang-desktop-toggle');

    langToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = langDesktop.classList.contains('open');
        langDesktop.classList.toggle('open', !isOpen);
        langToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    document.addEventListener('click', (e) => {
        if (!langDesktop.contains(e.target)) {
            langDesktop.classList.remove('open');
            langToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Initialize language buttons
document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const lang = btn.getAttribute('data-lang');
        updateLanguage(lang);

        // Close menus
        if (typeof closeMenu === 'function') closeMenu();
        if (langDesktop) {
            langDesktop.classList.remove('open');
            const langToggle = langDesktop.querySelector('.lang-desktop-toggle');
            if (langToggle) langToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

// Set initial language on load
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage(currentLang);
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxBackdrop = lightbox.querySelector('.lightbox-backdrop');
const lightboxClose = lightbox.querySelector('.lightbox-close');
const galleryItems = document.querySelectorAll('.gallery-item');

function openLightbox(imgUrl) {
    lightboxImg.src = imgUrl;
    lightbox.classList.add('visible');
    document.body.classList.add('menu-open');
}

function closeLightbox() {
    lightbox.classList.remove('visible');
    document.body.classList.remove('menu-open');
    lightboxImg.src = '';
}

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const bg = item.style.backgroundImage || window.getComputedStyle(item).backgroundImage;
        const match = bg && bg.match(/url\(["']?(.*?)["']?\)/);
        if (match && match[1]) {
            openLightbox(match[1]);
        }
    });
});

lightboxBackdrop.addEventListener('click', closeLightbox);
lightboxClose.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('visible')) {
        closeLightbox();
    }
});
let cultReviews = [];
let cultCurrentReview = 0;

function cultFormatDate(iso) {
    if (!iso) return "";
    try {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return "";
        const dd = String(d.getDate()).padStart(2, "0");
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const yyyy = d.getFullYear();
        return dd + "." + mm + "." + yyyy;
    } catch {
        return "";
    }
}

function cultRenderReview() {
    const authorEl = document.getElementById("reviews-author");
    const ratingEl = document.getElementById("reviews-rating");
    const textEl = document.getElementById("reviews-text");
    const dateEl = document.getElementById("reviews-date");
    const counterEl = document.getElementById("reviews-counter");
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");

    const t = translations[currentLang];

    if (!cultReviews.length) {
        authorEl.textContent = t.reviews_empty;
        ratingEl.textContent = "";
        textEl.textContent = "";
        dateEl.textContent = "";
        counterEl.textContent = "0 / 0";
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
    }

    const r = cultReviews[cultCurrentReview];

    let guestName = "Гость";
    if (currentLang === 'en') guestName = "Guest";
    if (currentLang === 'uz') guestName = "Mehmon";

    authorEl.textContent = r.author || guestName;
    ratingEl.textContent = "★".repeat(r.rating || 5);
    textEl.innerHTML = (r.text || "")
        .trim()
        .replace(/\n{2,}/g, "\n\n")
        .replace(/\n/g, "<br>");
    let dateUnknown = "Дата не указана";
    if (currentLang === 'en') dateUnknown = "Date not specified";
    if (currentLang === 'uz') dateUnknown = "Sana ko'rsatilmagan";

    dateEl.textContent = cultFormatDate(r.updatedTime) || dateUnknown;
    counterEl.textContent = cultCurrentReview + 1 + " / " + cultReviews.length;

    prevBtn.disabled = cultCurrentReview === 0;
    nextBtn.disabled = cultCurrentReview === cultReviews.length - 1;

    textEl.scrollTop = 0;
}

function cultChangeReview(dir) {
    if (!cultReviews.length) return;

    const newIndex = cultCurrentReview + dir;
    if (newIndex < 0 || newIndex >= cultReviews.length) return;

    const card = document.querySelector(".reviews-card");
    if (!card) {
        cultCurrentReview = newIndex;
        cultRenderReview();
        return;
    }

    card.classList.remove("review-anim-next", "review-anim-prev");
    void card.offsetWidth;

    const animClass = dir > 0 ? "review-anim-next" : "review-anim-prev";

    cultCurrentReview = newIndex;
    cultRenderReview();

    card.classList.add(animClass);
    card.addEventListener(
        "animationend",
        function handler() {
            card.removeEventListener("animationend", handler);
            card.classList.remove(animClass);
        }
    );
}

async function cultInitReviews() {
    const statusEl = document.getElementById("reviews-status");
    const summaryEl = document.getElementById("reviews-summary");
    const t = translations[currentLang];

    try {
        const res = await fetch("assets/yandex-reviews.json", { cache: "no-store" });
        if (!res.ok) {
            throw new Error("HTTP " + res.status);
        }

        const data = await res.json();
        const rawReviews =
            data && data.data && Array.isArray(data.data.reviews)
                ? data.data.reviews
                : [];

        cultReviews = rawReviews
            .map((r) => ({
                author: r.author && r.author.name,
                rating: r.rating || 5,
                text: r.text || "",
                updatedTime: r.updatedTime || ""
            }))
            .filter((r) => r.text && r.text.trim().length > 0);

        if (!cultReviews.length) {
            summaryEl.textContent = t.reviews_empty;
            statusEl.textContent = "";
            cultRenderReview();
            return;
        }

        updateReviewsSummary();
        statusEl.textContent = "";

        cultCurrentReview = 0;
        cultRenderReview();
    } catch (e) {
        console.error(e);
        summaryEl.textContent = t.reviews_error;
        statusEl.textContent = "";
    }
}

function updateReviewsSummary() {
    const summaryEl = document.getElementById("reviews-summary");
    if (!cultReviews.length) return;

    const avg =
        cultReviews.reduce((sum, r) => sum + (r.rating || 5), 0) /
        cultReviews.length;
    const rounded = Math.round(avg * 10) / 10;

    if (currentLang === 'ru') {
        summaryEl.textContent = "Рейтинг " + rounded + " из 5 · " + cultReviews.length + " отзывов";
    } else if (currentLang === 'uz') {
        summaryEl.textContent = "Reyting 5 dan " + rounded + " · " + cultReviews.length + " sharh";
    } else {
        summaryEl.textContent = "Rating " + rounded + " out of 5 · " + cultReviews.length + " reviews";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => {
            cultChangeReview(-1);
        });

        nextBtn.addEventListener("click", () => {
            cultChangeReview(1);
        });
    }

    const card = document.querySelector(".reviews-card");
    if (card) {
        let touchStartX = 0;
        let touchStartY = 0;
        let moved = false;

        card.addEventListener(
            "touchstart",
            (e) => {
                if (!e.touches || e.touches.length !== 1) return;
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                moved = false;
            },
            { passive: true }
        );

        card.addEventListener(
            "touchmove",
            (e) => {
                if (!e.touches || e.touches.length !== 1) return;
                const dx = e.touches[0].clientX - touchStartX;
                const dy = e.touches[0].clientY - touchStartY;
                if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
                    moved = true;
                }
            },
            { passive: true }
        );

        card.addEventListener("touchend", (e) => {
            if (!moved) return;
            if (!e.changedTouches || !e.changedTouches.length) return;

            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;

            if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;

            if (dx < 0) {
                cultChangeReview(1);
            } else {
                cultChangeReview(-1);
            }
        });
    }

    cultInitReviews();
});
