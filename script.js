const cursor = document.querySelector("#cursor");

// const menu = document.querySelector("#nav i");
// const cross = document.querySelector("#full i");
const myname = document.querySelector(".my-name").textContent;

// const splittedIntro = intro.split("");
// const splittedMyname = myname.split("");

// const tl = gsap.timeline();
window.addEventListener("mousemove", (event) => {
  gsap.to(cursor, {
    x: event.x,
    y: event.y,
    duration: 0.5,
    ease: "power2.out",
  });
});

// tl.to("#full", {
//   right: 0,
//   duration: 0.8,
// });
// tl.from("#full h4", {
//   x: 150,
//   duration: 0.6,
//   stagger: 0.3,
//   opacity: 0,
// });

// tl.from("#full i", {
//   opacity: 0,
// });
// tl.pause();

// menu.addEventListener("click", () => {
//   tl.play();
// });
// cross.addEventListener("click", () => {
//   tl.reverse();
// });
function breakTheText() {
  const myname = document.querySelector(".my-name");
  const intro = document.querySelector(".intro");

  intro.innerHTML = intro.textContent
    .split("")
    .map((c) => {
      if (c === " ") return `<span>&nbsp;</span>`;
      return `<span>${c}</span>`;
    })
    .join("");

  myname.innerHTML = myname.textContent
    .split("")
    .map((c) => {
      if (c === " ") return `<span>&nbsp;</span>`;
      return `<span>${c}</span>`;
    })
    .join("");
}

window.addEventListener("DOMContentLoaded", () => {
  breakTheText();

  gsap.from(".my-name span", {
    y: 100,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    delay: 1,
  });

  gsap.from(".intro span", {
    y: 100,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
  });
});

gsap.from(".username", {
  x: -100,
  delay: 3.6,
  opacity: 0,
  duration: 1,
});

gsap.from(".profession", {
  x: 100,
  delay: 3.6,
  opacity: 0,
  duration: 1,
});

gsap.set(".github, .linkedin, .instagram", {
  transformPerspective: 1000,
  transformStyle: "preserve-3d",
});
gsap.from(".github", {
  duration: 1.8,
  x: 400,
  y: 200,
  rotationY: 180,
  rotationX: -90,
  scale: 0,
  opacity: 0,
  duration: 3,
  ease: "back.out(2)",
});

gsap.from(".linkedin", {
  duration: 1.8,
  x: -400,
  y: -200,
  rotationY: -180,
  rotationX: 90,
  scale: 0,
  opacity: 0,
  delay: 0.2,
  duration: 3,
  ease: "back.out(2)",
});

gsap.from(".instagram", {
  duration: 1.8,
  y: -350,
  x: 250,
  rotationZ: 360,
  scale: 0,
  opacity: 0,
  delay: 0.4,
  duration: 3,
  ease: "back.out(2)",
});

gsap.from(".resume-downl", {
  y: -100,
  delay: 3.1,
  opacity: 0,
  duration: 1,
});

// gsap.from(".resume-btn", {
//   y: -100,
//   delay: 3.1,
//   opacity: 0,
//   duration: 1,
// });

gsap.from(".explore", {
  y: 100,
  delay: 3.1,
  opacity: 0,
  duration: 1,
});

// const svg = document.querySelector(".skills svg");
// const path = document.querySelector("#string");

// const W = 1500;
// const H = 160;

// svg.addEventListener("mousemove", (e)=>{

//     const rect = svg.getBoundingClientRect();

//     let x = ((e.clientX - rect.left)/rect.width)*W;
//     let y = ((e.clientY - rect.top)/rect.height)*H;

//     // Prevent excessive stretching
//     x = gsap.utils.clamp(350,1150,x);
//     y = gsap.utils.clamp(0,160,y);

//     gsap.to(path,{
//         attr:{
//             d:`M 10 80 Q ${x} ${y} 1490 80`
//         },
//         duration:0.08,
//         ease:"power2.out"
//     });

// });

// svg.addEventListener("mouseleave",()=>{

//     gsap.to(path,{
//         attr:{
//             d:`M 10 80 Q 750 80 1490 80`
//         },
//         duration:1.8,
//         ease:"elastic.out(1,0.18)"
//     });

// });

const svg = document.querySelector(".string-container svg");
const path = document.querySelector("#string");

const START_X = 10;
const END_X = 1490;
const BASE_Y = 80;

let x = 750;
let y = 80;

svg.addEventListener("mousemove", (e) => {
  const rect = svg.getBoundingClientRect();

  x = ((e.clientX - rect.left) / rect.width) * 1500;
  y = ((e.clientY - rect.top) / rect.height) * 160;

  x = gsap.utils.clamp(300, 1200, x);
  y = gsap.utils.clamp(-60, 240, y);

  gsap.to(path, {
    attr: {
      d: `M ${START_X} ${BASE_Y} Q ${x} ${y} ${END_X} ${BASE_Y}`,
    },
    duration: 0.12,
    ease: "power3.out",
  });
});

svg.addEventListener("mouseleave", () => {
  gsap.killTweensOf(path);

  const tl = gsap.timeline();

  tl.to(path, {
    attr: {
      d: `M ${START_X} ${BASE_Y} Q 750 240 ${END_X} ${BASE_Y}`,
    },
    duration: 0.18,
    ease: "power2.out",
  })

    .to(path, {
      attr: {
        d: `M ${START_X} ${BASE_Y} Q 750 -90 ${END_X} ${BASE_Y}`,
      },
      duration: 0.25,
      ease: "power2.inOut",
    })

    .to(path, {
      attr: {
        d: `M ${START_X} ${BASE_Y} Q 750 80 ${END_X} ${BASE_Y}`,
      },
      duration: 1.8,
      ease: "elastic.out(1,0.15)",
    });
});
window.addEventListener("mousedown", () => {
  gsap.to("#cursor", {
    scale: 1.8,
    duration: 0.15,
  });
});

window.addEventListener("mouseup", () => {
  gsap.to("#cursor", {
    scale: 1,
    duration: 0.2,
    ease: "power2.out",
  });
});

// floating horixontal line
let speed = -0.05; // base autoplay speed (negative = moves left)
let targetSpeed = -0.05;
let xPos = 0;
let scrollTimeout;

gsap.ticker.add(() => {
  // ease current speed toward target speed for smoothness
  speed = (targetSpeed - speed) * 0.5;

  xPos += speed;

  // wrap xPos infinitely between -50 and 0
  if (xPos <= -50) xPos += 50;
  if (xPos >= 0) xPos -= 50;

  gsap.set(".track", { xPercent: xPos });
});

window.addEventListener("wheel", (e) => {
  const direction = e.deltaY > 0 ? -1 : 1;

  targetSpeed = direction * 0.3; // boosted speed while scrolling
  if (direction == -1) {
    gsap.to(".move img", {
      rotate: 180,
    });
  }

  // clearTimeout(scrollTimeout);
  // scrollTimeout = setTimeout(() => {
  //   targetSpeed = -0.05; // back to default idle speed/direction
  if (direction == 1) {
    gsap.to(".move img", {
      rotate: 0,
    });
  }
  // }, 2000);
});

//skills section
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("DOMContentLoaded", () => {
  /* =========================
   SECTION TITLE INTRO
========================= */
  gsap.from(".section-title", {
    opacity: 0,
    y: 80,
    scale: 0.8,
    duration: 1.2,
    ease: "power4.out",
  });

  /* =========================
   CATEGORY CARDS STAGGER
========================= */
  gsap.utils.toArray(".skill-category").forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
      },

      opacity: 0,
      y: 120,
      rotateX: 30,
      scale: 0.9,

      duration: 1,
      delay: i * 0.1,
      ease: "back.out(1.4)",
    });
  });

  /* =========================
   FLOATING PARALLAX EFFECT
========================= */
  gsap.to(".skill-category", {
    y: -40,
    stagger: 0.15,
    ease: "none",
    scrollTrigger: {
      trigger: ".skills-section",
      start: "top 50%",
      end: " top -50%",
      scrub: 1,
      // markers: true
    },
  });

  /* =========================
   SKILL CARD MICRO ANIMATION
========================= */
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        scale: 1.15,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        scale: 1,
        duration: 0.4,
        ease: "elastic.out(1, 0.5)",
      });
    });
  });
});

// document.querySelector(".explore-btn2").addEventListener("click", () => {
//   gsap.to(window, {
//     duration: 2.5,
//     scrollTo: ".page",
//     ease: "power2.inOut",
//   });
// });

//project

gsap.from(".project-card", {
  scrollTrigger: {
    trigger: ".project-card",
    start: "top 80%",
  },
  opacity: 0,
  y: 100,
  duration: 1.2,
  ease: "power4.out",
});

gsap.from(".project-header img", {
  scrollTrigger: {
    trigger: ".project-card",
    start: "top 80%",
  },
  scale: 0,
  rotation: 360,
  duration: 1,
  ease: "back.out(1.8)",
});

gsap.from(".project-description", {
  scrollTrigger: {
    trigger: ".project-description",
    start: "top 80%",
  },
  opacity: 0,
  y: 50,
  duration: 1,
});

gsap.from(".tech-stack span", {
  scrollTrigger: {
    trigger: ".tech-stack",
    start: "top 90%",
  },
  opacity: 0,
  y: 30,
  stagger: 0.08,
  duration: 0.4,
  ease: "back.out(1.7)",
});

gsap.to(".project-header img", {
  y: -10,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

//education

// Education Card
gsap.from(".education-card", {
  scrollTrigger: {
    trigger: ".education-card",
    start: "top 80%",
    toggleActions: "play none none reverse",
  },
  opacity: 0,
  y: 100,
  duration: 1.2,
  ease: "power4.out",
});

// Education Image
gsap.from(".education-header img", {
  scrollTrigger: {
    trigger: ".education-card",
    start: "top 80%",
  },
  scale: 0,
  rotation: 360,
  duration: 1,
  ease: "back.out(1.7)",
});

// Heading
gsap.from(".education-header div", {
  scrollTrigger: {
    trigger: ".education-card",
    start: "top 75%",
  },
  opacity: 0,
  x: 60,
  duration: 0.8,
});

// List Animation
gsap.from(".education-description li span", {
  scrollTrigger: {
    trigger: ".education-description",
    start: "top 80%",
  },
  opacity: 0,
  x: -40,
  stagger: 0.12,
  duration: 0.5,
});

// Tags
gsap.from(".education-tags span", {
  scrollTrigger: {
    trigger: ".education-tags",
    start: "top 90%",
  },
  opacity: 0,
  y: 30,
  scale: 0.8,
  stagger: 0.08,
  duration: 0.4,
  ease: "back.out(1.7)",
});

// Floating Logo
gsap.to(".education-header img", {
  y: -10,
  repeat: -1,
  yoyo: true,
  duration: 2,
  ease: "sine.inOut",
});

//certoficate
// gsap.from(".certificate-card",{
//     scrollTrigger:{
//         trigger:".certification-grid",
//         start:"top 80%"
//     },
//     opacity:0,
//     y:80,
//     stagger:0.15,
//     duration:0.8,
//     ease:"power3.out"
// });

// gsap.to(".certificate-card img",{
//     y:-8,
//     repeat:-1,
//     yoyo:true,
//     duration:2,
//     ease:"sine.inOut",
//     stagger:0.15
// });

//footer

gsap.from(".footer h2", {
  scrollTrigger: {
    trigger: ".footer",
    start: "top 85%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
});

gsap.from(".footer-social a", {
  scrollTrigger: {
    trigger: ".footer-social",
    start: "top 90%",
  },
  scale: 0,
  opacity: 0,
  stagger: 0.12,
  duration: 0.6,
  ease: "back.out(1.7)",
});

gsap.from(".footer-links a", {
  scrollTrigger: {
    trigger: ".footer-links",
    start: "top 90%",
  },
  y: 20,
  opacity: 0,
  stagger: 0.08,
});

gsap.from(".copyright", {
  scrollTrigger: {
    trigger: ".copyright",
    start: "top 95%",
  },
  opacity: 0,
  duration: 1,
});

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  let target = counter.dataset.target;

  let isDecimal = target.includes(".");
  let value = parseFloat(target);

  gsap.fromTo(
    counter,

    {
      innerText: 0,
    },

    {
      innerText: value,

      duration: 2,

      ease: "power2.out",

      snap: {
        innerText: isDecimal ? 0.01 : 1,
      },

      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
      },
      onUpdate: function () {
        if (isDecimal) {
          counter.innerHTML = parseFloat(counter.innerHTML).toFixed(2);
        } else {
          let current = Math.floor(counter.innerHTML);

          if (value >= 100) {
            counter.innerHTML = current + "+";
          } else {
            counter.innerHTML = current;
          }
        }
      },
    },
  );
});

gsap.to(".stat-card", {
  y: -10,

  repeat: -1,

  yoyo: true,

  duration: 2,

  stagger: 0.25,

  ease: "sine.inOut",
});

document.querySelectorAll(".stat-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    const rotateY = (x - rect.width / 2) / 18;

    const rotateX = (rect.height / 2 - y) / 18;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.3,
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.4,
    });
  });
});


document.querySelector(".explore-btn2").addEventListener("click", () => {

    document.getElementById("page").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});