// document.addEventListener("DOMContentLoaded", () => {

//     // =========================================================
//     // ELEMENTS
//     // =========================================================

//     const navbar = document.querySelector(".navbar");
//     const nav = document.querySelector(".navbar__nav");
//     const navLinks = document.querySelector(".navbar__links");
//     const links = document.querySelectorAll(".navbar__link");

//     const logo = document.querySelector(".navbar__logo");
//     const logoMark = document.querySelector(".navbar__logo-mark");

//     const pill = document.querySelector(".navbar__pill");

//     const burger = document.querySelector(".navbar__burger");

//     const cta = document.querySelector(".navbar__cta");



//     // =========================================================
//     // PAGE LOAD ANIMATION
//     // =========================================================

//     const tl = gsap.timeline({
//         defaults: {
//             ease: "power4.out"
//         }
//     });

//     tl.from(navbar, {
//         y: -80,
//         opacity: 0,
//         duration: .8
//     });

//     tl.from(logo, {
//         x: -50,
//         opacity: 0,
//         duration: .6
//     }, "-=.4");

//     tl.from(links, {
//         y: -20,
//         opacity: 0,
//         stagger: .08,
//         duration: .45
//     }, "-=.45");

//     if (cta) {

//         tl.from(cta, {
//             x: 40,
//             opacity: 0,
//             duration: .5
//         }, "-=.45");

//     }



//     // =========================================================
//     // ACTIVE PILL
//     // =========================================================

//     function movePill(target) {

//         if (!pill || !target) return;

//         gsap.killTweensOf(pill);

//         gsap.to(pill, {

//             x: target.offsetLeft,

//             width: target.offsetWidth,

//             duration: .35,

//             ease: "power3.out"

//         });

//     }

//     const activeLink = document.querySelector(".navbar__link.is-active");

//     if (activeLink) {

//         movePill(activeLink);

//     }



//     // =========================================================
//     // LINK EVENTS
//     // =========================================================

//     links.forEach(link => {

//         link.addEventListener("mouseenter", () => {

//             movePill(link);

//         });

//         link.addEventListener("mouseleave", () => {

//             const active = document.querySelector(".navbar__link.is-active");

//             if (active) {

//                 movePill(active);

//             }

//         });

//         link.addEventListener("click", () => {

//             document
//                 .querySelector(".navbar__link.is-active")
//                 ?.classList.remove("is-active");

//             link.classList.add("is-active");

//             movePill(link);

//         });

//     });



//     // =========================================================
//     // LOGO HOVER
//     // =========================================================

//     if (logo) {

//         logo.addEventListener("mouseenter", () => {

//             gsap.to(logoMark, {

//                 rotate: 180,

//                 scale: 1.15,

//                 duration: .4,

//                 ease: "power2.out"

//             });

//         });

//         logo.addEventListener("mouseleave", () => {

//             gsap.to(logoMark, {

//                 rotate: 0,

//                 scale: 1,

//                 duration: .4,

//                 ease: "power2.out"

//             });

//         });

//     }



//     // =========================================================
//     // SCROLL EFFECT
//     // =========================================================

//     let lastScroll = 0;

//     let hidden = false;

//     window.addEventListener("scroll", () => {

//         const current = window.scrollY;

//         // Glass Navbar

//         if (current > 20) {

//             navbar.classList.add("is-scrolled");

//         } else {

//             navbar.classList.remove("is-scrolled");

//         }

//         // Hide / Show

//         if (current > lastScroll && current > 120) {

//             if (!hidden) {

//                 hidden = true;

//                 gsap.to(navbar, {

//                     y: -120,

//                     duration: .35,

//                     ease: "power2.out"

//                 });

//             }

//         } else {

//             if (hidden) {

//                 hidden = false;

//                 gsap.to(navbar, {

//                     y: 0,

//                     duration: .35,

//                     ease: "power2.out"

//                 });

//             }

//         }

//         lastScroll = current;

//     });
//     // =========================================================
//     // MOBILE MENU
//     // =========================================================

//     if (burger && nav) {

//         burger.addEventListener("click", toggleMenu);

//     }

//     function toggleMenu() {

//         const isOpen = nav.classList.contains("show");

//         nav.classList.toggle("show");
//         burger.classList.toggle("active");

//         burger.setAttribute("aria-expanded", String(!isOpen));

//         animateBurger(!isOpen);

//         if (!isOpen) {

//             gsap.fromTo(
//                 ".navbar__links li",
//                 {
//                     opacity: 0,
//                     y: 30
//                 },
//                 {
//                     opacity: 1,
//                     y: 0,
//                     stagger: 0.08,
//                     duration: 0.45,
//                     ease: "power3.out"
//                 }
//             );

//         }

//     }



//     // =========================================================
//     // BURGER ANIMATION
//     // =========================================================

//     function animateBurger(open) {

//         const lines = burger.querySelectorAll(".navbar__burger-line");

//         if (open) {

//             gsap.to(lines[0], {
//                 rotation: 45,
//                 y: 5,
//                 duration: 0.3
//             });

//             gsap.to(lines[1], {
//                 rotation: -45,
//                 y: -5,
//                 duration: 0.3
//             });

//         } else {

//             gsap.to(lines, {
//                 rotation: 0,
//                 y: 0,
//                 duration: 0.3
//             });

//         }

//     }



//     // =========================================================
//     // CLOSE MENU WHEN LINK CLICKED
//     // =========================================================

//     links.forEach(link => {

//         link.addEventListener("click", () => {

//             if (window.innerWidth <= 992) {

//                 nav.classList.remove("show");

//                 burger.classList.remove("active");

//                 burger.setAttribute("aria-expanded", "false");

//                 animateBurger(false);

//             }

//         });

//     });



//     // =========================================================
//     // MAGNETIC CTA
//     // =========================================================

//     if (cta) {

//         cta.addEventListener("mousemove", e => {

//             const rect = cta.getBoundingClientRect();

//             const x = e.clientX - rect.left - rect.width / 2;

//             const y = e.clientY - rect.top - rect.height / 2;

//             gsap.to(cta, {

//                 x: x * 0.18,

//                 y: y * 0.18,

//                 duration: 0.25,

//                 ease: "power2.out"

//             });

//         });

//         cta.addEventListener("mouseleave", () => {

//             gsap.to(cta, {

//                 x: 0,

//                 y: 0,

//                 duration: 0.35,

//                 ease: "power2.out"

//             });

//         });

//     }



//     // =========================================================
//     // LOGO PARALLAX
//     // =========================================================

//     document.addEventListener("mousemove", e => {

//         if (window.innerWidth < 992) return;

//         const x = (e.clientX / window.innerWidth - 0.5) * 8;
//         const y = (e.clientY / window.innerHeight - 0.5) * 8;

//         gsap.to(logo, {

//             x,

//             y,

//             duration: 0.6,

//             ease: "power3.out"

//         });

//     });



//     // =========================================================
//     // RESIZE
//     // =========================================================

//     window.addEventListener("resize", () => {

//         const active = document.querySelector(".navbar__link.is-active");

//         if (active) {

//             movePill(active);

//         }

//         if (window.innerWidth > 992) {

//             nav.classList.remove("show");

//             burger.classList.remove("active");

//             burger.setAttribute("aria-expanded", "false");

//             animateBurger(false);

//         }

//     });



//     // =========================================================
//     // KEYBOARD ACCESSIBILITY
//     // =========================================================

//     links.forEach(link => {

//         link.addEventListener("focus", () => {

//             movePill(link);

//         });

//     });



//     // =========================================================
//     // ESC KEY CLOSES MENU
//     // =========================================================

//     document.addEventListener("keydown", e => {

//         if (e.key === "Escape") {

//             nav.classList.remove("show");

//             burger.classList.remove("active");

//             burger.setAttribute("aria-expanded", "false");

//             animateBurger(false);

//         }

//     });



//     // =========================================================
//     // INITIALIZE
//     // =========================================================

//     window.dispatchEvent(new Event("resize"));

// });

document.getElementById("year").textContent = new Date().getFullYear();


const burger = document.getElementById("navBurger");
const nav = document.querySelector(".navbar__nav");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("show");
    document.body.classList.toggle("menu-open");
});

document.querySelectorAll(".navbar__link").forEach(link => {
    link.addEventListener("click", () => {
        burger.classList.remove("active");
        nav.classList.remove("show");
        document.body.classList.remove("menu-open");
    });
});