(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.SITE_CONFIG || {};
  document.documentElement.classList.add("js");

  /* ---------- informations personnelles (config.js) ---------- */
  const isWeb = (u) => /^https:\/\//i.test(u || "");

  function makeLink(href, external) {
    const a = document.createElement("a");
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  ["linkedin", "github"].forEach((key) => {
    if (!isWeb(cfg[key])) return;
    const social = $(`[data-social="${key}"]`);
    if (social) {
      const a = makeLink(cfg[key], true);
      a.append(...social.childNodes);
      a.querySelector("small")?.remove();
      social.replaceWith(a);
    }
    const slot = $(`[data-contact="${key}"]`);
    if (slot) {
      const a = makeLink(cfg[key], true);
      a.textContent = cfg[key].replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
      slot.replaceChildren(a);
    }
  });

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email || "")) {
    const a = makeLink(`mailto:${cfg.email}`);
    a.textContent = cfg.email;
    $('[data-contact="email"]')?.replaceChildren(a);
  }

  const cv = $("[data-cv]");
  if (cfg.cv) {
    cv.href = cfg.cv;
    cv.setAttribute("download", "CV-Ouoba-Williams.pdf");
    $("[data-cv-note]").hidden = true;
  } else {
    cv.setAttribute("role", "link");
    cv.setAttribute("aria-disabled", "true");
  }

  const photo = $("[data-photo]");
  if (cfg.photo && photo.getAttribute("src") !== cfg.photo) {
    const probe = new Image();
    probe.onload = () => { photo.src = cfg.photo; };
    probe.src = cfg.photo;
  }

  if (isWeb(cfg.certificat)) {
    const a = makeLink(cfg.certificat, true);
    a.textContent = "Vérifier le certificat";
    const slot = $("[data-certificat]");
    slot.replaceChildren(a);
    slot.hidden = false;
  }

  /* ---------- projets : badges et fenêtre « En savoir plus » ---------- */
  const projects = window.PROJECTS || {};
  const contexts = {
    professionnel: "Projet professionnel",
    personnel: "Projet personnel",
    laboratoire: "Projet de laboratoire"
  };
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const EMPTY = "En cours de documentation.";
  const dlg = $("#projet");

  const block = (title, value, cls) => {
    const s = el("section", "dlg-block");
    s.append(el("h4", "", title));
    if (!value || !value.length) s.append(el("p", "empty", EMPTY));
    else if (typeof value === "string") s.append(el("p", "", value));
    else {
      const ul = el("ul", cls || "list");
      value.forEach((v) => ul.append(el("li", "", v)));
      s.append(ul);
    }
    return s;
  };

  const captures = (items) => {
    const s = el("section", "dlg-block");
    s.append(el("h4", "", "Captures d’écran"));
    const grid = el("div", "shots");
    if (items && items.length) {
      items.forEach((c) => {
        const fig = el("figure");
        const a = el("a");
        a.href = c.src; a.target = "_blank"; a.rel = "noopener";
        const img = el("img");
        img.loading = "lazy"; img.decoding = "async";
        img.src = c.src; img.alt = c.legende || "Capture d’écran du projet";
        a.append(img);
        fig.append(a);
        if (c.legende) fig.append(el("figcaption", "", c.legende));
        grid.append(fig);
      });
    } else {
      grid.append(el("div", "shot-empty", "Capture à venir"), el("div", "shot-empty", "Capture à venir"));
    }
    s.append(grid);
    return s;
  };

  const openProject = (card) => {
    const d = projects[card.dataset.projet] || {};
    const img = $("img", card).cloneNode();
    img.alt = "Schéma illustratif du projet";
    img.loading = "eager";
    const title = el("h3", "", $("h3", card).textContent);
    title.id = "projet-titre";
    $(".dlg", dlg).replaceChildren(
      img,
      el("p", "badge", contexts[d.type] || "Contexte à préciser"),
      title,
      block("Contexte du projet", d.contexte),
      block("Objectifs", d.objectifs),
      block("Architecture technique", d.architecture),
      block("Technologies utilisées", d.technologies, "tags"),
      block("Étapes de réalisation", d.etapes, "list steps"),
      block("Difficultés rencontrées", d.difficultes),
      block("Résultats obtenus", d.resultats),
      captures(d.captures)
    );
    dlg.showModal();
    dlg.scrollTop = 0;
  };

  $$("[data-projet]").forEach((card) => {
    const label = contexts[projects[card.dataset.projet]?.type];
    if (label) $("[data-badge]", card).textContent = label;
    card.addEventListener("click", () => {
      if (!String(getSelection())) openProject(card);
    });
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });

  /* ---------- « Discutons de votre projet » : objet prérempli ---------- */
  let autoSubject = "";
  $$("[data-objet]").forEach((link) =>
    link.addEventListener("click", () => {
      const field = $("#objet");
      if (field.value && field.value !== autoSubject) return;
      field.value = autoSubject = link.dataset.objet;
    })
  );

  /* ---------- menu mobile ---------- */
  const burger = $(".burger");
  const menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".topbar")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); }
  });

  /* ---------- apparition au défilement ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- section active et retour en haut ---------- */
  const sections = $$("main section[id]");
  const links = $$("#menu a");
  const toTop = $(".to-top");
  const update = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections[0].id;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = s.id; });
    if (atEnd) current = sections[sections.length - 1].id;
    links.forEach((a) => {
      if (a.hash === `#${current}`) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    toTop.classList.toggle("show", scrollY > 600);
  };
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  update();

  /* animation du schéma en pause hors écran */
  const hero = $(".hero");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => hero.classList.toggle("paused", !en.isIntersecting)).observe(hero);
  }

  /* ---------- formulaire Netlify ---------- */
  const form = $('form[name="contact"]');
  const status = $(".status", form);
  const submit = $('button[type="submit"]', form);
  const say = (msg, type) => { status.textContent = msg; status.className = `status ${type}`; };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    say("Envoi en cours…", "");
    submit.disabled = true;
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      say("Merci, votre message a bien été envoyé. Je vous répondrai dès que possible.", "ok");
    } catch {
      say("L’envoi a échoué. Vérifiez votre connexion puis réessayez.", "err");
    } finally {
      submit.disabled = false;
    }
  });

  $("[data-year]").textContent = new Date().getFullYear();
})();
