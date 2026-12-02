/* Ashima Empowers v5: prices and buy buttons, emergency pop-up, videos, menu, application form. */
(() => {
  const S = window.SITE || { prices: {}, links: {}, labels: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const ext = (el, url) => { el.href = url; el.target = "_blank"; el.rel = "noopener"; };

  /* ---------- prices, links, buy buttons ---------- */
  $$("[data-price]").forEach((el) => { const p = S.prices[el.dataset.price]; if (p) el.textContent = p; });
  $$("[data-reviews]").forEach((el) => { if (S.reviews) el.textContent = S.reviews; });
  $$("[data-link]").forEach((el) => { const u = S.links[el.dataset.link]; if (u) ext(el, u); });
  $$("[data-buy]").forEach((el) => { const k = el.dataset.buy; ext(el, S.links[k] || wa("Hi Ashima, I would like to book " + (S.labels[k] || "a call") + ".")); });
  $$("[data-wa]").forEach((el) => ext(el, wa("Hi Ashima, I have a question.")));
  $$("[data-email]").forEach((el) => { if (S.email) { el.href = "mailto:" + S.email; el.textContent = S.email; } });

  /* ---------- menu ---------- */
  const burger = $(".burger"), menu = $("#menu");
  if (burger) burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));

  /* ---------- pop-ups and videos ---------- */
  const toast = $(".toast");
  const say = (t) => { toast.textContent = t; toast.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove("on"), 3200); };
  const vbox = $("#vbox"), vvid = $("#vbox video");
  const playIn = (src, wide) => { $(".vbox", vbox).classList.toggle("wide", !!wide); vvid.src = src; vbox.showModal(); vvid.play().catch(() => {}); };
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); const d = document.getElementById(o.dataset.open); if (d && !d.open) d.showModal(); return; }
    const c = e.target.closest("[data-close]");
    if (c) { c.closest("dialog").close(); return; }
    if (e.target.tagName === "DIALOG") { e.target.close(); return; }      // click on the backdrop
    const v = e.target.closest("[data-video]");
    if (v) { playIn(v.dataset.video); return; }
    const vs = e.target.closest("[data-vsl]");
    if (vs) { S.vsl ? playIn(S.vsl, true) : say("Ashima's video is being recorded. It will play here soon."); }
  });
  vbox.addEventListener("close", () => { vvid.pause(); vvid.removeAttribute("src"); vvid.load(); });
  if (location.hash === "#emergency") $("#emergency").showModal();       // direct link to the pop-up

  /* ---------- coaching application ---------- */
  const form = $("#apply-form");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (form.elements.website && form.elements.website.value) return;    // spam trap
    // NOT CONNECTED YET: send these answers to Brevo and the leads log before launch,
    // the same way the current live site's main.js does (brevoApply + leadsLog).
    const fd = new FormData(form), data = Object.fromEntries(fd.entries());
    data.cost = fd.getAll("cost").join(", "); data.tried = fd.getAll("tried").join(", ");
    console.log("Application (not sent anywhere yet):", data);
    const card = form.closest(".formcard"); card.classList.add("sent"); card.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
