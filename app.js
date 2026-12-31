(function () {
  // Theme toggle (Light / Dark / Auto)
  var btns = document.querySelectorAll("[data-theme-choice]");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(choice) {
    localStorage.setItem("rigual-theme", choice);
    var dark = choice === "dark" || (choice === "system" && mq.matches);
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    btns.forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-theme-choice") === choice);
    });
  }

  var initial = localStorage.getItem("rigual-theme") || "system";
  applyTheme(initial);

  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      applyTheme(b.getAttribute("data-theme-choice"));
    });
  });

  mq.addEventListener("change", function () {
    if ((localStorage.getItem("rigual-theme") || "system") === "system") {
      applyTheme("system");
    }
  });

  // Project category filters
  var pills = document.querySelectorAll("[data-proj-filter]");
  var cards = document.querySelectorAll("[data-proj-cat]");
  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var target = pill.getAttribute("data-proj-filter");
      pills.forEach(function (p) {
        p.classList.toggle("is-active", p === pill);
      });
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-proj-cat");
        card.hidden = target !== "all" && cat !== target;
      });
    });
  });
})();
