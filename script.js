/* ==========================
   SKILLS ANIMATION
========================== */
const observerOptions = { threshold: 0.5, rootMargin: "0px" };
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const skillCircle = entry.target;
      const percent = skillCircle.getAttribute("data-percent");
      skillCircle.style.setProperty("--percent", percent);
      skillCircle.classList.add("animate");
      skillObserver.unobserve(skillCircle);
    }
  });
}, observerOptions);

document.querySelectorAll(".skill-circle").forEach((circle) => {
  skillObserver.observe(circle);
});
