document.addEventListener("DOMContentLoaded", function () {
  var s = window.SKYOBBY || {};
  document.querySelectorAll("[data-mail]").forEach(function (a) {
    if (s.email) { a.href = "mailto:" + s.email; a.textContent = s.email; }
    else { a.removeAttribute("href"); a.textContent = "the Help button in the App Store page"; }
  });
  document.querySelectorAll("[data-store]").forEach(function (a) {
    if (s.appStore) { a.href = s.appStore; a.querySelector("span").textContent = "Get it on the App Store"; }
  });
});
