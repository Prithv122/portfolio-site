(function () {
  "use strict";

  // Theme. The small script in <head> has already set data-theme before the first paint.
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function label() {
    var dark = root.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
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

  var picks = document.querySelector(".picks");

  function show(id) {
    // The picked results repeat projects from the list, so one area shows its own list only.
    picks.hidden = id !== "all";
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

  // Tiles turn over. The side facing away is inert, so it can't be reached by keyboard or read aloud.
  document.querySelectorAll(".tile").forEach(function (tile) {
    var back = tile.querySelector(".back");
    if (!back) return;
    var front = tile.querySelector(".face:not(.back)");
    var open = front.querySelector(".turn");
    var close = back.querySelector(".turn");

    function turn(over, moveFocus) {
      tile.classList.toggle("is-turned", over);
      front.inert = over;
      back.inert = !over;
      if (moveFocus) (over ? close : open).focus({ preventScroll: true });
    }

    back.hidden = false;
    back.inert = true;
    open.hidden = false;
    tile.classList.add("can-turn");

    open.addEventListener("click", function () { turn(true, true); });
    close.addEventListener("click", function () { turn(false, true); });

    // A click on empty space turns the tile too, unless it was on a link or selected some text.
    tile.addEventListener("click", function (event) {
      if (event.target.closest("a, button") || String(getSelection())) return;
      turn(!tile.classList.contains("is-turned"), false);
    });
  });

  // On phones each group starts with four projects, so the page stays short.
  if (matchMedia("(max-width: 40rem)").matches) {
    groups.forEach(function (group) {
      var items = group.querySelectorAll("li");
      if (items.length < 6) return;
      items.forEach(function (item, i) { item.hidden = i > 3; });
      var more = document.createElement("button");
      more.type = "button";
      more.className = "show-all";
      more.textContent = "Show all " + items.length;
      more.addEventListener("click", function () {
        items.forEach(function (item) { item.hidden = false; });
        items[4].querySelector("a").focus({ preventScroll: true });
        more.remove();
      });
      group.append(more);
    });
  }

  // Preview pictures: hover or focus a project name, or press Preview.
  var panel = document.getElementById("preview");
  var picture = panel.querySelector("img");
  var caption = panel.querySelector("p");
  var timer;
  var wanted;
  var shots = {};

  // One image per project. Sharing one shows the last picture until the next has loaded.
  function load(name) {
    if (!shots[name]) {
      var shot = new Image(picture.width, picture.height);
      shot.alt = window.PREVIEWS[name][1];
      shot.src = "img/previews/" + name + ".webp";
      shot.onerror = function () { delete shots[name]; };
      shots[name] = shot;
    }
    return shots[name];
  }

  function place(anchor) {
    var a = anchor.getBoundingClientRect();
    var w = panel.offsetWidth;
    var h = panel.offsetHeight || w * 0.75;
    var x = Math.min(Math.max(14, a.left), document.documentElement.clientWidth - w - 14);
    var y = a.top - h - 10 > 8 ? a.top - h - 10 : Math.min(a.bottom + 10, innerHeight - h - 8);
    panel.style.left = x + "px";
    panel.style.top = Math.max(8, y) + "px";
  }

  function preview(card, anchor) {
    var name = card.dataset.preview;
    var shot = load(name);
    wanted = name;
    // On a slow connection, open with an empty frame instead of seeming not to react.
    var slow = new Promise(function (done) { setTimeout(done, 400); });
    Promise.race([shot.decode().catch(function () {}), slow]).then(function () {
      if (wanted !== name) return;
      picture.replaceWith(shot);
      picture = shot;
      caption.textContent = window.PREVIEWS[name][0];
      if (!panel.matches(":popover-open")) panel.showPopover();
      place(anchor);
    });
  }

  function hide() {
    clearTimeout(timer);
    wanted = null;
    if (panel.matches(":popover-open")) panel.hidePopover();
  }

  if (window.PREVIEWS && panel.showPopover) {
    document.querySelectorAll(".glass").forEach(function (card) {
      if (!window.PREVIEWS[card.dataset.preview]) return;
      var link = card.querySelector("h4 a");
      var button = card.querySelector(".peek");
      button.hidden = false;
      ["pointerenter", "focusin"].forEach(function (type) {
        card.addEventListener(type, function () { load(card.dataset.preview); });
      });
      button.addEventListener("click", function () { preview(card, button); });
      link.addEventListener("pointerenter", function (event) {
        if (event.pointerType !== "mouse") return;
        clearTimeout(timer);
        timer = setTimeout(function () { preview(card, link); }, 140);
      });
      link.addEventListener("pointerleave", hide);
    });
    // Scrolling closes an open picture, but must not cancel one the pointer is still waiting for.
    addEventListener("scroll", function () {
      if (panel.matches(":popover-open")) panel.hidePopover();
    }, { passive: true });
  }

  // The highlight on the glass follows the pointer.
  if (matchMedia("(hover: hover)").matches) {
    document.querySelector(".all").addEventListener("pointermove", function (event) {
      var card = event.target.closest(".glass");
      if (!card) return;
      var box = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - box.left + "px");
      card.style.setProperty("--my", event.clientY - box.top + "px");
    });
  }

  // The name plays its animation once on arrival.
  var name = document.querySelector(".name");
  name.classList.add("is-playing");
  setTimeout(function () { name.classList.remove("is-playing"); }, 1400);
})();
