/* ============================================================
   Nebula — Dashboard Logic
   ============================================================ */

(function () {
  "use strict";

  const SESSION_KEY = "nebula_session";

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
    } catch (e) {
      return null;
    }
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  /* ---------- Auth guard ---------- */
  const user = getSession();
  if (!user || !user.email) {
    window.location.href = "login.html";
    return;
  }

  function $(sel) {
    return document.querySelector(sel);
  }

  function initials(first, last) {
    return ((first || "U").charAt(0) + (last || "").charAt(0)).toUpperCase() || "U";
  }

  /* ---------- Populate user info ---------- */
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ") || "Nebula User";
  const firstName = user.firstName || "there";
  const avatarText = initials(user.firstName, user.lastName);

  const greeting = $("#dashGreetingName");
  if (greeting) greeting.textContent = firstName;

  const subtext = $("#dashSubtext");
  if (subtext) {
    const hour = new Date().getHours();
    const partOfDay = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
    subtext.textContent =
      "Good " + partOfDay + "! Here's what's happening across your workspace today.";
  }

  document.querySelectorAll("#userName, #userName2").forEach((el) => {
    el.textContent = fullName;
  });
  document.querySelectorAll("#userEmail, #userEmail2").forEach((el) => {
    el.textContent = user.email;
  });
  document.querySelectorAll("#userAvatar, #userAvatar2").forEach((el) => {
    el.textContent = avatarText;
  });

  /* ---------- Animated stat counters ---------- */
  function animateValue(el, target, suffix) {
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }

  animateValue($("#statTasks"), 128, "");
  animateValue($("#statMembers"), 24, "");
  animateValue($("#statProjects"), 12, "");
  animateValue($("#statVelocity"), 34, "");

  /* ---------- Bar chart ---------- */
  const data = {
    tasks: [[42, 38], [55, 50], [48, 44], [62, 58], [58, 52], [70, 64], [66, 60], [78, 70], [72, 66], [85, 78], [80, 74], [92, 84], [88, 80], [96, 88]],
    hours: [[6, 5], [8, 7], [7, 6], [9, 8], [8, 7], [10, 9], [9, 8], [11, 10], [10, 9], [12, 11], [11, 10], [13, 12], [12, 11], [14, 12]],
  };
  const labels = ["Oct 1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"];

  const lineChart = $("#lineChart");
  let currentSeries = "tasks";

  function renderChart(series) {
    if (!lineChart) return;
    lineChart.innerHTML = "";
    const rows = data[series];
    const max = Math.max.apply(null, rows.map((r) => Math.max(r[0], r[1]))) || 1;

    rows.forEach((pair, i) => {
      const col = document.createElement("div");
      col.className = "chart-col";

      const barsWrap = document.createElement("div");
      barsWrap.className = "chart-bars";

      const bar1 = document.createElement("div");
      bar1.className = "chart-bar";
      bar1.style.height = (pair[0] / max) * 100 + "%";

      const bar2 = document.createElement("div");
      bar2.className = "chart-bar sec";
      bar2.style.height = (pair[1] / max) * 100 + "%";

      barsWrap.appendChild(bar1);
      barsWrap.appendChild(bar2);
      col.appendChild(barsWrap);

      // Show every other label to avoid crowding
      if (i % 2 === 0) {
        const lab = document.createElement("small");
        lab.textContent = labels[i];
        col.appendChild(lab);
      } else {
        col.appendChild(document.createElement("small"));
      }

      lineChart.appendChild(col);

      // Stagger animation
      setTimeout(() => {
        bar1.classList.add("animate");
        bar2.classList.add("animate");
      }, i * 40);
    });
  }

  renderChart(currentSeries);

  document.querySelectorAll(".seg-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-toggle button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentSeries = btn.textContent.trim().toLowerCase() === "hours" ? "hours" : "tasks";
      renderChart(currentSeries);
    });
  });

  /* ---------- Sidebar (mobile) ---------- */
  const sidebar = $("#sidebar");
  const menuToggle = $("#dashMenuToggle");
  const scrim = $("#dashScrim");

  function setSidebar(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("show", open);
    if (scrim) scrim.classList.toggle("show", open);
    if (menuToggle) menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      setSidebar(!sidebar.classList.contains("show"));
    });
  }
  if (scrim) {
    scrim.addEventListener("click", () => setSidebar(false));
  }

  /* ---------- User dropdown ---------- */
  const userMenu = $("#userMenu");
  const userChip = $("#userChip");
  const userDropdown = $("#userDropdown");

  function setDropdown(open) {
    if (!userDropdown) return;
    userDropdown.hidden = !open;
    if (userChip) userChip.setAttribute("aria-expanded", String(open));
  }

  if (userChip) {
    userChip.addEventListener("click", (e) => {
      e.stopPropagation();
      setDropdown(userDropdown.hidden);
    });
  }

  document.addEventListener("click", (e) => {
    if (userMenu && !userMenu.contains(e.target)) {
      setDropdown(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDropdown(false);
  });

  /* ---------- Logout ---------- */
  const logoutBtn = $("#logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      clearSession();
      showToast("You've been signed out. See you soon! 👋", "success");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 700);
    });
  }

  /* ---------- Toast ---------- */
  function showToast(message, type) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = "toast " + (type || "");
    toast.hidden = false;
    setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  /* Welcome toast on first load this session */
  if (!sessionStorage.getItem("nebula_welcomed")) {
    sessionStorage.setItem("nebula_welcomed", "1");
    setTimeout(() => {
      showToast("Welcome, " + firstName + "! Your workspace is ready. 🎉", "success");
    }, 600);
  }
})();