/* ============================================================
   Nebula — Auth Logic (Login / Signup)
   Client-side authentication using localStorage.
   ============================================================ */

(function () {
  "use strict";

  const USERS_KEY = "nebula_users";
  const SESSION_KEY = "nebula_session";

  /* ---------- Storage helpers ---------- */
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
    } catch (e) {
      return null;
    }
  }

  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function redirectToDashboard() {
    window.location.href = "dashboard.html";
  }

  /* If already signed in, go straight to the dashboard. */
  const sessionUser = getSession();
  if (sessionUser && sessionUser.email) {
    redirectToDashboard();
    return;
  }

  /* ---------- Small DOM helpers ---------- */
  function $(sel) {
    return document.querySelector(sel);
  }

  function setError(inputId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(inputId + "Error");
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message || "";
  }

  function showAlert(alertId, message, type) {
    const alert = document.getElementById(alertId);
    if (!alert) return;
    alert.textContent = message;
    alert.className = "auth-alert " + (type || "error");
    alert.hidden = false;
  }

  function hideAlert(alertId) {
    const alert = document.getElementById(alertId);
    if (alert) alert.hidden = true;
  }

  function setLoading(form, loading) {
    const btn = form.querySelector(".auth-submit");
    if (!btn) return;
    const label = btn.querySelector(".btn-label");
    const spinner = btn.querySelector(".btn-spinner");
    btn.disabled = loading;
    if (spinner) spinner.hidden = !loading;
    if (label) label.textContent = loading ? "Please wait…" : btn.dataset.originalLabel || label.textContent;
    if (!btn.dataset.originalLabel) btn.dataset.originalLabel = label.textContent;
  }

  /* ---------- Password toggle ---------- */
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      const open = btn.querySelector(".eye-open");
      const closed = btn.querySelector(".eye-closed");
      if (open) open.hidden = isPassword ? false : true;
      if (closed) closed.hidden = isPassword ? true : false;
      btn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    });
  });

  /* ---------- Password strength meter (signup) ---------- */
  const pwdInput = document.getElementById("signupPassword");
  const strengthBar = document.getElementById("passwordStrength");
  if (pwdInput && strengthBar) {
    pwdInput.addEventListener("input", () => {
      const value = pwdInput.value;
      let level = 0;
      if (value.length >= 8) level++;
      if (/[A-Za-z]/.test(value) && /\d/.test(value)) level++;
      if (value.length >= 12) level++;
      if (value.length >= 16 && /[^A-Za-z0-9]/.test(value)) level++;
      const bar = strengthBar.querySelector(".strength-bar");
      if (bar) bar.dataset.level = String(level);
    });
  }

  /* ---------- Pre-fill email from ?email= query param ---------- */
  const signupEmailField = document.getElementById("signupEmail");
  if (signupEmailField) {
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("email");
    if (prefill) {
      signupEmailField.value = prefill;
      signupEmailField.focus();
    }
  }

  /* ---------- Social buttons (demo) ---------- */
  document.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.provider;
      const email = "demo@" + provider.toLowerCase() + ".com";
      const users = getUsers();
      let user = users.find((u) => u.email === email);
      if (!user) {
        user = {
          firstName: provider,
          lastName: "User",
          email: email,
          password: "",
          provider: provider,
          createdAt: new Date().toISOString(),
        };
        users.push(user);
        saveUsers(users);
      }
      setSession(user);
      redirectToDashboard();
    });
  });

  /* ============================================================
     LOGIN FORM
     ============================================================ */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");

      let valid = true;
      if (!email.value || !email.checkValidity()) {
        setError("loginEmail", "Please enter a valid email address.");
        valid = false;
      } else {
        setError("loginEmail", "");
      }

      if (!password.value) {
        setError("loginPassword", "Please enter your password.");
        valid = false;
      } else {
        setError("loginPassword", "");
      }

      if (!valid) return;

      hideAlert("loginAlert");
      setLoading(loginForm, true);

      // Simulate a network request for a natural UX.
      setTimeout(() => {
        const users = getUsers();
        const user = users.find((u) => u.email.toLowerCase() === email.value.trim().toLowerCase());

        if (!user || user.password !== password.value) {
          setLoading(loginForm, false);
          showAlert("loginAlert", "Invalid email or password. Please try again, or create an account.");
          return;
        }

        setLoading(loginForm, false);
        setSession({ ...user, lastLogin: new Date().toISOString() });
        redirectToDashboard();
      }, 700);
    });
  }

  /* ============================================================
     SIGNUP FORM
     ============================================================ */
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const firstName = document.getElementById("signupFirstName");
      const lastName = document.getElementById("signupLastName");
      const email = document.getElementById("signupEmail");
      const password = document.getElementById("signupPassword");
      const terms = document.getElementById("signupTerms");

      let valid = true;

      if (!firstName.value.trim()) {
        setError("signupFirstName", "Please enter your first name.");
        valid = false;
      } else {
        setError("signupFirstName", "");
      }

      if (!lastName.value.trim()) {
        setError("signupLastName", "Please enter your last name.");
        valid = false;
      } else {
        setError("signupLastName", "");
      }

      if (!email.value || !email.checkValidity()) {
        setError("signupEmail", "Please enter a valid email address.");
        valid = false;
      } else {
        setError("signupEmail", "");
      }

      if (!password.value || password.value.length < 8) {
        setError("signupPassword", "Password must be at least 8 characters.");
        valid = false;
      } else {
        setError("signupPassword", "");
      }

      if (!terms.checked) {
        setError("signupTerms", "Please accept the Terms of Service to continue.");
        valid = false;
      } else {
        setError("signupTerms", "");
      }

      if (!valid) return;

      hideAlert("signupAlert");
      setLoading(signupForm, true);

      // Simulate account creation.
      setTimeout(() => {
        const users = getUsers();
        const normalized = email.value.trim().toLowerCase();

        if (users.some((u) => u.email.toLowerCase() === normalized)) {
          setLoading(signupForm, false);
          showAlert("signupAlert", "An account with this email already exists. Please sign in instead.");
          return;
        }

        const newUser = {
          firstName: firstName.value.trim(),
          lastName: lastName.value.trim(),
          email: normalized,
          password: password.value,
          provider: "email",
          createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        saveUsers(users);
        setSession({ ...newUser, lastLogin: new Date().toISOString() });

        setLoading(signupForm, false);
        showAlert("signupAlert", "Account created! Redirecting to your dashboard…", "success");
        setTimeout(redirectToDashboard, 800);
      }, 800);
    });
  }
})();