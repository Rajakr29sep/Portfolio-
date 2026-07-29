gsap.registerPlugin(ScrollTrigger);

/*====================================
PAGE LOAD
====================================*/

const tl = gsap.timeline();

tl.from(
  ".tag",
  {
    x: -80,
    opacity: 0,
    duration: 0.8,
  },
  "-=.5",
)

  .from(
    ".hero h1",
    {
      y: 80,
      opacity: 0,
      duration: 0.8,
    },
    "-=.4",
  )

  .from(
    ".hero p",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "-=.5",
  )

  .from(
    ".hero",
    {
      scale: 0.6,
      opacity: 0,
      rotate: 10,
      duration: 1,
      ease: "back.out(1.7)",
    },
    "-=.7",
  );

/*====================================
FLOATING BLOBS
====================================*/

// gsap.to(".blob1",{

//     x:120,
//     y:60,

//     duration:12,

//     repeat:-1,

//     yoyo:true,

//     ease:"sine.inOut"

// });

// gsap.to(".blob2",{

//     x:-140,
//     y:100,

//     duration:15,

//     repeat:-1,

//     yoyo:true,

//     ease:"sine.inOut"

// });

// gsap.to(".blob3",{

//     x:80,
//     y:-120,

//     duration:13,

//     repeat:-1,

//     yoyo:true,

//     ease:"sine.inOut"

// });

/*====================================
SECTION ANIMATION
====================================*/

gsap.utils.toArray(".info-card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
    },

    y: 80,

    opacity: 0,

    duration: 0.8,

    delay: i * 0.08,

    ease: "power3.out",
  });
});

gsap.from(".form-container", {
  scrollTrigger: {
    trigger: ".contact-section",
    start: "top 75%",
  },

  scale: 0.9,

  opacity: 0,

  duration: 1,
});

gsap.utils.toArray(".social-card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
    },

    y: 60,

    opacity: 0,

    duration: 0.8,

    delay: i * 0.12,
  });
});

/*====================================
3D TILT
====================================*/

// document.querySelectorAll(".glass").forEach(card=>{

// card.addEventListener("mousemove",(e)=>{

// const rect=card.getBoundingClientRect();

// const x=e.clientX-rect.left;

// const y=e.clientY-rect.top;

// const rotateY=(x-rect.width/2)/18;

// const rotateX=(rect.height/2-y)/18;

// gsap.to(card,{
// rotateX,
// rotateY,
// duration:.3,
// transformPerspective:1000
// });

// });

// card.addEventListener("mouseleave",()=>{

// gsap.to(card,{
// rotateX:0,
// rotateY:0,
// duration:.4
// });

// });

// });

/*====================================
MAGNETIC BUTTON
====================================*/

const btn = document.querySelector("#sendBtn");

btn.addEventListener("mousemove", (e) => {
  const rect = btn.getBoundingClientRect();

  const x = e.clientX - rect.left - rect.width / 2;

  const y = e.clientY - rect.top - rect.height / 2;

  gsap.to(btn, {
    x: x * 0.18,
    y: y * 0.18,
    duration: 0.25,
  });
});

btn.addEventListener("mouseleave", () => {
  gsap.to(btn, {
    x: 0,
    y: 0,
    duration: 0.35,
  });
});

/*====================================
CONTACT FORM
====================================*/

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const sendBtn = document.getElementById("sendBtn");

  sendBtn.disabled = true;
  sendBtn.innerHTML = "Sending...";

  const data = {
    name: document.getElementById("name").value,

    email: document.getElementById("email").value,

    subject: document.getElementById("subject").value,

    message: document.getElementById("message").value,
  };

  try {
    const response = await fetch("/contact", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (result.success) {
      sendBtn.innerHTML = "✅ Message Sent";

      form.reset();
    } else {
      sendBtn.innerHTML = "❌ Failed";
    }
  } catch (err) {
    console.log(err);

    sendBtn.innerHTML = "❌ Failed";
  }

  setTimeout(() => {
    sendBtn.disabled = false;

    sendBtn.innerHTML = "Send Message";
  }, 2500);
});
/*====================================
PARALLAX HERO
====================================*/

window.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 40;

  const y = (window.innerHeight / 2 - e.clientY) / 40;

  gsap.to(".profile-card", {
    x: -x,

    y: -y,

    duration: 1,
  });

  gsap.to(".hero-left", {
    x: x,

    y: y,

    duration: 1,
  });
});

gsap.from(".footer h2", {
  scrollTrigger: {
    trigger: ".footer",
    start: "top 85%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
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

gsap.from(".copyright", {
  scrollTrigger: {
    trigger: ".copyright",
    start: "top 95%",
  },
  opacity: 0,
  duration: 1,
});




