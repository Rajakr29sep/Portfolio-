gsap.registerPlugin(ScrollTrigger);

// Hero Title
gsap.from(".section-title", {
    y: -60,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
});

gsap.from(".section-subtitle", {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power3.out"
});

// Cards Animation
gsap.utils.toArray(".education-card").forEach((card, index) => {

    gsap.from(card, {
        opacity: 0,
        y: 100,
        scale: 0.9,
        duration: 1,
        ease: "power3.out",
        delay: index * 0.1,

        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        }

    });

});

// Card Image
gsap.utils.toArray(".education-header img").forEach((img) => {

    gsap.from(img, {

        rotate: -180,
        scale: 0,
        duration: 1.2,
        ease: "back.out(2)",

        scrollTrigger: {
            trigger: img,
            start: "top 90%"
        }

    });

});

// Heading Animation
gsap.utils.toArray(".education-header h2").forEach((heading) => {

    gsap.from(heading, {

        x: -60,
        opacity: 0,
        duration: 0.8,

        scrollTrigger: {
            trigger: heading,
            start: "top 90%"
        }

    });

});

// List Items
gsap.utils.toArray(".education-body li").forEach((item) => {

    gsap.from(item, {

        x: 40,
        opacity: 0,
        duration: 0.6,

        scrollTrigger: {
            trigger: item,
            start: "top 92%"
        }

    });

});

// Tags
gsap.utils.toArray(".tags span").forEach((tag) => {

    gsap.from(tag, {

        scale: 0,
        opacity: 0,
        duration: 0.4,
        ease: "back.out(3)",

        scrollTrigger: {
            trigger: tag,
            start: "top 95%"
        }

    });

});

gsap.utils.toArray(".education-card").forEach((card) => {

    gsap.to(card, {

        y: -8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"

    });

});

document.querySelectorAll(".education-card").forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 12;
        const rotateX = ((y / rect.height) - 0.5) * -12;

        gsap.to(card, {
            rotateX,
            rotateY,
            duration: 0.3
        });

    });

    card.addEventListener("mouseleave", () => {

        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5
        });

    });

});


// .education-card{

//     transition:.4s;
//     transform-style:preserve-3d;
//     perspective:1000px;

// }

// .education-card:hover{

//     box-shadow:
//     0 0 20px rgba(0,229,255,.2),
//     0 0 60px rgba(0,229,255,.15),
//     0 0 100px rgba(0,229,255,.1);

// }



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
