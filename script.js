
{"@context":"https://schema.org","@type":"LocalBusiness","name":"Wilson Residential Services","slogan":"Friendly Affordable A/C, Plumbing and Repairs Service","telephone":"+1-361-446-8481","openingHours":"Mo-Su 00:00-24:00","areaServed":["Kingsville, TX","Corpus Christi, TX"],"makesOffer":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"A/C service"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Plumbing service"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Home repairs"}}]}


/* Business details supplied by Cameron, Dec 24, 2026.
   Change a value here and the whole page updates. */
const SITE = {
  phoneDisplay: "361-446-8481",
  phoneDial:    "+13614468481",
  serviceArea:  "Kingsville, Corpus Christi, and the surrounding area",
  hours:        "Open 24/7"
};
/* ============================================================
   Nothing below here needs editing.
   ============================================================ */
(function () {
  document.querySelectorAll("[data-phone]").forEach(function (el) { el.textContent = SITE.phoneDisplay; });
  document.querySelectorAll("[data-area]").forEach(function (el) { el.textContent = SITE.serviceArea; });
  document.querySelectorAll("[data-hours]").forEach(function (el) { el.textContent = SITE.hours; });
  document.querySelectorAll("[data-text]").forEach(function (el) { el.setAttribute("href", "sms:" + SITE.phoneDial); });
  document.querySelectorAll("[data-call]").forEach(function (el) { el.setAttribute("href", "sms:" + SITE.phoneDial); });

  document.getElementById("year").textContent = new Date().getFullYear();

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
