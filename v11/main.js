/* Ashima Empowers v11 (from v8/v10): prices and buy buttons, emergency pop-up, videos, menu, sliders, reveal, forms, pop-ups, phone dock, emergency notice. */
(() => {
  const S = window.SITE || { prices: {}, links: {}, labels: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const ext = (el, url) => { el.href = url; el.target = "_blank"; el.rel = "noopener"; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- prices, links, buy buttons ---------- */
  $$("[data-price]").forEach((el) => { const p = S.prices[el.dataset.price]; if (p) el.textContent = p; });
  $$("[data-reviews]").forEach((el) => { if (S.reviews) el.textContent = S.reviews; });
  $$("[data-social]").forEach((el) => { const n = (S.social || {})[el.dataset.social]; if (n) el.textContent = n; else el.remove(); });
  $$("[data-link]").forEach((el) => { const u = S.links[el.dataset.link]; if (u) ext(el, u); });
  $$("[data-buy]").forEach((el) => { const k = el.dataset.buy; ext(el, S.links[k] || wa("Hi Ashima, I would like to book " + (S.labels[k] || "a call") + ".")); });
  $$("[data-wa]").forEach((el) => ext(el, wa("Hi Ashima, I have a question.")));
  $$("[data-email]").forEach((el) => { if (S.email) { el.href = "mailto:" + S.email; el.textContent = S.email; } });

  /* ---------- the emergency strip's height, so the sticky header sits right under it ---------- */
  const ebar = $(".ebar");
  const ebh = () => { if (ebar) document.documentElement.style.setProperty("--ebh", ebar.offsetHeight + "px"); };
  ebh(); addEventListener("resize", ebh);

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

  /* ---------- sliders: swipe on touch, buttons + progress on every screen ---------- */
  $$(".slider").forEach((sl) => {
    const track = $(".track", sl), prev = $(".prev", sl), next = $(".next", sl), count = $(".scount", sl), bar = $(".sbar", sl);
    const items = [...track.children];
    const step = () => { const a = items[0], b = items[1]; return b ? b.offsetLeft - a.offsetLeft : track.clientWidth; };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const x = track.scrollLeft;
      const first = Math.min(items.length, Math.round(x / step()) + 1);
      const shown = Math.max(1, Math.floor((track.clientWidth + 22) / step()));
      if (count) count.textContent = `${first} / ${items.length}`;
      if (prev) prev.disabled = x <= 2;
      if (next) next.disabled = x >= max - 2;
      if (bar) { const w = Math.min(100, (shown / items.length) * 100); bar.style.setProperty("--sw", w + "%"); bar.style.setProperty("--sx", (max > 0 ? (x / max) * (100 / w * 100 - 100) : 0) + "%"); }
    };
    const go = (dir) => track.scrollBy({ left: dir * step(), behavior: calm ? "auto" : "smooth" });
    if (prev) prev.addEventListener("click", () => go(-1));
    if (next) next.addEventListener("click", () => go(1));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } });
    addEventListener("resize", update);
    update();
  });

  /* ---------- long reviews: show "Read all" only when the text is cut ---------- */
  const markLong = () => $$(".rcard").forEach((c) => { const q = $("blockquote", c); if (!c.classList.contains("open")) c.classList.toggle("long", q.scrollHeight > q.clientHeight + 2); });
  document.addEventListener("click", (e) => {
    const m = e.target.closest(".rcard .more");
    if (m) { const c = m.closest(".rcard"); const open = c.classList.toggle("open"); m.textContent = open ? "Show less" : "Read more"; m.setAttribute("aria-expanded", open); }
  });
  markLong(); addEventListener("resize", markLong);

  /* ---------- phone: long stories in the "hardest battles" rows fold to 3 lines (4 Dec call 86:34, the page felt long on the phone) ---------- */
  $$(".why .prow .seen").forEach((p) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tlink smore"; b.textContent = "Read the story"; b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", () => { const o = p.classList.toggle("open"); b.textContent = o ? "Show less" : "Read the story"; b.setAttribute("aria-expanded", o); });
    p.insertAdjacentElement("afterend", b);
  });
  const markStories = () => $$(".why .prow .seen").forEach((p) => { if (!p.classList.contains("open")) p.classList.toggle("cut", p.scrollHeight > p.clientHeight + 2); });
  markStories(); addEventListener("resize", markStories);
  /* phone: only two rows show, the other six wait under "Six more stories" (4 Dec call 86:27: "this portion is extra" on the phone) */
  if (matchMedia("(max-width: 640px)").matches) {
    const box = $(".pains"), more = box && $(".pmore", box), sum = more && $("summary", more);
    if (box && more && sum) {
      [...box.querySelectorAll(":scope > .prow")].slice(2).reverse().forEach((r) => { r.classList.remove("rv"); r.classList.add("in"); sum.after(r); });
      sum.textContent = "Six more stories";
    }
  }
  if (document.fonts) document.fonts.ready.then(markLong);

  /* ---------- reveal on scroll + the journey line ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }) : null;
  $$(".rv, .journey").forEach((el) => { if (io && !calm) io.observe(el); else el.classList.add("in"); });

  /* ---------- footer sign-up ---------- */
  $$(".joinform").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    // NOT CONNECTED YET: send first name, last name and mobile to Brevo before launch (25 Nov call, item 22).
    console.log("Sign-up (not sent anywhere yet):", Object.fromEntries(new FormData(f).entries()));
    f.classList.add("sent");
  }));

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
    // Harsh 5 Dec: after the form, applicants go straight to the 45-minute $99 reading (its own Stripe link, only for applicants).
    const next = S.links["coach-reading-45"], note = card.querySelector(".redir");
    if (next) { if (note) note.textContent = "Taking you to book your reading..."; setTimeout(() => location.assign(next), 3500); }
  });

  /* ---------- pop-ups: one normal (after 35 s or half the page), one exit intent, one bottom bar ----------
     Each shows once per visit (sessionStorage). Never two at once. ?pop=join|exit|bar shows one for checking. */
  (() => {
    if (document.querySelector(".paypage")) return;    // no pop-ups on the pay page (5 Dec)
    const q = new URLSearchParams(location.search), force = q.get("pop");
    const key = (k) => "ae-pop-" + k;
    const seen = (k) => { try { return sessionStorage.getItem(key(k)); } catch (e) { return null; } };
    const mark = (k) => { try { sessionStorage.setItem(key(k), "1"); } catch (e) {} };
    const busy = () => !!document.querySelector("dialog[open]");
    let last = 0;
    const open = (id, k) => {
      const d = document.getElementById(id);
      if (!d || busy() || (force !== k && (seen(k) || Date.now() - last < 20000))) return;
      mark(k); last = Date.now(); d.showModal();
    };
    document.addEventListener("click", (e) => { const t = e.target.closest("[data-popdone]"); if (t) mark(t.dataset.popdone); });
  
    // 1. normal pop-up
    const join = () => open("pop-join", "join");
    setTimeout(join, 35000);
    const half = () => { const max = document.documentElement.scrollHeight - innerHeight; if (max > 0 && scrollY > max * 0.5) { removeEventListener("scroll", half); join(); } };
    addEventListener("scroll", half, { passive: true });
  
    // 2. exit intent: the mouse leaves through the top of the window, or (touch) a fast flick back up after reading a while
    const t0 = Date.now();
    const exit = () => { if (Date.now() - t0 > 8000) open("pop-exit", "exit"); };
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY <= 0) exit(); });
    if (matchMedia("(hover: none)").matches) {
      let y0 = scrollY, ts = performance.now();
      addEventListener("scroll", () => { const t = performance.now(), y = scrollY; if ((y0 - y) / Math.max(1, t - ts) > 2.2 && y > innerHeight * 1.5) exit(); y0 = y; ts = t; }, { passive: true });
    }
  
    // 3. bottom bar: slides up once the visitor is past the first screen, stays until closed or used.
    //    v11: wider screens only; phones get the slim dock below instead (Harsh 5 Dec: three bars stacked on the phone was too much).
    const bar = document.getElementById("pop-bar");
    if (bar && !matchMedia("(max-width: 760px)").matches) {
      const show = () => { if (seen("bar") && force !== "bar") return; bar.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add("on"))); };
      const past = () => { if (scrollY > innerHeight * 0.9) { removeEventListener("scroll", past); show(); } };
      addEventListener("scroll", past, { passive: true });
      $(".x", bar).addEventListener("click", () => { mark("bar"); bar.classList.remove("on"); setTimeout(() => { bar.hidden = true; }, 500); });
      if (force === "bar") show();
    }
    if (force === "join") join();
    if (force === "exit") open("pop-exit", "exit");
  })();

  /* ---------- v11: phone dock (WhatsApp + the most popular call), shown once the visitor is past the first half screen ---------- */
  const dock = $(".dock");
  if (dock) {
    const dk = () => dock.classList.toggle("on", scrollY > innerHeight * 0.5);
    addEventListener("scroll", dk, { passive: true }); dk();
  }

  /* ---------- v11: the emergency notice. Phones and tablets (up to 900px), where the emergency strip scrolls away.
     Pops in under the header 10 s after landing, stays 7 s, comes back about every 30 s (6 times at most),
     never while a pop-up or the menu is open or while the strip itself is on screen. Closing it stops it for the visit.
     ?nudge=1 shows it after 0.6 s for checking. ---------- */
  const nudge = $("#enudge");
  if (nudge && !document.querySelector(".paypage")) {
    const nav = $(".nav");
    const navh = () => { if (nav) document.documentElement.style.setProperty("--navh", nav.offsetHeight + "px"); };
    navh(); addEventListener("resize", navh);
    const small = matchMedia("(max-width: 900px)");
    const test = new URLSearchParams(location.search).get("nudge");
    let stop = false, shown = 0, timer;
    try { stop = !test && !!sessionStorage.getItem("ae-nudge-off"); } catch (e) {}
    const stripOn = () => { if (!ebar) return false; const r = ebar.getBoundingClientRect(); return r.bottom > 0 && r.height > 0; };
    const canShow = () => small.matches && !document.querySelector("dialog[open]") && !(menu && menu.classList.contains("open")) && !stripOn();
    const hide = () => { nudge.classList.remove("on"); setTimeout(() => { if (!nudge.classList.contains("on")) nudge.hidden = true; }, 520); };
    const cycle = (wait) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (stop) return;
        if (!canShow()) { cycle(4000); return; }
        nudge.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => nudge.classList.add("on")));
        shown += 1;
        timer = setTimeout(() => { hide(); if (shown < 6) cycle(30000); }, 7000);
      }, wait);
    };
    if (!stop) cycle(test ? 600 : 10000);
    $(".x", nudge).addEventListener("click", () => { stop = true; clearTimeout(timer); hide(); try { sessionStorage.setItem("ae-nudge-off", "1"); } catch (e) {} });
    $("a", nudge).addEventListener("click", () => { stop = true; clearTimeout(timer); hide(); });
  }
})();
