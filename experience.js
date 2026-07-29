
gsap.registerPlugin(ScrollTrigger);

gsap.from(".experience-title", {
  y: -80,
  opacity: 0,
  duration: 1.2
});

gsap.from(".experience-card", {
  y: 120,
  opacity: 0,
  duration: 1.3,
  ease: "power4.out"
});

gsap.from(".experience-header img", {
  scale: 0,
  rotation: 360,
  duration: 1,
  delay: 0.5
});

gsap.from(".experience-header h2", {
  x: -50,
  opacity: 0,
  duration: 1,
  delay: 0.7
});

gsap.from(".experience-header h3", {
  x: 50,
  opacity: 0,
  duration: 1,
  delay: 0.9
});

// Only animate list items inside the experience card
gsap.from(".experience-card li", {
  opacity: 0,
  x: -40,
  stagger: 0.12,
  delay: 1
});

// Only animate tech tags inside experience
gsap.from(".experience-card .tech-stack span", {
  opacity: 0,
  scale: 0,
  stagger: 0.1,
  delay: 1.4
});

gsap.to(".glow1", {
  x: 80,
  y: 50,
  duration: 6,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

gsap.to(".glow2", {
  x: -100,
  y: -80,
  duration: 8,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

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
