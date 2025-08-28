
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
 

window.addEventListener("load", () => {
  const tl = gsap.timeline({
    defaults: { ease: "power4.inOut" }
  });

  // Animate both doors outwards
  tl.to(".door-left", { x: "-100%", rotate: -10, duration: 1.5 }, 0)
    .to(".door-right", { x: "100%", rotate: 10, duration: 1.5 }, 0)
    .to(".door-overlay", { opacity: 0, duration: 0.5, delay: -0.3 });
})

 