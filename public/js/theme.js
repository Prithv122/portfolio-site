(function () {
  "use strict";

  // Theme. The small script in <head> has already set data-theme before the first paint.
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function label() {
    var next = root.getAttribute("data-theme") === "dark" ? "Light" : "Dark";
    toggle.textContent = next;
    toggle.setAttribute("aria-label", next + " mode");
  }

  label();
  toggle.hidden = false;

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // Storage can be blocked. The choice then lasts for this visit only.
    }
    label();
  });

  // Project filter. Without this script the buttons stay hidden and every group is listed.
  var filter = document.querySelector(".filter");
  var buttons = filter.querySelectorAll("button");
  var groups = document.querySelectorAll(".group");

  function show(id) {
    groups.forEach(function (group) {
      group.hidden = id !== "all" && group.id !== id;
    });
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.value === id));
    });
  }

  filter.addEventListener("click", function (event) {
    if (event.target.value) show(event.target.value);
  });

  // A link to a group must work even when the filter is hiding that group.
  window.addEventListener("hashchange", function () {
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.closest(".group[hidden]")) {
      show("all");
      target.scrollIntoView();
    }
  });

  filter.hidden = false;
})();
