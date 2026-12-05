/* Ashima Empowers v12 (from v8-v11): prices and buy buttons, emergency pop-up, videos, menu, sliders, reveal, forms,
   and v12's rule for everything that pops up: one thing at a time (phone dock, emergency notice, the "Stay close" card). */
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
  const burger = $(".burger"), menu = $("#menu"), navEl = $(".nav");
  const setMenu = (open) => {
    if (!menu) return;
    if (open && navEl) document.documentElement.style.setProperty("--menuh", Math.max(240, innerHeight - navEl.getBoundingClientRect().bottom) + "px");
    menu.classList.toggle("open", open); document.body.classList.toggle("locked", open);
    if (burger) { burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Menu"); }
    if (open) document.dispatchEvent(new Event("ae:busy"));
  };
  if (burger) burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  if (menu) menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu && menu.classList.contains("open")) setMenu(false); });
  matchMedia("(min-width: 1181px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
  /* header shadow once the page moves */
  const navShadow = () => navEl && navEl.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", navShadow, { passive: true }); navShadow();
  /* the hero video: the play button shows only once Ashima's video exists (site-settings.js "vsl") */
  $$("[data-vsl]").forEach((b) => { b.hidden = !S.vsl; });
  /* the orbit around the hero photo holds still for reduced motion */
  if (calm) $$("svg.orbit").forEach((o) => { if (o.pauseAnimations) o.pauseAnimations(); });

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
  const hashOpen = () => { const d = $("#emergency"); if (location.hash === "#emergency" && d && !d.open) d.showModal(); };
  hashOpen(); addEventListener("hashchange", hashOpen);                  // direct link to the pop-up, also from the same page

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

  /* ---------- v12: the numbers under the hero count up once they are on screen ---------- */
  const counters = $$("[data-count]");
  if (counters.length && !calm && "IntersectionObserver" in window) {
    const run = (el) => {
      const m = el.textContent.trim().match(/^([\d.]+)(.*)$/); if (!m) return;
      const to = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, suf = m[2], t0 = performance.now(), dur = 1600;
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const cio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { run(en.target); cio.unobserve(en.target); } }), { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  }
  $$(".node").forEach((n) => { if (!io || calm) n.classList.add("in"); });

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

  /* ---------- v12: everything that pops up takes its turn (Harsh 5 Dec: on the phone the "Stay close" sheet,
     the emergency notice and the dock all showed at once). Rules:
     - phones: the dock (after half a screen) is the only thing that stays. The emergency notice comes and goes.
       The "Stay close" card shows once, small, above the dock, and never with the notice.
     - desktop: the bottom bar with the most popular call, the "Stay close" card once (bottom left), the exit pop-up once.
     - nothing pops up while the menu or a dialog is open, and nothing on the pay page.
     ?pop=join|exit|bar and ?nudge=1 show them straight away for checking. ---------- */
  const qs = new URLSearchParams(location.search), force = qs.get("pop"), testNudge = qs.get("nudge");
  const quiet = !!$(".paypage");
  const seen = (k) => { try { return sessionStorage.getItem("ae-pop-" + k); } catch (e) { return null; } };
  const mark = (k) => { try { sessionStorage.setItem("ae-pop-" + k, "1"); } catch (e) {} };
  const join = $("#pop-join"), exitPop = $("#pop-exit"), bar = $("#pop-bar"), nudge = $("#enudge"), dock = $(".dock");
  const phone = matchMedia("(max-width: 760px)"), small = matchMedia("(max-width: 900px)");
  const menuOpen = () => !!(menu && menu.classList.contains("open"));
  const modalOpen = () => $$("dialog[open]").some((d) => d !== join);
  const joinOpen = () => !!(join && join.open);
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-popdone]"); if (t) mark(t.dataset.popdone); });

  /* the dock (phones): after half a screen; it steps aside while the keyboard is up */
  if (dock) {
    let typing = false;
    const dk = () => dock.classList.toggle("on", scrollY > innerHeight * 0.5 && !typing && !menuOpen());
    addEventListener("scroll", dk, { passive: true }); dk();
    document.addEventListener("focusin", (e) => { if (e.target.matches("input,textarea,select")) { typing = true; dk(); } });
    document.addEventListener("focusout", () => { typing = false; setTimeout(dk, 50); });
    document.addEventListener("ae:busy", dk);
    if (menu) new MutationObserver(dk).observe(menu, { attributes: true, attributeFilter: ["class"] });
  }

  /* the emergency notice (phones and tablets): 12 s after landing, then about every 30 s, 7 s each time, 6 times at most */
  let hideNudge = () => {}, quietUntil = 0; /* quietUntil: a 15 s pause after the "Stay close" card leaves, so things never chase each other */
  if (nudge && !quiet) {
    const navh = () => { if (navEl) document.documentElement.style.setProperty("--navh", navEl.offsetHeight + "px"); };
    navh(); addEventListener("resize", navh);
    let stop = false, shown = 0, timer;
    try { stop = !testNudge && !!sessionStorage.getItem("ae-nudge-off"); } catch (e) {}
    const stripOn = () => { if (!ebar) return false; const r = ebar.getBoundingClientRect(); return r.bottom > 0 && r.height > 0; };
    const canShow = () => small.matches && Date.now() > quietUntil && !(bar && bar.classList.contains("on")) && !modalOpen() && !joinOpen() && !menuOpen() && !stripOn() && document.visibilityState === "visible";
    hideNudge = () => { nudge.classList.remove("on"); setTimeout(() => { if (!nudge.classList.contains("on")) nudge.hidden = true; }, 450); };
    const cycle = (wait) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (stop) return;
        if (!canShow()) { cycle(4000); return; }
        nudge.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => nudge.classList.add("on")));
        shown += 1;
        timer = setTimeout(() => { hideNudge(); if (shown < 6) cycle(30000); }, 7000);
      }, wait);
    };
    if (!stop) cycle(testNudge ? 600 : 12000);
    document.addEventListener("ae:busy", hideNudge);
    $(".x", nudge).addEventListener("click", () => { stop = true; clearTimeout(timer); hideNudge(); try { sessionStorage.setItem("ae-nudge-off", "1"); } catch (e) {} });
    $("a", nudge).addEventListener("click", () => { stop = true; clearTimeout(timer); hideNudge(); });
  }

  /* desktop bottom bar: the most popular call, once the visitor is past the first screen */
  let barOn = false;
  const showBar = (v) => { if (!bar || phone.matches) return; if (v) { hideNudge(); bar.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add("on"))); } else bar.classList.remove("on"); };
  if (bar && !quiet) {
    const past = () => { if (scrollY > innerHeight * 0.9 && (!seen("bar") || force === "bar")) { removeEventListener("scroll", past); barOn = true; if (!joinOpen()) showBar(true); } };
    addEventListener("scroll", past, { passive: true });
    $(".x", bar).addEventListener("click", () => { mark("bar"); barOn = false; showBar(false); setTimeout(() => { bar.hidden = true; }, 500); });
    if (force === "bar") past();
  }

  /* "Not ready for a call? Stay close": once, after 30 s on the page AND half the page read. A small card, not a cover.
     Not on the coaching page (its one job is the application). It leaves by itself after 25 s. */
  if (join && !quiet && !$("#apply-form")) {
    let t0 = Date.now(), auto;
    const closeJoin = () => { clearTimeout(auto); if (join.open) join.close(); };
    join.addEventListener("close", () => { mark("join"); quietUntil = Date.now() + 15000; if (barOn) showBar(true); });
    const tryJoin = (forced) => {
      if (join.open || (!forced && (seen("join") || Date.now() - t0 < 30000 || menuOpen() || modalOpen()))) return false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (!forced && !(max > 0 && scrollY > max * 0.45)) return false;
      hideNudge(); showBar(false); mark("join");
      join.show(); auto = setTimeout(closeJoin, 25000);
      return true;
    };
    const onScroll = () => { if (tryJoin(false)) removeEventListener("scroll", onScroll); };
    addEventListener("scroll", onScroll, { passive: true });
    setTimeout(() => onScroll(), 30500);
    if (force === "join") tryJoin(true);
  }

  /* exit intent: desktop only (a mouse leaving through the top). Phones never get it: a flick up is not leaving. */
  if (exitPop && !quiet && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const t0 = Date.now();
    document.addEventListener("mouseout", (e) => {
      if (e.relatedTarget || e.clientY > 0 || Date.now() - t0 < 8000 || seen("exit") || modalOpen() || menuOpen()) return;
      if (join && join.open) join.close();
      mark("exit"); exitPop.showModal();
    });
  }
  if (force === "exit" && exitPop) exitPop.showModal();
  document.addEventListener("click", (e) => { if (e.target.closest("[data-close]") && join && join.open && e.target.closest("#pop-join")) join.close(); });
})();
