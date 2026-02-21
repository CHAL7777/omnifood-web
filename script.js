const sectionHeroEl = document.querySelector(".section-hero");
const yearEl = document.querySelector(".year");
const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

if (window.smoothscroll && typeof window.smoothscroll.polyfill === "function") {
    window.smoothscroll.polyfill();
}

const setMobileNavState = function(isOpen) {
    if (!headerEl || !btnNavEl) return;
    headerEl.classList.toggle("nav-open", isOpen);
    btnNavEl.setAttribute("aria-expanded", String(isOpen));
};

if (sectionHeroEl) {
    const obs = new IntersectionObserver(function(entries) {
        const ent = entries[0];
        document.body.classList.toggle("sticky", !ent.isIntersecting);
    }, {
        root: null,
        threshold: 0,
        rootMargin: "-80px",
    });

    obs.observe(sectionHeroEl);
}

if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

if (btnNavEl && headerEl) {
    btnNavEl.addEventListener("click", function() {
        const isOpen = !headerEl.classList.contains("nav-open");
        setMobileNavState(isOpen);
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") setMobileNavState(false);
});

const allLinks = document.querySelectorAll("a[href]");
allLinks.forEach(function(link) {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    link.addEventListener("click", function(e) {
        if (href === "#") {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }

        if (href !== "#") {
            const sectionEl = document.querySelector(href);
            if (!sectionEl) return;

            e.preventDefault();
            sectionEl.scrollIntoView({ behavior: "smooth" });
        }

        if (link.classList.contains("main-nav-link")) {
            setMobileNavState(false);
        }
    });
});

function checkFlexGap() {
    const flex = document.createElement("div");
    flex.style.display = "flex";
    flex.style.flexDirection = "column";
    flex.style.rowGap = "1px";

    flex.appendChild(document.createElement("div"));
    flex.appendChild(document.createElement("div"));

    document.body.appendChild(flex);
    const isSupported = flex.scrollHeight === 1;
    flex.parentNode.removeChild(flex);

    if (!isSupported) document.body.classList.add("no-flexbox-gap");
}

checkFlexGap();
