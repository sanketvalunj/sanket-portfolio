/* =========================================================
   Sanket Valunj — Portfolio
   GSAP + ScrollTrigger + Lenis (all bundled in js/vendor)
   ========================================================= */
gsap.registerPlugin(ScrollTrigger);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const FINE = matchMedia("(pointer: fine)").matches;
const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DESKTOP_MQ = "(min-width: 900px)";

/* ---------------- EDIT ME: rotating roles & stack data ---------------- */
const ROLES = ["Full-Stack Developer.", "LLM Systems Builder.", "Optimisation Nerd.", "Hackathon Finalist."];

const STACK_JSON = [
  ["{", "p"], ["\n  ", ""], ['"ai"', "k"], [": [", "p"], ['"LLMs"', "s"], [", ", "p"], ['"RAG"', "s"], [", ", "p"], ['"LangGraph"', "s"], ["],", "p"],
  ["\n  ", ""], ['"backend"', "k"], [": [", "p"], ['"FastAPI"', "s"], [", ", "p"], ['"Node"', "s"], ["],", "p"],
  ["\n  ", ""], ['"frontend"', "k"], [": [", "p"], ['"Next.js"', "s"], [", ", "p"], ['"React"', "s"], ["],", "p"],
  ["\n  ", ""], ['"data"', "k"], [": [", "p"], ['"PostgreSQL"', "s"], [", ", "p"], ['"Elastic"', "s"], ["],", "p"],
  ["\n  ", ""], ['"lang"', "k"], [": [", "p"], ['"Python"', "s"], [", ", "p"], ['"C++"', "s"], ["]", "p"],
  ["\n}", "p"],
];

const STACK = [
  { n: "Python", a: "Py", t: "My default language for ML pipelines, FastAPI services and optimisation with OR-Tools." },
  { n: "C++", a: "C+", t: "Competitive programming on LeetCode, Codeforces and CodeChef, plus DSA fundamentals." },
  { n: "JavaScript", a: "JS", t: "Interactive front ends and Node tooling, including this site." },
  { n: "SQL", a: "SQ", t: "Schema design and queries across PostgreSQL and MySQL." },
  { n: "LLMs", a: "AI", t: "Air-gapped LLM playbook generation in Garud-Drishti; advisory reasoning in Nex-AI." },
  { n: "RAG", a: "RG", t: "Grounding model answers in documents and telemetry instead of guesses." },
  { n: "LangGraph", a: "LG", t: "Multi-agent orchestration: Risk, Compliance and Business Impact agents working together." },
  { n: "LangChain", a: "LC", t: "Chains and tools behind Nex-AI's multilingual farmer advisory." },
  { n: "FastAPI", a: "FA", t: "The backend for all three of my main projects: fast, typed, async APIs." },
  { n: "Next.js", a: "N", t: "Dashboards for incident response and railway planning." },
  { n: "React", a: "Re", t: "Component-driven UIs, including Vajra's planning interface." },
  { n: "Node.js", a: "No", t: "JavaScript services and tooling around REST APIs." },
  { n: "PostgreSQL", a: "PG", t: "The main relational store for Vajra and Garud-Drishti." },
  { n: "Elasticsearch", a: "ES", t: "Indexing and searching multi-source security telemetry at speed." },
  { n: "OR-Tools", a: "OR", t: "CP-SAT models that merged department requests and cut corridor closures from 3 to 1." },
  { n: "Git", a: "Gt", t: "Version control and collaboration on every team project and hackathon." },
];

/* ---------------- Smooth scroll ---------------- */
const lenis = new Lenis({ lerp: REDUCED_MOTION ? 1 : 0.13, smoothWheel: !REDUCED_MOTION });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

/* ---------------- Split hero name into letters ---------------- */
(function split() {
  const h = $(".hero-name");
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...n.textContent].forEach(ch => {
          const s = document.createElement("span");
          s.className = "ch"; s.textContent = ch; frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeName !== "BR") walk(n);
    });
  };
  walk(h);
})();

/* ---------------- Loader → intro ---------------- */
function runLoader() {
  if (REDUCED_MOTION) {
    $("#loader").remove();
    document.body.classList.remove("is-loading");
    lenis.start();
    lenis.resize();
    ScrollTrigger.refresh();
    typeTerminal();
    return;
  }
  const o = { v: 0 };
  const tl = gsap.timeline();
  tl.to(o, { v: 100, duration: 2, ease: "power2.inOut",
    onUpdate: () => { $("#loadNum").textContent = Math.round(o.v); $("#loadBar").style.width = o.v + "%"; } })
    .to(".loader-inner", { opacity: 0, y: -30, duration: .5, ease: "power2.in" })
    .to(".lp1", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "<.2")
    .to(".lp2", { yPercent: 100, duration: 1, ease: "expo.inOut" }, "<")
    .add(() => { $("#loader").remove(); document.body.classList.remove("is-loading"); lenis.start(); lenis.resize(); ScrollTrigger.refresh(); })
    .add(intro(), "-=.7");
}

function intro() {
  const tl = gsap.timeline();
  tl.from("#heroImg", { opacity: 0, duration: 1.2, ease: "expo.out" })
    .from(".nav", { y: -90, opacity: 0, duration: 1, ease: "expo.out" }, "<.2")
    .from(".hello", { y: 20, opacity: 0, duration: .7 }, "<.2")
    .from(".hero-name .ch", { yPercent: 100, opacity: 0, stagger: .035, duration: .8, ease: "expo.out" }, "<.1")
    .from(".hero-role", { y: 30, opacity: 0, duration: .8, ease: "expo.out" }, "-=.6")
    .from(".hero-line", { y: 24, opacity: 0, stagger: .12, duration: .8, ease: "expo.out" }, "-=.5")
    .from(".hero-cta > *, .hero-social", { y: 20, opacity: 0, stagger: .1, duration: .7 }, "-=.5")
    .from("#terminal", { x: 50, opacity: 0, duration: .8, ease: "expo.out", onComplete: typeTerminal }, "-=.8")
    .from(".scroll-cue", { opacity: 0, duration: .6 }, "-=.4")
    .add(() => { if (!REDUCED_MOTION) rolesLoop(); });
  return tl;
}

/* ---------------- Rotating roles ---------------- */
function rolesLoop() {
  const box = $("#roleSwap");
  let i = 0;
  setInterval(() => {
    i = (i + 1) % ROLES.length;
    const old = box.firstElementChild;
    const nu = document.createElement("span");
    nu.textContent = ROLES[i];
    nu.style.position = "absolute"; nu.style.left = 0; nu.style.top = 0;
    box.appendChild(nu);
    gsap.timeline()
      .to(box, { width: measure(nu), duration: .6, ease: "expo.inOut" }, 0)
      .to(old, { yPercent: -110, opacity: 0, duration: .6, ease: "expo.inOut" }, 0)
      .fromTo(nu, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: "expo.inOut" }, 0)
      .add(() => { old.remove(); nu.style.position = ""; });
  }, 2600);
  const measure = el => el.getBoundingClientRect().width;
  box.style.width = measure(box.firstElementChild) + "px";
}

/* ---------------- Terminal typing ---------------- */
function typeTerminal() {
  const cmd = "cat stack.json", cmdEl = $("#termCmd"), out = $("#termOut");
  if (REDUCED_MOTION) {
    cmdEl.textContent = cmd;
    STACK_JSON.forEach(([text, cls]) => {
      const span = document.createElement("span");
      if (cls) span.className = "tk-" + cls;
      span.textContent = text;
      out.appendChild(span);
    });
    $("#cmdCursor").remove();
    return;
  }
  let i = 0;
  const typeCmd = () => {
    cmdEl.textContent = cmd.slice(0, ++i);
    if (i < cmd.length) setTimeout(typeCmd, 70 + Math.random() * 60);
    else setTimeout(typeOut, 350);
  };
  let ti = 0, ci = 0, cur = null;
  const typeOut = () => {
    $("#cmdCursor").remove();
    out.insertAdjacentHTML("afterend", '<span class="t-cursor">▌</span>');
    const step = () => {
      if (ti >= STACK_JSON.length) return;
      const [txt, cls] = STACK_JSON[ti];
      if (!cur) { cur = document.createElement("span"); if (cls) cur.className = "tk-" + cls; out.appendChild(cur); }
      cur.textContent = txt.slice(0, ++ci);
      if (ci >= txt.length) { ti++; ci = 0; cur = null; }
      setTimeout(step, 14);
    };
    step();
  };
  typeCmd();
}

/* ---------------- Particles on hero ---------------- */
(function particles() {
  const cv = $("#particles"), ctx = cv.getContext("2d");
  let w, h, pts = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    w = cv.offsetWidth; h = cv.offsetHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((w * h) / 26000);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .4, c: Math.random() > .5 ? "212,250,72" : "56,189,248" }));
  };
  cv.parentElement.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = `rgba(${p.c},.8)`; ctx.fill();
      if (d < 160) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.strokeStyle = `rgba(${p.c},${(1 - d / 160) * .35})`; ctx.stroke(); }
    }
    requestAnimationFrame(draw);
  };
  addEventListener("resize", resize); resize();
  if (!REDUCED_MOTION) draw();
})();

/* ---------------- Stack grid ---------------- */
(function stack() {
  const grid = $("#stackGrid");
  STACK.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "tech reveal" + (i === 0 ? " on" : "");
    b.innerHTML = `<i>${s.a}</i><span>${s.n}</span>`;
    b.addEventListener("click", () => pick(s, b));
    if (FINE) b.addEventListener("mouseenter", () => pick(s, b));
    grid.appendChild(b);
  });
  function pick(s, b) {
    if (b.classList.contains("on")) return;
    $$(".tech").forEach(t => t.classList.remove("on")); b.classList.add("on");
    const d = $("#stackDetail");
    const updateDetail = () => { $("#sdIcon").textContent = s.a; $("#sdName").textContent = s.n; $("#sdText").textContent = s.t; };
    if (REDUCED_MOTION) {
      updateDetail();
      return;
    }
    gsap.timeline()
      .to(d.children, { y: -10, opacity: 0, duration: .18, stagger: .04 })
      .add(updateDetail)
      .to(d.children, { y: 0, opacity: 1, duration: .35, stagger: .05, ease: "back.out(2)" });
  }
})();

/* ---------------- Animated project covers ---------------- */
(function covers() {
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  $$(".cover-svg").forEach(svg => {
    const kind = svg.dataset.kind;
    if (kind === "graph") {
      const nodes = Array.from({ length: 16 }, () => ({ x: 30 + Math.random() * 340, y: 25 + Math.random() * 170 }));
      nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 110) el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "rgba(56,189,248,.28)", "stroke-width": 1 }, svg); }));
      nodes.forEach((n, i) => {
        const c = el("circle", { cx: n.x, cy: n.y, r: i % 5 === 0 ? 6 : 3.5, fill: i % 5 === 0 ? "#D4FA48" : "#38BDF8" }, svg);
        if (!REDUCED_MOTION) gsap.to(c, { attr: { r: "+=3" }, opacity: .5, duration: 1 + Math.random(), repeat: -1, yoyo: true, ease: "sine.inOut", delay: Math.random() * 2 });
      });
    } else if (kind === "rail") {
      for (let k = 0; k < 5; k++) {
        const y = 40 + k * 36, d = `M -10 ${y} C 120 ${y - 30}, 260 ${y + 30}, 410 ${y}`;
        el("path", { d, stroke: "rgba(56,189,248,.24)", "stroke-width": 2, fill: "none" }, svg);
        const t = el("path", { d, stroke: k === 2 ? "#D4FA48" : "#38BDF8", "stroke-width": 4, fill: "none", "stroke-linecap": "round", ...(REDUCED_MOTION ? {} : { "stroke-dasharray": "40 460" }) }, svg);
        if (!REDUCED_MOTION) gsap.fromTo(t, { attr: { "stroke-dashoffset": 500 } }, { attr: { "stroke-dashoffset": 0 }, duration: 2.5 + k * .6, repeat: -1, ease: "none" });
      }
    } else {
      for (let k = 0; k < 6; k++) {
        const p = el("path", { fill: "none", stroke: `rgba(56,189,248,${.12 + k * .08})`, "stroke-width": 1.5 }, svg);
        const o = { ph: k };
        const update = () => {
          let d = "";
          for (let x = 0; x <= 400; x += 10) d += (x ? "L" : "M") + x + " " + (110 + Math.sin(x / 45 + o.ph) * (18 + k * 6) + k * 8);
          p.setAttribute("d", d);
        };
        if (REDUCED_MOTION) update();
        else gsap.to(o, { ph: k + Math.PI * 2, duration: 6 + k, repeat: -1, ease: "none", onUpdate: update });
      }
    }
  });
})();

/* ---------------- Interactive journey ---------------- */
(function journey() {
  const events = window.JOURNEY_EVENTS;
  if (!Array.isArray(events) || !events.length) throw new Error("Journey event data is missing.");

  const timeline = $("#journeyTimeline");
  const feature = $("#journeyFeature");
  const featurePhoto = $("#journeyFeaturePhoto");
  const storyDialog = $("#journeyDialog");
  const lightbox = $("#journeyLightbox");
  const storyScroll = $("#journeyDialogScroll");
  let selectedIndex = -1;
  let returnFocus = null;
  let savedScroll = null;
  let galleryPhotos = [];
  let lightboxIndex = 0;
  let lightboxReturnFocus = null;

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function renderPhoto(target, photo, event, placeholderClass) {
    target.replaceChildren();
    if (photo && photo.src) {
      const image = element("img");
      image.src = photo.src;
      image.alt = photo.alt || `${event.title} event photograph`;
      image.addEventListener("error", () => renderPhoto(target, null, event, placeholderClass), { once: true });
      target.appendChild(image);
      if (photo.caption) target.appendChild(element("figcaption", "journey-photo-caption", photo.caption));
      return;
    }

    const placeholder = element("div", "journey-photo-placeholder");
    placeholder.appendChild(element("span", "journey-photo-placeholder-mark", event.year));
    const label = element("p", "journey-photo-placeholder-label");
    label.append("Original event photograph not added");
    label.appendChild(element("span", "", "This space is reserved for an authentic image."));
    placeholder.appendChild(label);
    target.appendChild(placeholder);
    target.dataset.placeholder = placeholderClass;
  }

  function renderFeature(event, index) {
    renderPhoto(featurePhoto, event.coverImage, event, "feature");
    $("#journeyFeatureYear").textContent = `${event.year} / ${String(index + 1).padStart(2, "0")}`;
    $("#journeyFeatureLocation").textContent = event.location;
    $("#journeyFeatureTitle").textContent = event.title;
    $("#journeyFeatureSummary").textContent = event.summary;
  }

  events.forEach((event, index) => {
    const item = element("li");
    const button = element("button", "journey-milestone");
    button.type = "button";
    button.dataset.eventIndex = index;
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", `${event.year}: ${event.title}`);
    button.appendChild(element("span", "journey-marker"));
    button.appendChild(element("span", "journey-milestone-year mono", event.year));
    button.appendChild(element("span", "journey-milestone-title", event.title));
    item.appendChild(button);
    timeline.appendChild(item);
  });

  function selectEvent(index) {
    if (index < 0 || index >= events.length || index === selectedIndex) return;
    selectedIndex = index;
    const event = events[index];
    timeline.querySelectorAll(".journey-milestone").forEach((button, buttonIndex) => {
      const active = buttonIndex === index;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      if (active) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });

    const update = () => renderFeature(event, index);
    if (REDUCED_MOTION) {
      update();
      return;
    }
    gsap.killTweensOf(feature);
    gsap.to(feature, {
      opacity: 0,
      duration: .14,
      onComplete: () => {
        update();
        gsap.to(feature, { opacity: 1, duration: .2, ease: "power1.out" });
      },
    });
  }

  timeline.addEventListener("click", event => {
    const button = event.target.closest(".journey-milestone");
    if (button) selectEvent(Number(button.dataset.eventIndex));
  });
  timeline.addEventListener("keydown", event => {
    const button = event.target.closest(".journey-milestone");
    if (!button) return;
    let nextIndex = Number(button.dataset.eventIndex);
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = Math.min(events.length - 1, nextIndex + 1);
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = Math.max(0, nextIndex - 1);
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = events.length - 1;
    else return;
    event.preventDefault();
    selectEvent(nextIndex);
    timeline.querySelector(`[data-event-index="${nextIndex}"]`).focus();
  });

  function appendStorySection(title, key, values, emptyMessage) {
    const section = element("section", "journey-story-section");
    section.dataset.section = key;
    section.appendChild(element("h3", "", title));
    if (values.length) {
      if (key === "story") values.forEach(value => section.appendChild(element("p", "", value)));
      else {
        const list = element("ul");
        values.forEach(value => list.appendChild(element("li", "", value)));
        section.appendChild(list);
      }
    } else {
      section.appendChild(element("p", "journey-undocumented", emptyMessage));
    }
    $("#storySections").appendChild(section);
  }

  function renderGallery(event) {
    galleryPhotos = (event.galleryImages || []).filter(photo => photo && photo.src);
    const grid = $("#storyGalleryGrid");
    const gallery = $("#storyGallery");
    const paint = () => {
      grid.replaceChildren();
      gallery.hidden = galleryPhotos.length === 0;
      galleryPhotos.forEach((photo, index) => {
        const button = element("button");
        button.type = "button";
        button.dataset.photoIndex = index;
        button.setAttribute("aria-label", `Open photograph ${index + 1} of ${galleryPhotos.length}${photo.caption ? `: ${photo.caption}` : ""}`);
        const image = element("img");
        image.src = photo.src;
        image.alt = photo.alt || `${event.title} event photograph ${index + 1}`;
        image.loading = "lazy";
        image.addEventListener("error", () => {
          galleryPhotos.splice(index, 1);
          paint();
        }, { once: true });
        button.appendChild(image);
        if (photo.caption) button.appendChild(element("span", "", photo.caption));
        grid.appendChild(button);
      });
    };
    paint();
  }

  function renderResources(event) {
    const nav = $("#storyResources");
    const list = $("#storyResourceList");
    list.replaceChildren();
    const resources = event.resources || [];
    nav.hidden = resources.length === 0;
    resources.forEach(resource => {
      const item = element("li");
      const link = element("a", "", resource.label);
      link.href = resource.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.appendChild(link);
      list.appendChild(item);
    });
  }

  function renderStory(index) {
    const event = events[index];
    $("#storyYear").textContent = `Chapter ${String(index + 1).padStart(2, "0")} · ${event.year}`;
    $("#storyTitle").textContent = event.title;
    $("#storyDate").textContent = event.date;
    $("#storyLocation").textContent = event.location;
    $("#storySummary").textContent = event.summary;
    renderPhoto($("#storyCover"), event.coverImage, event, "story");

    const sections = $("#storySections");
    sections.replaceChildren();
    appendStorySection("The story", "story", event.story || [], "Further story details have not been added yet.");
    appendStorySection("My role", "role", event.role ? [event.role] : [], "Role details have not been added yet.");
    appendStorySection("Challenges", "challenges", event.challenges || [], "Challenge details have not been added yet.");
    appendStorySection("Technical contributions", "technical", event.technicalContributions || [], "Technical details have not been added for this milestone.");
    appendStorySection("Achievements & outcomes", "achievements", event.achievements || [], "Outcome details have not been added yet.");
    appendStorySection("Learnings & growth", "learnings", event.learnings || [], "Learning details have not been added yet.");

    renderGallery(event);
    renderResources(event);
    const previousIndex = (index - 1 + events.length) % events.length;
    const nextIndex = (index + 1) % events.length;
    $("#storyPreviousLabel").textContent = events[previousIndex].title;
    $("#storyNextLabel").textContent = events[nextIndex].title;
    $("#storyPosition").textContent = `${String(index + 1).padStart(2, "0")} / ${String(events.length).padStart(2, "0")}`;
  }

  function openStory() {
    returnFocus = document.activeElement;
    savedScroll = { left: window.scrollX, top: window.scrollY };
    lenis.stop();
    document.body.classList.add("story-open");
    renderStory(selectedIndex);
    storyDialog.showModal();
    $("#journeyClose").focus();
  }

  function closeStory() {
    if ($("#journeyLightbox").open) $("#journeyLightbox").close();
    if (storyDialog.open) storyDialog.close();
  }

  function navigateStory(direction) {
    const nextIndex = (selectedIndex + direction + events.length) % events.length;
    selectEvent(nextIndex);
    renderStory(nextIndex);
    storyScroll.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
  }

  function updateLightbox() {
    const photo = galleryPhotos[lightboxIndex];
    $("#lightboxImage").src = photo.src;
    $("#lightboxImage").alt = photo.alt || `${events[selectedIndex].title} event photograph ${lightboxIndex + 1}`;
    $("#lightboxCaption").textContent = photo.caption || "";
    $("#lightboxCount").textContent = `${lightboxIndex + 1} / ${galleryPhotos.length}`;
    $("#lightboxPrevious").disabled = galleryPhotos.length < 2;
    $("#lightboxNext").disabled = galleryPhotos.length < 2;
  }

  function openLightbox(index, invoker) {
    lightboxIndex = index;
    lightboxReturnFocus = invoker;
    updateLightbox();
    lightbox.showModal();
    $("#lightboxClose").focus();
  }

  $("#journeyExplore").addEventListener("click", openStory);
  $("#journeyBack").addEventListener("click", closeStory);
  $("#journeyReturnBottom").addEventListener("click", closeStory);
  $("#journeyClose").addEventListener("click", closeStory);
  $("#storyPrevious").addEventListener("click", () => navigateStory(-1));
  $("#storyNext").addEventListener("click", () => navigateStory(1));
  storyDialog.addEventListener("keydown", event => {
    if (event.key === "Escape" && !lightbox.open) {
      event.preventDefault();
      closeStory();
    }
  });
  storyDialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeStory();
  });
  storyDialog.addEventListener("click", event => {
    if (event.target === storyDialog) closeStory();
  });
  storyDialog.addEventListener("close", () => {
    document.body.classList.remove("story-open");
    if (savedScroll) {
      window.scrollTo(savedScroll.left, savedScroll.top);
      lenis.start();
      lenis.scrollTo(savedScroll.top, { immediate: true, force: true });
      ScrollTrigger.update();
      savedScroll = null;
    }
    if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
  });
  $("#storyGalleryGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-photo-index]");
    if (button) openLightbox(Number(button.dataset.photoIndex), button);
  });
  $("#lightboxClose").addEventListener("click", () => lightbox.close());
  $("#lightboxPrevious").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
    updateLightbox();
  });
  $("#lightboxNext").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % galleryPhotos.length;
    updateLightbox();
  });
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      lightbox.close();
    } else if (event.key === "ArrowLeft" && galleryPhotos.length > 1) {
      event.preventDefault();
      $("#lightboxPrevious").click();
    } else if (event.key === "ArrowRight" && galleryPhotos.length > 1) {
      event.preventDefault();
      $("#lightboxNext").click();
    }
  });
  lightbox.addEventListener("close", () => {
    if (lightboxReturnFocus && lightboxReturnFocus.isConnected) lightboxReturnFocus.focus({ preventScroll: true });
  });

  selectEvent(0);
})();

/* ---------------- Nav state ---------------- */
const panels = $$(".panel");
const navLinks = $$("#links a");
const pill = $(".pill");
let activeIdx = -1;
function setActive(i) {
  i = Math.min(i, navLinks.length - 1);
  if (i === activeIdx || i < 0) return;
  activeIdx = i;
  navLinks.forEach((a, j) => a.classList.toggle("active", j === i));
  const a = navLinks[i];
  pill.style.left = a.offsetLeft + "px"; pill.style.width = a.offsetWidth + "px";
  a.parentElement.scrollTo({ left: a.offsetLeft - a.parentElement.clientWidth / 2 + a.offsetWidth / 2, behavior: REDUCED_MOTION ? "auto" : "smooth" });
  $$(".hl", panels[i]).forEach(h => h.classList.add("on"));
}

/* ---------------- Layouts ---------------- */
let goTo = () => {};
const mm = gsap.matchMedia();

// DESKTOP — vertical or horizontal wheel input drives a flat horizontal track
mm.add(DESKTOP_MQ, () => {
  const track = $("#track");
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);

  const scrollTween = gsap.to(track, {
    x: () => -dist(), ease: "none",
    scrollTrigger: {
      trigger: "#wrap", pin: true, pinSpacing: true, anticipatePin: 1, scrub: true, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true,
      onUpdate: self => {
        $("#progress").style.width = self.progress * 100 + "%";
        setActive(Math.round(self.progress * (panels.length - 1)));
      },
    },
  });

  const horizontalWheel = event => {
    if (document.body.classList.contains("story-open") ||
        !(event.target instanceof Element) ||
        !event.target.closest("#wrap") ||
        Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const trigger = scrollTween.scrollTrigger;
    if (!trigger) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerWidth : 1;
    const target = gsap.utils.clamp(trigger.start, trigger.end, window.scrollY + event.deltaX * scale);
    lenis.scrollTo(target, { immediate: true, force: true });
  };
  window.addEventListener("wheel", horizontalWheel, { passive: false, capture: true });

  // reveal content as each panel enters
  panels.slice(1).forEach(p => {
    const isAbout = p.id === "about";
    const items = $$(isAbout ? ".about-reveal" : ".reveal", p);
    if (!items.length || REDUCED_MOTION) return;
    gsap.from(items, { y: isAbout ? 12 : 20, opacity: 0, stagger: isAbout ? .09 : .06, duration: isAbout ? .8 : .75, ease: "expo.out",
      scrollTrigger: { trigger: p, containerAnimation: scrollTween, start: "left 65%", toggleActions: "play none none reverse" } });
  });

  goTo = i => {
    const st = scrollTween.scrollTrigger;
    const target = st.start + (panels[i].offsetLeft / Math.max(dist(), 1)) * (st.end - st.start);
    lenis.scrollTo(target, { duration: REDUCED_MOTION ? 0 : .65, immediate: REDUCED_MOTION });
  };
  return () => {
    window.removeEventListener("wheel", horizontalWheel, true);
    gsap.set(track, { clearProps: "transform" });
  };
});

// MOBILE — vertical sections with swipe rows
mm.add("(max-width: 899px)", () => {
  panels.forEach((p, i) => {
    ScrollTrigger.create({ trigger: p, start: "top 50%", end: "bottom 50%", onToggle: s => s.isActive && setActive(i) });
    const isAbout = p.id === "about";
    const items = $$(isAbout ? ".about-reveal" : ".reveal", p);
    if (items.length && !REDUCED_MOTION) gsap.from(items, { y: isAbout ? 12 : 20, opacity: 0, stagger: isAbout ? .08 : .06, duration: isAbout ? .75 : .8, ease: "expo.out", scrollTrigger: { trigger: p, start: "top 75%" } });
  });
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => $("#progress").style.width = s.progress * 100 + "%" });
  goTo = i => lenis.scrollTo(panels[i], { duration: REDUCED_MOTION ? 0 : .8, immediate: REDUCED_MOTION });
});

document.addEventListener("click", e => {
  const a = e.target.closest("[data-go]");
  if (!a) return;
  e.preventDefault();
  goTo(+a.dataset.go);
});

/* ---------------- Pointer effects (desktop) ---------------- */
if (FINE && !REDUCED_MOTION) {
  const dot = $(".cursor-dot"), ring = $(".cursor-ring"), label = $(".cursor-ring span");
  const dx = gsap.quickTo(dot, "x", { duration: .08 }), dy = gsap.quickTo(dot, "y", { duration: .08 });
  const rx = gsap.quickTo(ring, "x", { duration: .45, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: .45, ease: "power3" });
  addEventListener("pointermove", e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
  document.addEventListener("pointerover", e => {
    const v = e.target.closest("[data-cursor]");
    const h = e.target.closest("a, button");
    ring.classList.toggle("view", !!v);
    ring.classList.toggle("hover", !!h && !v);
    if (v) label.textContent = v.dataset.cursor;
  });

}

/* ---------------- Init ---------------- */
$("#year").textContent = new Date().getFullYear();
setActive(0);
let resizeFrame = 0;
addEventListener("resize", () => {
  const activeLink = navLinks[activeIdx];
  if (activeLink) {
    pill.style.left = activeLink.offsetLeft + "px";
    pill.style.width = activeLink.offsetWidth + "px";
  }
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    lenis.resize();
    ScrollTrigger.refresh();
  });
});
if (document.readyState === "loading") {
  addEventListener("DOMContentLoaded", runLoader, { once: true });
} else {
  runLoader();
}
