document.addEventListener("DOMContentLoaded", (event) => {
    // Inspired by https://dev.to/aixart/from-static-to-stunning-animate-with-gsap-1pa1

    // gsap.to(".box", {
    //     x: 300,
    //     duration: 2,
    //     ease: "bounce.out"
    // });

    // const tl = gsap.timeline();
    //
    // tl.to(".box", {x: 300, duration: 1})
    //     .to(".box", {y: 200, duration: 1})
    //     .to(".box", {rotation: 360, duration: 1});

    gsap.to([ ".box", ".circle" ], { rotation: 180, duration: 2, scrollTrigger: ".box"});
});
