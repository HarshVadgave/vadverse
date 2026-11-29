/* ---- Configuration: change the CodePrint destination here ---- */
const CODEPRINT_URL = "https://harshvadgave.github.io/vadverse-codeprint/";

(function () {
  const root = document.documentElement, KEY = "vadverse-theme";
  const btn = document.getElementById("theme");
  const stored = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = (t) => { root.dataset.theme = t; btn.setAttribute("aria-pressed", t === "light"); };
  set(stored() || "light");
  btn.addEventListener("click", () => {
    const n = root.dataset.theme === "dark" ? "light" : "dark";
    set(n); try { localStorage.setItem(KEY, n); } catch (e) {}
  });

  const link = document.getElementById("codeprint-link"), note = document.getElementById("codeprint-note");
  if (CODEPRINT_URL) {
    link.href = CODEPRINT_URL;
  } else {
    link.removeAttribute("href"); link.setAttribute("aria-disabled", "true");
    note.hidden = false;
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();
