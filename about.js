// =======================================
// JOURNEY TIMELINE ANIMATION
// =======================================

// Animate timeline line
gsap.from(".timeline", {
  scrollTrigger: {
    trigger: ".timeline",
    start: "top 75%",
  },
  scaleY: 0,
  transformOrigin: "top center",
  duration: 1.5,
  ease: "power3.out",
});

// Animate each timeline card
gsap.utils.toArray(".timeline-item").forEach((item) => {

  const isLeft = item.classList.contains("left");

  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 80%",
      toggleActions: "play none none none",
    },

    x: isLeft ? -120 : 120,
    opacity: 0,
    scale: 0.9,
    duration: 0.9,
    ease: "power3.out",
  });

});


// Animate year badge
gsap.utils.toArray(".year").forEach((year) => {

  gsap.from(year, {
    scrollTrigger: {
      trigger: year,
      start: "top 85%",
    },

    scale: 0,
    rotate: 180,
    duration: 0.7,
    ease: "back.out(2)",
  });

});

document.querySelectorAll(".timeline-item").forEach((card) => {

  card.addEventListener("mouseenter", () => {

    gsap.to(card, {
      y: -10,
      scale: 1.03,
      duration: 0.3,
      ease: "power2.out",
    });

  });

  card.addEventListener("mouseleave", () => {

    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });

  });

});

gsap.utils.toArray(".timeline-item").forEach((card, index) => {

  gsap.to(card, {
    y: -8,
    duration: 2 + index * 0.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

});

// =======================================
// HERO LEFT ANIMATION
// =======================================

const heroTL = gsap.timeline({
  defaults: {
    ease: "power3.out",
  },
});

heroTL

.from(".tag", {
  x: -80,
  opacity: 0,
  duration: 0.7,
})

.from(".hero-title", {
  y: 70,
  opacity: 0,
  duration: 1,
}, "-=0.2")

.from(".hero-title span", {
  scale: 0.8,
  opacity: 0,
  color: "#ffffff",
  duration: 0.8,
}, "-=0.5")

.from(".hero-desc", {
  y: 35,
  opacity: 0,
  duration: 0.8,
}, "-=0.3")

;


gsap.from(".footer h2",{
    scrollTrigger:{
        trigger:".footer",
        start:"top 85%"
    },
    y:50,
    opacity:0,
    duration:1
});

// gsap.from(".footer-social a",{
//     scrollTrigger:{
//         trigger:".footer-social",
//         start:"top 90%"
//     },
//     scale:0,
//     opacity:0,
//     stagger:.12,
//     duration:.6,
//     ease:"back.out(1.7)"
// });

// gsap.from(".footer-links a",{
//     scrollTrigger:{
//         trigger:".footer-links",
//         start:"top 90%"
//     },
//     y:20,
//     opacity:0,
//     stagger:.08
// });

gsap.from(".copyright",{
    scrollTrigger:{
        trigger:".copyright",
        start:"top 95%"
    },
    opacity:0,
    duration:1
});
