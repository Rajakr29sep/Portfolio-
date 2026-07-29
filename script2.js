// =======================================================
// PORTFOLIO SCRIPT
// Raja Kumar
// =======================================================

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// =======================================================
// HELPERS
// =======================================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function exists(selector) {
    return document.querySelector(selector) !== null;
}

// =======================================================
// CUSTOM CURSOR
// =======================================================

function initCursor() {

    const cursor = $("#cursor");

    if (!cursor) return;

    window.addEventListener("mousemove", (e) => {

        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: "power2.out"
        });

    });

    window.addEventListener("mousedown", () => {

        gsap.to(cursor, {
            scale: 1.8,
            duration: .15
        });

    });

    window.addEventListener("mouseup", () => {

        gsap.to(cursor, {
            scale: 1,
            duration: .25,
            ease: "power2.out"
        });

    });

}

// =======================================================
// HERO TEXT
// =======================================================

function splitText(selector) {

    const element = $(selector);

    if (!element) return;

    const text = element.textContent;

    element.innerHTML = "";

    [...text].forEach(letter => {

        const span = document.createElement("span");

        span.innerHTML = letter === " " ? "&nbsp;" : letter;

        element.appendChild(span);

    });

}

function initHero() {

    if (!exists(".intro")) return;

    splitText(".intro");
    splitText(".my-name");

    const tl = gsap.timeline();

    tl.from(".intro span", {

        y: 120,
        opacity: 0,
        stagger: 0.04,
        duration: .8,
        ease: "power4.out"

    });

    tl.from(".my-name span", {

        y: 120,
        opacity: 0,
        stagger: 0.05,
        duration: .8,
        ease: "power4.out"

    }, "-=.45");

    tl.from(".username", {

        x: -60,
        opacity: 0,
        duration: .6

    });

    tl.from(".profession", {

        x: 60,
        opacity: 0,
        duration: .6

    }, "-=.5");

}


// =======================================================
// SOCIAL ICONS
// =======================================================

function initSocialIcons() {

    if (!exists(".social-icons")) return;

    gsap.set(".social-icons a", {

        transformPerspective: 1000,
        transformStyle: "preserve-3d"

    });

    gsap.from(".social-icons a", {

        scale: 0,
        rotation: 360,
        y: 80,
        opacity: 0,
        stagger: .18,
        duration: 1,
        ease: "back.out(1.8)"

    });

}

// =======================================================
// BUTTONS
// =======================================================

function initButtons() {

    gsap.from(".explore", {

        opacity: 0,
        y: 60,
        delay: 1.2,
        duration: .8

    });

    const explore = $(".explore button");

    if (explore) {

        explore.addEventListener("click", () => {

            gsap.to(window, {

                duration: 1.8,
                scrollTo: ".page",
                ease: "power2.inOut"

            });

        });

    }

}

// =======================================================
// STRING
// =======================================================

function initString() {

    const svg = $(".string-container svg");
    const path = $("#string");

    if (!svg || !path) return;

    const START = 10;
    const END = 1490;
    const BASE = 80;

    svg.addEventListener("mousemove", (e) => {

        const rect = svg.getBoundingClientRect();

        let x = ((e.clientX - rect.left) / rect.width) * 1500;
        let y = ((e.clientY - rect.top) / rect.height) * 160;

        x = gsap.utils.clamp(300, 1200, x);
        y = gsap.utils.clamp(-80, 220, y);

        gsap.to(path, {

            attr: {
                d: `M ${START} ${BASE} Q ${x} ${y} ${END} ${BASE}`
            },

            duration: .12,
            ease: "power3.out"

        });

    });

    svg.addEventListener("mouseleave", () => {

        gsap.to(path, {

            attr: {
                d: `M ${START} ${BASE} Q 750 ${BASE} ${END} ${BASE}`
            },

            duration: 2,
            ease: "elastic.out(1,0.2)"

        });

    });

}

// =======================================================
// MARQUEE
// =======================================================

function initMarquee() {

    if (!exists(".track")) return;

    let x = 0;
    let speed = -.05;
    let target = -.05;

    gsap.ticker.add(() => {

        speed += (target - speed) * .08;

        x += speed;

        if (x <= -50) x += 50;
        if (x >= 0) x -= 50;

        gsap.set(".track", {

            xPercent: x

        });

    });

    window.addEventListener("wheel", e => {

        target = e.deltaY > 0 ? -.35 : .35;

    });

}


// =======================================================
// SKILLS SECTION
// =======================================================

function initSkills() {

    if (!exists(".skills-section")) return;

    gsap.from(".section-title", {

        scrollTrigger: {
            trigger: ".skills-section",
            start: "top 80%"
        },

        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power4.out"

    });

    gsap.utils.toArray(".skill-category").forEach((category, index) => {

        gsap.from(category, {

            scrollTrigger: {
                trigger: category,
                start: "top 85%"
            },

            opacity: 0,
            y: 100,
            rotateX: 30,
            scale: .9,
            duration: 1,
            delay: index * .08,
            ease: "back.out(1.6)"

        });

    });

    gsap.to(".skill-category", {

        y: -35,

        ease: "none",

        stagger: .15,

        scrollTrigger: {

            trigger: ".skills-section",

            start: "top center",

            end: "bottom top",

            scrub: 1

        }

    });

    document.querySelectorAll(".skill-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            gsap.to(card, {

                scale: 1.12,

                rotateY: 10,

                duration: .3,

                ease: "power2.out"

            });

        });

        card.addEventListener("mouseleave", () => {

            gsap.to(card, {

                scale: 1,

                rotateY: 0,

                duration: .5,

                ease: "elastic.out(1,0.5)"

            });

        });

    });

}



// =======================================================
// PROJECT SECTION
// =======================================================

function initProjects() {

    if (!exists(".project-card")) return;

    gsap.from(".project-card", {

        scrollTrigger: {

            trigger: ".project-card",

            start: "top 80%"

        },

        opacity: 0,

        y: 120,

        duration: 1.2,

        ease: "power4.out"

    });

    gsap.from(".project-header img", {

        scrollTrigger: {

            trigger: ".project-card",

            start: "top 80%"

        },

        scale: 0,

        rotation: 360,

        duration: 1,

        ease: "back.out(1.8)"

    });

    gsap.from(".project-description li", {

        scrollTrigger: {

            trigger: ".project-description",

            start: "top 80%"

        },

        opacity: 0,

        x: -40,

        stagger: .08,

        duration: .45

    });

    gsap.from(".tech-stack span", {

        scrollTrigger: {

            trigger: ".tech-stack",

            start: "top 90%"

        },

        opacity: 0,

        scale: .5,

        y: 30,

        stagger: .08,

        duration: .4,

        ease: "back.out(1.7)"

    });

    gsap.to(".project-header img", {

        y: -10,

        repeat: -1,

        yoyo: true,

        duration: 2,

        ease: "sine.inOut"

    });

}



// =======================================================
// EDUCATION
// =======================================================

function initEducation() {

    if (!exists(".education-card")) return;

    gsap.from(".education-card", {

        scrollTrigger: {

            trigger: ".education-card",

            start: "top 80%"

        },

        opacity: 0,

        y: 120,

        duration: 1.2,

        ease: "power4.out"

    });

    gsap.from(".education-header img", {

        scrollTrigger: {

            trigger: ".education-card",

            start: "top 80%"

        },

        rotation: 360,

        scale: 0,

        duration: 1,

        ease: "back.out(1.8)"

    });

    gsap.from(".education-header div", {

        scrollTrigger: {

            trigger: ".education-card",

            start: "top 80%"

        },

        opacity: 0,

        x: 80,

        duration: .8

    });

    gsap.from(".education-description li", {

        scrollTrigger: {

            trigger: ".education-description",

            start: "top 80%"

        },

        opacity: 0,

        x: -40,

        stagger: .1,

        duration: .45

    });

    gsap.from(".education-tags span", {

        scrollTrigger: {

            trigger: ".education-tags",

            start: "top 90%"

        },

        opacity: 0,

        scale: .5,

        y: 30,

        stagger: .08,

        duration: .4,

        ease: "back.out(1.8)"

    });

    gsap.to(".education-header img", {

        y: -10,

        repeat: -1,

        yoyo: true,

        duration: 2,

        ease: "sine.inOut"

    });

}



// =======================================================
// CERTIFICATES
// =======================================================

function initCertificates() {

    if (!exists(".certificate-card")) return;

    gsap.from(".certificate-card", {

        scrollTrigger: {

            trigger: ".certification-grid",

            start: "top 80%"

        },

        opacity: 0,

        y: 80,

        stagger: .15,

        duration: .9,

        ease: "power3.out"

    });

    gsap.to(".certificate-card img", {

        y: -8,

        repeat: -1,

        yoyo: true,

        stagger: .12,

        duration: 2,

        ease: "sine.inOut"

    });

}



// =======================================================
// FOOTER
// =======================================================

function initFooter() {

    if (!exists(".footer")) return;

    gsap.from(".footer h2", {

        scrollTrigger: {

            trigger: ".footer",

            start: "top 85%"

        },

        y: 50,

        opacity: 0,

        duration: 1

    });

    gsap.from(".footer .social-icons a", {

        scrollTrigger: {

            trigger: ".footer",

            start: "top 85%"

        },

        scale: 0,

        opacity: 0,

        stagger: .12,

        duration: .6,

        ease: "back.out(1.7)"

    });

    gsap.from(".footer strong", {

        scrollTrigger: {

            trigger: ".footer",

            start: "top 90%"

        },

        opacity: 0,

        y: 40,

        duration: 1

    });

    gsap.from(".copyright", {

        scrollTrigger: {

            trigger: ".copyright",

            start: "top 95%"

        },

        opacity: 0,

        duration: 1

    });

}


// =======================================================
// STATS COUNTER
// =======================================================

function initCounters() {

    if (!exists(".counter")) return;

    document.querySelectorAll(".counter").forEach(counter => {

        const target = counter.dataset.target;

        if (!target) return;

        const endValue = parseFloat(target);
        const decimal = target.includes(".");

        gsap.fromTo(counter,

            {
                innerText: 0
            },

            {

                innerText: endValue,

                duration: 2,

                ease: "power2.out",

                snap: {
                    innerText: decimal ? 0.01 : 1
                },

                scrollTrigger: {

                    trigger: counter,

                    start: "top 85%",

                    once: true

                },

                onUpdate() {

                    let value = parseFloat(counter.innerText);

                    if (decimal) {

                        counter.innerText = value.toFixed(2);

                    }

                    else {

                        value = Math.floor(value);

                        if (endValue >= 100) {

                            counter.innerText = value + "+";

                        }

                        else {

                            counter.innerText = value;

                        }

                    }

                }

            });

    });

}



// =======================================================
// FLOATING STAT CARDS
// =======================================================

function initStatCards() {

    if (!exists(".stat-card")) return;

    gsap.to(".stat-card", {

        y: -10,

        repeat: -1,

        yoyo: true,

        duration: 2,

        stagger: .2,

        ease: "sine.inOut"

    });

    document.querySelectorAll(".stat-card").forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const rotateY = (x - rect.width / 2) / 18;

            const rotateX = (rect.height / 2 - y) / 18;

            gsap.to(card, {

                rotateX,

                rotateY,

                transformPerspective: 1000,

                duration: .3,

                ease: "power2.out"

            });

        });

        card.addEventListener("mouseleave", () => {

            gsap.to(card, {

                rotateX: 0,

                rotateY: 0,

                duration: .45,

                ease: "power3.out"

            });

        });

    });

}



// =======================================================
// GLOBAL FADE UP
// =======================================================

function initRevealAnimation() {

    const elements = gsap.utils.toArray(

        ".experience-card, .certificate-card, .project-card, .education-card"

    );

    elements.forEach(element => {

        gsap.from(element, {

            scrollTrigger: {

                trigger: element,

                start: "top 85%",

                once: true

            },

            opacity: 0,

            y: 80,

            duration: 1,

            ease: "power4.out"

        });

    });

}



// =======================================================
// SMOOTH HOVER EFFECTS
// =======================================================

function initHoverEffects() {

    document.querySelectorAll("a, button").forEach(item => {

        item.addEventListener("mouseenter", () => {

            gsap.to(item, {

                scale: 1.05,

                duration: .2,

                ease: "power2.out"

            });

        });

        item.addEventListener("mouseleave", () => {

            gsap.to(item, {

                scale: 1,

                duration: .25,

                ease: "power2.out"

            });

        });

    });

}



// =======================================================
// PAGE PARALLAX
// =======================================================

function initParallax() {

    if (window.innerWidth < 992) return;

    document.addEventListener("mousemove", e => {

        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        gsap.to(".banner", {

            x,

            y,

            duration: 1,

            ease: "power3.out"

        });

    });

}



// =======================================================
// REFRESH SCROLLTRIGGER
// =======================================================

function refreshAnimations() {

    ScrollTrigger.refresh();

}



// =======================================================
// INITIALIZATION
// =======================================================

function initPortfolio() {

    initCursor();

    initHero();

    initSocialIcons();

    initButtons();

    initString();

    initMarquee();

    initSkills();

    initProjects();

    initEducation();

    initCertificates();

    initCounters();

    initStatCards();

    initFooter();

    initRevealAnimation();

    initHoverEffects();

    initParallax();

    refreshAnimations();

}



// =======================================================
// DOM READY
// =======================================================

document.addEventListener("DOMContentLoaded", initPortfolio);



// =======================================================
// WINDOW RESIZE
// =======================================================

window.addEventListener("resize", () => {

    ScrollTrigger.refresh();

});



// =======================================================
// PAGE LOAD
// =======================================================

window.addEventListener("load", () => {

    gsap.to("body", {

        opacity: 1,

        duration: .4

    });

});