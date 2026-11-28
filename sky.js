// The starry background drifts at a fraction of the scroll speed, so the stars feel far away.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var sky = document.createElement("div");
  sky.className = "sky";
  document.body.prepend(sky);
  document.documentElement.classList.add("has-sky");
  var SPEED = 0.25, queued = false;
  function move() { queued = false; sky.style.setProperty("--sky-y", (-scrollY * SPEED).toFixed(1) + "px"); }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
  move();
})();
