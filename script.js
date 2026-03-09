gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "+=150%", 
        scrub: 1, 
        pin: true 
    }
});

tl.to(".background-image", {
    "--mask-size": "300vw", 
    duration: 1,
    ease: "power2.inOut"
}, 0);

tl.to(".heading", {
    color: "#ffffff",
    duration: 0.1
}, 0.2);