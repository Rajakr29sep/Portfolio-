const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".hidden").forEach((el)=>{

    observer.observe(el);

});

// const cursor = document.querySelector("#cursor");
// window.addEventListener("mousemove", (event) => {
//   gsap.to(cursor, {
//     x: event.x,
//     y: event.y,
//     duration: 0.5,
//     ease: "power2.out",
//   });
// });

// window.addEventListener("mousedown", () => {
//   gsap.to("#cursor", {
//     scale: 1.8,
//     duration: 0.15,
//   });
// });

// window.addEventListener("mouseup", () => {
//   gsap.to("#cursor", {
//     scale: 1,
//     duration: 0.2,
//     ease: "power2.out",
//   });
// });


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
