// The starry background drifts at a fraction of the scroll speed, so the stars feel far away,
// and a few of its stars twinkle.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SPEED = 0.25, PER_SCREEN = 14, queued = false;
  var sky = document.createElement("div"), twinkles = document.createElement("div");
  sky.className = "sky"; twinkles.className = "twinkles";
  sky.appendChild(twinkles);
  document.body.prepend(sky);
  document.documentElement.classList.add("has-sky");

  function scatter() {
    twinkles.textContent = "";
    var w = innerWidth, h = innerHeight;
    var tall = h + (document.documentElement.scrollHeight - h) * SPEED;   // the sky the page can drift through
    twinkles.style.height = tall + "px";
    var n = Math.round(PER_SCREEN * tall / h * Math.min(1.6, w / 900 + 0.4));
    for (var i = 0; i < n; i++) {
      var s = document.createElement("i"), size = 1.6 + Math.random() * 1.6;
      s.style.cssText = "left:" + (Math.random() * w).toFixed(0) + "px;top:" + (Math.random() * tall).toFixed(0) + "px;" +
        "width:" + size.toFixed(1) + "px;height:" + size.toFixed(1) + "px;" +
        "animation-duration:" + (3 + Math.random() * 5).toFixed(1) + "s;animation-delay:-" + (Math.random() * 8).toFixed(1) + "s";
      twinkles.appendChild(s);
    }
  }
  function move() {
    queued = false;
    var y = (-scrollY * SPEED).toFixed(1);
    sky.style.setProperty("--sky-y", y + "px");
    twinkles.style.transform = "translate3d(0," + y + "px,0)";
  }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
  var resizeTimer;
  addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(function () { scatter(); move(); }, 200); });
  addEventListener("load", function () { scatter(); move(); });
  scatter(); move();
})();
