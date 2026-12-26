// ===== 1. YOUR DETAILS (edit here) =====
const SITE = {
  linkedin: "https://www.linkedin.com/in/ankit-singh-rawat-493a53223/",
  github: "https://github.com/ankitrawat24",
  email: "ankitrawat41110@gmail.com",
  photo: "profile.jpg",
  resume: "",      // example: "assets/resume/resume.pdf"
  resumePages: []  // a picture of each page for the preview, example: ["assets/resume/page-1.png"]
};

// ===== 2. YOUR PROJECTS (edit here) =====
// GitHub projects come by themselves: add the topic "portfolio" to a repository,
// and one of these topics: excel, sql, power-bi, python.
// To add a project by hand, copy one { ... } block, paste it below and change the text.
// Leave a value as "" and that part will not show.
const PROJECTS = [
  { type: "Excel", title: "Excel project", description: "My first Excel project will be shown here.", tools: "", problem: "", insights: "", image: "", view: "", repo: "" },
  { type: "SQL", title: "SQL project", description: "My first SQL project will be shown here.", tools: "", problem: "", insights: "", image: "", view: "", repo: "" },
  { type: "Power BI", title: "Power BI project", description: "My first Power BI project will be shown here.", tools: "", problem: "", insights: "", image: "", view: "", repo: "" },
  { type: "Python", title: "Python project", description: "My first Python project will be shown here.", tools: "", problem: "", insights: "", image: "", view: "", repo: "" }
];

// ===== 3. WEBSITE CODE (no need to edit below) =====
const get = id => document.getElementById(id);
const link = (url, text, style = "btn") =>
  `<a class="${style}" href="${url}" target="_blank" rel="noopener">${text}</a>`;

// Menu and footer on every page. To rename a menu item, change it here.
const PAGES = [
  ["index", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["resume", "Resume"],
  ["contact", "Contact"]
];
const current = document.body.dataset.page;
get("header").innerHTML = `
  <div class="wrap nav">
    <a class="logo" href="index.html">Ankit Singh Rawat</a>
    <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" aria-label="Main">
      ${PAGES.map(([file, name]) => `<a href="${file}.html" ${file === current ? 'class="active" aria-current="page"' : ""}>${name}</a>`).join("")}
    </nav>
  </div>`;
get("footer").innerHTML = `
  <div class="wrap">
    <p><strong>Ankit Singh Rawat</strong></p>
    <p>MIS Executive | Aspiring Data Analyst | Business Intelligence Enthusiast</p>
    <div class="row social" data-social></div>
    <p>© ${new Date().getFullYear()} Ankit Singh Rawat</p>
  </div>`;

// Upload and Delete buttons are hidden from visitors. Open the website with
// #upload at the end of the link to show them to yourself, until you close the tab.
let ownerMode = false;
function checkOwner() {
  if (location.hash === "#upload") ownerMode = true;
  try { // remembers it while you move between pages
    if (ownerMode) sessionStorage.setItem("owner", "yes");
    else ownerMode = sessionStorage.getItem("owner") === "yes";
  } catch {}
  return ownerMode;
}
checkOwner();
addEventListener("hashchange", checkOwner);

// Mobile menu
const menu = get("menu");
const menuBtn = get("menuBtn");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// LinkedIn and GitHub links
const personIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>`;
const codeIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg>`;
document.querySelectorAll("[data-social]").forEach(box => {
  box.innerHTML = link(SITE.linkedin, personIcon + "LinkedIn", "") + link(SITE.github, codeIcon + "GitHub", "");
});

// Home page: photo and resume button
if (current === "index") {
  if (SITE.photo) {
    get("photo").innerHTML = `<img src="${SITE.photo}" alt="Ankit Singh Rawat">`;
    get("photo").classList.add("ready");
  }
  if (SITE.resume) {
    const heroBtn = document.querySelector("[data-resume]");
    heroBtn.href = SITE.resume;
    heroBtn.setAttribute("download", "");
  }
}

// Resume page: picture of the resume, full screen preview and download
if (current === "resume") {
  const blank = `<div class="blank-page"><strong>Resume</strong><span>Will be added soon</span></div>`;
  const pages = SITE.resumePages.length
    ? SITE.resumePages.map((page, i) => `<img src="${page}" alt="Resume of Ankit Singh Rawat, page ${i + 1}">`)
    : [blank];
  const download = SITE.resume
    ? `<a class="btn line" href="${SITE.resume}" download>Download PDF</a>`
    : `<button type="button" class="btn line" disabled>Download PDF</button>`;
  get("resumeBox").innerHTML = `<button type="button" class="btn" data-open>Preview Resume</button>${download}`;
  get("resumePaper").innerHTML = `<button type="button" class="card paper" data-open aria-label="Open the resume in full screen">${pages[0]}</button>`;

  const box = document.createElement("dialog");
  box.className = "viewer";
  box.innerHTML = `
    <div class="viewer-bar"><strong>Resume</strong>
      <span class="row">${download}<button type="button" class="btn line" data-close>Close</button></span>
    </div>
    <div class="viewer-pages" tabindex="0">${pages.join("")}</div>`;
  document.body.append(box);
  document.addEventListener("click", e => {
    if (e.target.closest("[data-open]")) box.showModal();
    if (e.target.closest("[data-close]") || e.target === box) box.close();
  });
}

// The Claude preview cannot download files, so the button says so
if (/claude/.test(location.hostname)) document.addEventListener("click", e => {
  const btn = e.target.closest("a[download]");
  if (!btn || e.defaultPrevented) return;
  e.preventDefault();
  const text = btn.textContent;
  if (text === "Works on live website") return;
  btn.textContent = "Works on live website";
  setTimeout(() => { btn.textContent = text; }, 2500);
});

// Projects page
if (current === "projects") {
  const TYPES = ["Excel", "SQL", "Power BI", "Python"];
  const ICONS = { "Excel": "excel", "SQL": "sql", "Power BI": "powerbi", "Python": "python" };
  let projects = PROJECTS, chosen = "All", uploaded = [], github = [];
  const safe = text => String(text ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const webLink = url => /^https?:\/\//i.test(url || "") ? url : "";
  const fileLink = url => /^(https?:\/\/|assets\/|blob:)/i.test(url || "") ? url : "";
  const opens = url => !/\.(xlsx?|xlsm|csv|pbix|sql|py|ipynb|zip|docx?|pptx?)$/i.test(url); // others download

  function showProjects() {
    const list = projects.filter(p => chosen === "All" || p.type === chosen);
    get("projectList").innerHTML = list.map(p => `
      <article class="card project">
        <div class="thumb">${ICONS[p.type] ? `<canvas data-chart="${ICONS[p.type]}" aria-hidden="true"></canvas>` : `<span>${safe(p.type)}</span>`}${p.image ? `<img src="${safe(p.image)}" alt="${safe(p.title)}">` : ""}</div>
        <div class="body">
          <h3>${safe(p.title)}</h3>
          <p>${safe(p.description)}</p>
          ${p.tools ? `<p><strong>Tools:</strong> ${safe(p.tools)}</p>` : ""}
          ${p.problem ? `<p><strong>Business problem:</strong> ${safe(p.problem)}</p>` : ""}
          ${p.insights ? `<p><strong>Key insights:</strong> ${safe(p.insights)}</p>` : ""}
          <div class="row">
            ${!p.view ? "" : opens(p.file || p.view) ? link(safe(p.view), "View Project")
              : `<a class="btn" href="${safe(p.view)}" download="${safe(p.file)}">Download File</a>`}
            ${p.repo ? link(safe(p.repo), "GitHub Repository", "btn line") : ""}
            ${!p.view && !p.repo ? `<span class="tag">Coming soon</span>` : ""}
            ${p.id && window.projectPage?.owner ? `<button type="button" class="btn delete" data-delete="${safe(p.id)}">Delete</button>` : ""}
          </div>
        </div>
      </article>`).join("") || "<p>No projects here yet.</p>";
    setTimeout(start3d); // draws the 3D pictures on the new cards
    // If a picture is missing, the 3D picture shows in its place
    get("projectList").querySelectorAll("img").forEach(img => { img.onerror = () => img.remove(); });
  }

  // Turns a GitHub repository into a project card
  function fromGitHub(repo) {
    const topics = repo.topics || [];
    const words = [...topics, repo.language || ""].join(" ").toLowerCase();
    const type = topics.includes("excel") ? "Excel"
      : topics.includes("power-bi") || topics.includes("powerbi") ? "Power BI"
      : topics.includes("sql") ? "SQL"
      : topics.includes("python") || /python|jupyter/.test(words) ? "Python"
      : /sql/.test(words) ? "SQL" : "Other";
    const title = repo.name.replace(/[-_]+/g, " ");
    return {
      type,
      title: title.charAt(0).toUpperCase() + title.slice(1),
      description: repo.description || "See the GitHub repository for details.",
      image: `https://raw.githubusercontent.com/${repo.full_name}/HEAD/screenshot.png`,
      view: webLink(repo.homepage),
      repo: webLink(repo.html_url)
    };
  }

  async function loadGitHub() {
    const user = SITE.github.replace(/\/+$/, "").split("/").pop();
    if (!user) return;
    let repos;
    try { // remembers the list for 10 minutes
      const saved = JSON.parse(sessionStorage.getItem("repos"));
      if (saved && Date.now() - saved.time < 600000) repos = saved.repos;
    } catch {}
    if (!repos) {
      const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`);
      if (!res.ok) return;
      repos = (await res.json()).filter(r => (r.topics || []).includes("portfolio"))
        .map(({ name, full_name, description, homepage, html_url, language, topics }) => ({ name, full_name, description, homepage, html_url, language, topics }));
      try { sessionStorage.setItem("repos", JSON.stringify({ time: Date.now(), repos })); } catch {}
    }
    github = repos.map(fromGitHub);
    refresh();
  }

  // Projects saved with the Upload button are listed in projects.json
  async function loadUploaded() {
    const online = location.protocol.startsWith("http");
    const user = SITE.github.replace(/\/+$/, "").split("/").pop();
    const base = online ? "" : `https://raw.githubusercontent.com/${user}/${user}.github.io/HEAD/`;
    const res = await fetch(base + "projects.json", { cache: "no-cache" });
    if (!res.ok) return;
    const full = url => /^assets\//.test(url || "") ? base + url : fileLink(url);
    uploaded = [...uploaded, ...(await res.json()).map(p => ({ ...p, image: full(p.image), view: full(p.view), repo: webLink(p.repo) }))];
    refresh();
  }

  // Puts all real projects together. "Coming soon" cards show only when there are none.
  function refresh() {
    const real = [];
    for (const p of [...uploaded, ...PROJECTS.filter(p => p.view || p.repo), ...github]) {
      if (!p.repo || !real.some(r => r.repo === p.repo)) real.push(p);
    }
    projects = real.length ? real : PROJECTS;
    showFilters();
    showProjects();
  }

  // Used by upload.js
  window.projectPage = {
    TYPES, fromGitHub, refresh,
    owner: false, // upload.js turns this on for you, and then Delete buttons show
    find: id => uploaded.find(p => p.id === id),
    remove(id) { uploaded = uploaded.filter(p => p.id !== id); refresh(); },
    add(project) { uploaded.unshift(project); chosen = "All"; refresh(); }
  };

  function showFilters() {
    const names = ["All", ...TYPES, ...(projects.some(p => p.type === "Other") ? ["Other"] : [])];
    get("filters").innerHTML = names
      .map(n => `<button type="button" aria-pressed="${n === chosen}">${n}</button>`).join("");
  }
  get("filters").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    chosen = btn.textContent;
    showFilters();
    showProjects();
  });
  if (SITE.github) get("githubButton").innerHTML = link(SITE.github + "?tab=repositories", codeIcon + "View all on GitHub");
  showFilters();
  showProjects();
  // If these cannot be reached, the cards above stay
  loadUploaded().catch(() => {});
  loadGitHub().catch(() => {});
}

// Contact page
if (current === "contact" && SITE.email) {
  get("emailBox").innerHTML = `Email: <a href="mailto:${SITE.email}">${SITE.email}</a>`;
}

// ===== 4. 3D EFFECTS (no need to edit) =====
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = { x: 0, y: 0 };
// Phones and tablets get a lighter version of the 3D effects
const lite = matchMedia("(max-width: 860px), (pointer: coarse)").matches;

addEventListener("pointermove", e => {
  mouse.x = e.clientX / innerWidth - 0.5;
  mouse.y = e.clientY / innerHeight - 0.5;
});

// Draws every 3D effect that is on the screen, on every screen refresh.
// If the device cannot keep up, it draws on every 2nd or 3rd refresh instead.
const scenes = [];
const pace = { skip: 1, count: 0, frames: 0, time: 0, cost: 0, last: 0, before: 0, fixed: false };

function tick(now) {
  requestAnimationFrame(tick);
  const gap = now - pace.last;
  pace.last = now;
  if (++pace.count % pace.skip === 0) {
    const start = performance.now();
    for (let i = scenes.length - 1; i >= 0; i--) {
      if (!scenes[i].canvas.isConnected) scenes.splice(i, 1); // the card was removed
      else if (scenes[i].visible) scenes[i].frame(now);
    }
    pace.cost += performance.now() - start;
  }
  if (gap > 200) return; // the tab was in the background
  pace.frames++;
  pace.time += gap;
  if (pace.time < 800) return;

  const speed = pace.time / pace.frames, cost = pace.cost / (pace.frames / pace.skip);
  if (pace.before && speed > pace.before * 0.8) { // drawing less did not help, so go back
    pace.skip = 1;
    pace.fixed = true;
  }
  pace.before = 0;
  if (cost > speed * pace.skip * 0.55 && pace.skip < 3) pace.skip++;
  else if (!pace.fixed && speed > 24 && pace.skip < 3) { pace.before = speed; pace.skip++; }
  pace.frames = pace.time = pace.cost = 0;
}

function animate(canvas, draw) {
  const ctx = canvas.getContext("2d");
  const sharp = Math.min(devicePixelRatio || 1, lite && canvas.dataset.chart === "lines" ? 1.5 : 2);
  let w = 0, h = 0;
  function measure() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * sharp);
    canvas.height = Math.round(h * sharp);
  }
  function frame(time) {
    if (!w || !h) return;
    ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
    ctx.clearRect(0, 0, w, h);
    draw(ctx, w, h, time / 1000);
  }
  measure();
  const scene = { canvas, frame, visible: false };
  new ResizeObserver(() => {
    if (canvas.clientWidth === w && canvas.clientHeight === h && !calm) return;
    measure();
    frame(calm ? 3000 : performance.now());
  }).observe(canvas);
  if (calm) return frame(3000);
  new IntersectionObserver(([entry]) => { scene.visible = entry.isIntersecting; }, { rootMargin: "60px" }).observe(canvas);
  frame(performance.now());
  scenes.push(scene);
  if (scenes.length === 1 && !pace.last) { pace.last = performance.now(); requestAnimationFrame(tick); }
}

// Home page: glowing 3D line chart. It is decoration, not real data.
function lineChart3d(canvas) {
  const colors = ["47,95,190", "46,125,232", "60,170,245", "56,214,232", "150,212,255"];
  const dots = Array.from({ length: lite ? 24 : 60 }, (_, i) => ({ x: (i * 7.3) % 30 - 15, z: (i * 3.7) % 10 - 5, s: (i * 0.37) % 1 }));
  let turn = 0, lean = 0;

  animate(canvas, (ctx, w, h, t) => {
    const phone = w < 861;
    turn += (mouse.x * 0.24 - turn) * 0.06;
    lean += (mouse.y * 0.06 - lean) * 0.06;
    const ca = Math.cos(turn - 0.12), sa = Math.sin(turn - 0.12);
    const ct = Math.cos(0.2 + lean), st = Math.sin(0.2 + lean);
    const zoom = phone ? 620 : w * 0.8, base = h * (phone ? 0.82 : 0.95), rise = phone ? 2.4 : h / w * 11.5;
    const place = (x, y, z) => {
      const x1 = x * ca - z * sa, z1 = x * sa + z * ca, depth = 16 + z1 * ct - y * st;
      return [w / 2 + x1 * zoom / depth, base - (y * ct + z1 * st) * zoom / depth, 16 / depth];
    };
    const path = points => { ctx.beginPath(); points.forEach(p => ctx.lineTo(p[0], p[1])); };

    // Floor grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(90,150,235,.2)";
    for (let x = -18; x <= 18; x += 2) { path([place(x, 0, -6), place(x, 0, 6)]); ctx.stroke(); }
    for (let z = -6; z <= 6; z += 2) { path([place(-18, 0, z), place(18, 0, z)]); ctx.stroke(); }

    // Height of line n at x: small waves, growing towards the right
    const height = (n, x) => {
      const g = Math.min(Math.max((x + (phone ? 6 : 1)) / 13, 0), 1);
      return 0.45 + g * g * (3 - 2 * g) * rise * (1 - n * 0.17)
        + (0.24 + g * 0.45) * (Math.sin(x * 0.9 - t * 0.8 + n * 1.7) + 0.6 * Math.sin(x * 1.9 - t * 1.2 + n * 2.6));
    };

    // Lines, from the back to the front
    colors.forEach((color, n) => {
      const z = 3.6 - n * 1.8, line = [];
      for (let x = lite ? -9 : -18; x <= (lite ? 9 : 18); x += 0.3) line.push(place(x, Math.max(height(n, x), 0.05), z));
      const top = Math.min(...line.map(p => p[1]));
      const fill = ctx.createLinearGradient(0, top, 0, base);
      fill.addColorStop(0, `rgba(${color},.34)`);
      fill.addColorStop(1, `rgba(${color},.02)`);
      path([...line, place(lite ? 9 : 18, 0, z), place(lite ? -9 : -18, 0, z)]);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineJoin = "round";
      for (const [size, alpha] of lite ? [[7, 0.18], [2.4, 1]] : [[12, 0.09], [6, 0.18], [2.4, 1]]) { // wide soft strokes make the glow
        path(line);
        ctx.lineWidth = size;
        ctx.strokeStyle = `rgba(${color},${alpha})`;
        ctx.stroke();
      }
      const dot = (x, size, style) => {
        const p = place(x, Math.max(height(n, x), 0.05), z);
        ctx.beginPath();
        ctx.arc(p[0], p[1], size * p[2], 0, 7);
        ctx.fillStyle = style;
        ctx.fill();
      };
      for (let x = lite ? -8 : -16; x <= (lite ? 8 : 16); x += 2) { dot(x, 4.5, `rgb(${color})`); dot(x, 2, "#0b1220"); }
      const run = (t * 2.6 + n * 7) % 36 - 18; // bright point running along the line
      dot(run, 14, `rgba(${color},.25)`);
      dot(run, 4.5, "#fff");
    });

    // Data points floating up
    for (const d of dots) {
      if (!phone && d.x < 1) continue; // keeps the text on the left clear
      const life = (d.s + t * 0.05) % 1, p = place(d.x, life * (phone ? 3 : 7), d.z);
      ctx.beginPath();
      ctx.arc(p[0], p[1], 1.8 * p[2], 0, 7);
      ctx.fillStyle = `rgba(150,205,255,${(Math.sin(life * Math.PI) * 0.55).toFixed(2)})`;
      ctx.fill();
    }
  });
}

// Other pages: each page has its own 3D object
const BLUE = [38, 118, 226], SKY = [96, 180, 250], CYAN = [44, 200, 220], WHITE = [228, 238, 252], NAVY = [18, 34, 66];

// Shapes are lists of faces. "marks" are flat drawings on the front of a shape.
function prism(outline, near, far, color, marks = [], move = p => p) {
  const at = z => outline.map(([x, y]) => move([x, y, z]));
  const front = at(near), back = at(far);
  return [
    { points: [...front].reverse(), color, marks: marks.map(m => ({ color: m.color, points: m.outline.map(([x, y]) => move([x, y, near])) })) },
    { points: back, color, marks: [] },
    ...outline.map((_, i) => {
      const n = (i + 1) % outline.length;
      return { points: [front[i], front[n], back[n], back[i]], color, marks: [] };
    })
  ];
}
function lathe(profile, color, move = p => p, parts = 30) { // round shapes
  if (lite) parts = Math.min(parts, 20);
  const faces = [], at = ([r, y], i) => move([r * Math.cos(i / parts * 2 * Math.PI), y, r * Math.sin(i / parts * 2 * Math.PI)]);
  for (let k = 0; k < profile.length - 1; k++) {
    for (let i = 0; i < parts; i++) {
      faces.push({ points: [at(profile[k], i), at(profile[k + 1], i), at(profile[k + 1], i + 1), at(profile[k], i + 1)], color, marks: [] });
    }
  }
  return faces;
}
const BALL = lite ? 11 : 22;
const ball = (x, y, z, r, color) =>
  lathe(Array.from({ length: BALL + 1 }, (_, i) => [r * Math.sin(i / BALL * Math.PI), -r * Math.cos(i / BALL * Math.PI)]), color, p => [p[0] + x, p[1] + y, p[2] + z], 40);
const rect = (x, y, w, h, r = 0.02) => { // rounded rectangle around the point x, y
  const points = [];
  [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([sx, sy, from]) => {
    for (let i = 0; i <= 4; i++) {
      const a = (from + i * 22.5) * Math.PI / 180;
      points.push([x + sx * (w / 2 - r) + r * Math.cos(a), y + sy * (h / 2 - r) + r * Math.sin(a)]);
    }
  });
  return points;
};
const circle = (x, y, r, n = 28) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]);
const gear = (x, y, r, teeth, turn) => {
  const points = [];
  for (let i = 0; i < teeth; i++) {
    for (const [part, size] of [[0, 1], [0.12, 1.24], [0.38, 1.24], [0.5, 1]]) {
      const a = turn + (i + part) / teeth * 2 * Math.PI;
      points.push([x + r * size * Math.cos(a), y + r * size * Math.sin(a)]);
    }
  }
  return points;
};
const flat = (x, y, z) => p => [p[0] + x, y - p[2], p[1] + z]; // lays a shape down, front side up

// Each object is a list of shapes, from the back to the front
const OBJECTS = {
  about: () => { // person in a suit
    const chest = p => [p[0], p[1], -0.5 - Math.max(0, -0.42 - p[1]) * 0.55 + p[2]];
    return [
      lathe([[0, -1.85], [1.62, -1.85], [1.66, -1.5], [1.6, -1.15], [1.44, -0.86], [1.18, -0.64], [0.84, -0.48], [0.5, -0.38], [0, -0.34]], BLUE, p => [p[0], p[1], p[2] * 0.6], 44),
      prism([[0, -1.5], [0.46, -0.42], [-0.46, -0.42]], -0.08, 0, WHITE, [], chest),
      prism([[0, -1.42], [0.15, -1.2], [0.08, -0.62], [0.13, -0.45], [-0.13, -0.45], [-0.08, -0.62], [-0.15, -1.2]], -0.14, -0.08, CYAN, [], chest),
      lathe([[0.42, -0.5], [0.36, 0]], [120, 185, 240], undefined, 40),
      ball(0, 0.68, 0, 0.84, SKY)
    ];
  },
  experience: () => [ // briefcase
    prism(rect(-0.68, 1.15, 0.2, 0.7), -0.14, 0.14, WHITE),
    prism(rect(0.68, 1.15, 0.2, 0.7), -0.14, 0.14, WHITE),
    prism(rect(0, 1.52, 1.56, 0.2, 0.08), -0.14, 0.14, WHITE),
    prism(rect(0, -0.25, 3.7, 2.4, 0.3), -0.55, 0.55, BLUE, [
      { outline: rect(0, 0.42, 3.7, 1.06, 0.3), color: SKY },
      { outline: rect(0, -0.12, 3.7, 0.1), color: NAVY }
    ]),
    prism(rect(0, -0.14, 0.52, 0.5, 0.1), -0.72, -0.55, WHITE, [{ outline: circle(0, -0.14, 0.1, 14), color: NAVY }])
  ],
  skills: t => [ // two gears turning together
    prism(gear(1.32, 0.86, 0.72, 8, -t * 0.9 + 0.2), -0.2, 0.3, CYAN, [{ outline: circle(1.32, 0.86, 0.3), color: NAVY }]),
    prism(gear(-0.6, -0.35, 1.2, 12, t * 0.6), -0.35, 0.35, BLUE, [
      { outline: circle(-0.6, -0.35, 0.82), color: SKY },
      { outline: circle(-0.6, -0.35, 0.42), color: NAVY }
    ])
  ],
  projects: t => { // laptop with a chart
    const bars = [0.5, 0.8, 0.65, 1.05, 1.35].map((v, i) => {
      const tall = v + 0.14 * Math.sin(t * 1.6 + i);
      return { outline: rect(-1.05 + i * 0.52, -0.5 + tall / 2, 0.32, tall), color: i % 2 ? CYAN : SKY };
    });
    const lean = p => [p[0], p[1] * 0.97 + p[2] * -0.2 + 0.25, p[2] * 0.97 + p[1] * 0.2 + 0.95];
    const keys = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) keys.push({ outline: rect(-1.36 + c * 0.34, 0.5 - r * 0.32, 0.26, 0.22), color: NAVY });
    return [
      prism(rect(0, 0.2, 3.4, 2.2, 0.14), -0.06, 0.06, BLUE, [{ outline: rect(0, 0.2, 3.1, 1.9, 0.06), color: NAVY }, ...bars], lean),
      prism(rect(0, 0, 3.6, 2.1, 0.14), -0.08, 0.08, WHITE, [...keys, { outline: rect(0, -0.7, 0.9, 0.42, 0.05), color: [170, 195, 230] }], flat(0, -0.98, -0.2))
    ];
  },
  education: t => { // graduation cap
    const swing = Math.sin(t * 1.8) * 0.12;
    return [
      lathe([[1.08, -1.1], [1.0, 0.1]], [28, 88, 180]),
      prism([[0, -2.3], [2.3, 0], [0, 2.3], [-2.3, 0]], -0.09, 0.09, BLUE, [
        { outline: [[0, -2.0], [2.0, 0], [0, 2.0], [-2.0, 0]], color: [56, 138, 240] },
        { outline: [[0, -0.05], [1.62, -0.55], [1.62, -0.45], [0, 0.05]], color: CYAN }
      ], flat(0, 0.25, 0)),
      lathe([[0.2, 0.34], [0.2, 0.44], [0, 0.46]], CYAN),
      prism([[1.58 + swing, -0.75], [1.66 + swing, -0.75], [1.66, 0.33], [1.58, 0.33]], -0.6, -0.52, CYAN),
      lathe([[0.17, -1.3], [0.1, -0.72], [0, -0.7]], CYAN, p => [p[0] + 1.62 + swing * 1.4, p[1], p[2] - 0.56], 12)
    ];
  },
  excel: t => { // worksheet
    const cells = [], pick = Math.floor(t * 0.8) % 9;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const inner = r > 0 && c > 0, on = inner && (r - 1) * 3 + c - 1 === pick;
      cells.push({ outline: rect(-1.2 + c * 0.8, 0.84 - r * 0.56, 0.72, 0.48, 0.05), color: on ? CYAN : inner ? [196, 214, 240] : BLUE });
    }
    return [prism(rect(0, 0, 3.4, 2.5, 0.14), -0.16, 0.16, WHITE, cells)];
  },
  sql: () => [ // database with a query
    ...[[-1.35, BLUE], [-0.45, SKY], [0.45, CYAN]].map(([y, color]) =>
      lathe([[0, y], [1.2, y], [1.2, y + 0.74], [0, y + 0.74]], color, p => [p[0] - 0.5, p[1], p[2] + 0.4], 40)),
    prism(rect(0.75, -0.55, 2.1, 1.4, 0.12), -1.3, -1.12, WHITE, [
      { outline: rect(0.3, -0.18, 0.8, 0.17, 0.06), color: BLUE },
      { outline: rect(1.1, -0.18, 0.55, 0.17, 0.06), color: CYAN },
      { outline: rect(0.2, -0.55, 0.6, 0.17, 0.06), color: BLUE },
      { outline: rect(1.0, -0.55, 0.75, 0.17, 0.06), color: [150, 180, 220] },
      { outline: rect(0.45, -0.92, 1.1, 0.17, 0.06), color: [150, 180, 220] }
    ])
  ],
  powerbi: t => { // dashboard
    const slice = (from, to, color) => ({ color, outline: [[-0.85, 0.02], ...Array.from({ length: 13 }, (_, i) => {
      const a = (from + (to - from) * i / 12) * 2 * Math.PI;
      return [-0.85 + 0.62 * Math.cos(a), 0.02 + 0.62 * Math.sin(a)];
    })] });
    const cut = 0.45 + 0.06 * Math.sin(t);
    return [
      prism(rect(0, 0, 3.7, 2.5, 0.16), -0.16, 0.16, BLUE, [
        { outline: rect(0, 0, 3.4, 2.2, 0.08), color: NAVY },
        ...[-1.1, 0, 1.1].map((x, i) => ({ outline: rect(x, 0.87, 0.92, 0.2, 0.05), color: [SKY, CYAN, SKY][i] })),
        slice(0, cut, SKY), slice(cut, 0.78, CYAN), slice(0.78, 1, WHITE),
        { outline: circle(-0.85, 0.02, 0.28), color: NAVY },
        ...[0.45, 0.7, 0.95, 1.25].map((v, i) => {
          const tall = v + 0.1 * Math.sin(t * 1.6 + i);
          return { outline: rect(0.32 + i * 0.36, -0.75 + tall / 2, 0.24, tall), color: i % 2 ? CYAN : SKY };
        })
      ])
    ];
  },
  python: t => { // code window
    const line = (x, y, w, color) => ({ outline: rect(x + w / 2, y, w, 0.16, 0.06), color });
    return [
      prism(rect(0, 0, 3.6, 2.6, 0.16), -0.16, 0.16, SKY, [
        { outline: rect(0, -0.17, 3.4, 2.06, 0.1), color: NAVY },
        ...[-1.5, -1.25, -1.0].map((x, i) => ({ outline: circle(x, 1.08, 0.08, 14), color: [WHITE, CYAN, BLUE][i] })),
        { outline: [[-1.5, 0.62], [-1.38, 0.68], [-1.12, 0.42], [-1.38, 0.16], [-1.5, 0.22], [-1.3, 0.42]], color: CYAN },
        line(-0.9, 0.42, 0.75, SKY), line(-0.05, 0.42, 1.0, WHITE),
        line(-0.9, 0.02, 1.3, WHITE), line(0.5, 0.02, 0.6, CYAN),
        line(-0.5, -0.38, 0.6, SKY), line(0.2, -0.38, 0.9, WHITE),
        line(-0.9, -0.78, 0.9, CYAN),
        ...(t % 1.1 < 0.6 ? [{ outline: rect(0.16, -0.78, 0.13, 0.28), color: WHITE }] : [])
      ])
    ];
  },
  collect: () => [ // database
    [-1.45, BLUE], [-0.5, SKY], [0.45, CYAN]
  ].map(([y, color]) => lathe([[0, y], [1.35, y], [1.35, y + 0.78], [0, y + 0.78]], color, undefined, 40)),
  clean: t => { // funnel: data goes in, clean data comes out
    const fall = (t * 0.6) % 1;
    return [
      lathe([[0, -0.95], [0.3, -0.95], [0.3, -0.25], [1.5, 0.75], [1.5, 0.98]], BLUE, undefined, 40),
      lathe([[1.5, 0.98], [1.32, 0.98]], SKY, undefined, 40),
      lathe([[1.32, 0.97], [0, 0.97]], NAVY, undefined, 40),
      ball(-0.45, 1.9 - fall * 0.7, 0, 0.17, [255, 154, 165]),
      ball(0.4, 1.9 - ((fall + 0.5) % 1) * 0.7, 0.1, 0.17, [255, 154, 165]),
      ball(0, -1.15 - fall * 0.7, 0, 0.19, CYAN)
    ];
  },
  analyse: t => [ // magnifying glass over a chart
    prism([[0.62, -0.78], [0.86, -0.54], [1.86, -1.54], [1.62, -1.78]], -0.14, 0.14, CYAN),
    prism(circle(-0.25, 0.3, 1.3, 40), -0.16, 0.16, BLUE, [
      { outline: circle(-0.25, 0.3, 1.04, 40), color: WHITE },
      ...[0.45, 0.75, 1.05].map((v, i) => {
        const tall = v + 0.1 * Math.sin(t * 2 + i);
        return { outline: rect(-0.75 + i * 0.5, -0.25 + tall / 2, 0.32, tall), color: [BLUE, SKY, CYAN][i] };
      })
    ])
  ],
  report: t => [ // finished chart
    prism(rect(0, 0, 3.6, 1.7, 0.1), -0.1, 0.1, WHITE, [], flat(0, -1.3, 0)),
    ...[0.9, 1.5, 2.2].map((v, i) => {
      const top = -1.2 + v + 0.12 * Math.sin(t * 1.6 + i), x = -1.05 + i * 1.05;
      return prism([[x - 0.34, -1.2], [x + 0.34, -1.2], [x + 0.34, top], [x - 0.34, top]], -0.34, 0.34, [BLUE, SKY, CYAN][i]);
    })
  ],
  resume: () => { // document
    const lines = [0.32, 0.04, -0.24, -0.72, -1.0, -1.28].map((y, i) => ({ outline: rect(i % 3 === 2 ? -0.3 : 0, y, i % 3 === 2 ? 1.3 : 1.9, 0.12, 0.05), color: i % 3 ? [150, 180, 220] : BLUE }));
    return [
      prism(rect(0.28, 0.12, 2.5, 3.4, 0.14), 0.28, 0.4, BLUE),
      prism(rect(0, 0, 2.5, 3.4, 0.14), -0.08, 0.08, WHITE, [
        { outline: circle(-0.68, 1.08, 0.32), color: SKY },
        { outline: rect(0.42, 1.2, 1.1, 0.17, 0.06), color: BLUE },
        { outline: rect(0.27, 0.92, 0.8, 0.12, 0.05), color: [150, 180, 220] },
        ...lines
      ])
    ];
  },
  contact: t => [ // envelope with a new message
    prism(rect(0, -0.1, 3.7, 2.4, 0.16), -0.2, 0.2, SKY, [
      { outline: [[-1.78, -1.22], [-0.25, -0.05], [0.25, -0.05], [1.78, -1.22]], color: [70, 156, 240] },
      { outline: [[-1.8, 1.02], [0, -0.42], [1.8, 1.02], [1.7, 1.1], [-1.7, 1.1]], color: NAVY },
      { outline: [[-1.68, 1.1], [0, -0.26], [1.68, 1.1]], color: WHITE }
    ]),
    ball(1.8, 1.1, -0.2, 0.44 + 0.05 * Math.sin(t * 3), CYAN)
  ]
};

// Finds the centre of a face and the direction it looks in
function measureFace(face) {
  const p = face.points, n = [0, 0, 0], c = [0, 0, 0];
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length];
    n[0] += (a[1] - b[1]) * (a[2] + b[2]);
    n[1] += (a[2] - b[2]) * (a[0] + b[0]);
    n[2] += (a[0] - b[0]) * (a[1] + b[1]);
    for (let k = 0; k < 3; k++) c[k] += a[k] / p.length;
  });
  const size = Math.hypot(...n) || 1;
  face.normal = n.map(v => v / size);
  face.center = c;
}

function object3d(canvas, build) {
  let turn = 0, lean = 0;
  const still = build.length ? null : build(); // shapes that never change are made once
  animate(canvas, (ctx, w, h, t) => {
    turn += (mouse.x - turn) * 0.08;
    lean += (mouse.y - lean) * 0.08;
    const angle = Math.sin(t * 0.8) * 0.42 + turn * 0.7, tilt = 0.36 + lean * 0.35;
    const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
    const zoom = h * 2.2, bob = Math.sin(t * 1.5) * h * 0.015;
    const rotate = ([x, y, z]) => {
      const x1 = x * ca - z * sa, z1 = x * sa + z * ca;
      return [x1, y * ct + z1 * st, z1 * ct - y * st];
    };
    const paint = (points, color, shade) => {
      ctx.beginPath();
      for (const point of points) {
        const p = rotate(point), near = zoom / (p[2] + 10);
        ctx.lineTo(w / 2 + p[0] * near, h * 0.5 + bob - p[1] * near);
      }
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = `rgb(${color.map(v => Math.min(255, v * shade) | 0)})`;
      ctx.fill();
      ctx.stroke();
    };
    ctx.lineWidth = 0.7;
    ctx.lineJoin = "round";
    for (const shape of still || build(t)) {
      const seen = [];
      for (const face of shape) {
        if (!face.normal) measureFace(face);
        const n = rotate(face.normal), c = rotate(face.center);
        if (n[0] * c[0] + n[1] * c[1] + n[2] * (c[2] + 10) >= 0) continue; // the side that faces away
        seen.push({ face, depth: c[2], light: -0.3 * n[0] + 0.55 * n[1] - 0.78 * n[2] });
      }
      seen.sort((a, b) => b.depth - a.depth);
      for (const { face, light } of seen) {
        const shade = 0.58 + 0.5 * Math.max(0, light);
        paint(face.points, face.color, shade);
        for (const m of face.marks) paint(m.points, m.color, shade);
      }
    }
  });
}
function start3d() {
  document.querySelectorAll("[data-chart]:not([data-on])").forEach(c => {
    c.dataset.on = "yes";
    if (c.dataset.chart === "lines") lineChart3d(c);
    else object3d(c, OBJECTS[c.dataset.chart]);
  });
}
start3d();

// Cards tilt towards the mouse (not on touch screens)
if (!calm && matchMedia("(hover: hover)").matches) {
  let active = null;
  const reset = () => {
    if (!active) return;
    active.classList.remove("tilt");
    active.style.removeProperty("--rx");
    active.style.removeProperty("--ry");
    active = null;
  };
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".card, .sheet");
    if (card !== active) reset();
    if (!card) return;
    active = card;
    const box = card.getBoundingClientRect();
    card.classList.add("tilt");
    card.style.setProperty("--ry", ((e.clientX - box.left) / box.width - 0.5) * 12 + "deg");
    card.style.setProperty("--rx", (0.5 - (e.clientY - box.top) / box.height) * 10 + "deg");
  });
  document.documentElement.addEventListener("pointerleave", reset);
}

// Lists on Education and Experience: items come forward near the mouse and roll in 3D while scrolling
function list3d(list) {
  const rows = [...list.children].map(el => ({ el, lift: 0, rx: 0, ry: 0, roll: 0 }));
  let over = null, speed = 0, lastY = scrollY, running = false;

  function step() {
    let moving = Math.abs(speed) > 0.05;
    rows.forEach((row, i) => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = row.el;
      const gap = over ? (over.y - offsetTop) / offsetHeight - 0.5 : 9; // distance from the mouse, in rows
      const side = over ? (over.x - offsetLeft) / offsetWidth - 0.5 : 9; // and to the side
      const away = Math.max(0, Math.abs(side) - 0.5) * 3;
      const near = Math.max(0, 1 - Math.hypot(gap, away) / 2.4);
      const goal = {
        lift: near * near * 70,
        rx: over ? Math.max(-1, Math.min(1, gap)) * -16 * near : 0,
        ry: over ? Math.max(-0.5, Math.min(0.5, side)) * 22 * near : 0,
        roll: i ? rows[i - 1].roll : speed // each row follows the one above, like a wave
      };
      for (const key in goal) {
        row[key] += (goal[key] - row[key]) * (key === "roll" ? 0.4 : 0.16);
        if (Math.abs(goal[key] - row[key]) > 0.05) moving = true;
      }
      row.el.style.transform = `translateZ(${row.lift.toFixed(1)}px) rotateX(${(row.rx + row.roll).toFixed(2)}deg) rotateY(${row.ry.toFixed(2)}deg)`;
      row.el.style.zIndex = Math.round(row.lift);
      row.el.classList.toggle("on", Math.abs(gap) < 0.6 && away === 0);
    });
    speed *= 0.86;
    if (moving) requestAnimationFrame(step);
    else running = false;
  }
  const start = () => { if (!running) { running = true; requestAnimationFrame(step); } };

  list.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const box = list.getBoundingClientRect();
    over = { x: e.clientX - box.left, y: e.clientY - box.top };
    start();
  });
  list.addEventListener("pointerleave", () => { over = null; start(); });
  addEventListener("scroll", () => {
    speed = Math.max(-55, Math.min(55, speed + (scrollY - lastY) * 0.7));
    lastY = scrollY;
    start();
  }, { passive: true });
}
if (!calm) document.querySelectorAll(".learning, .jobs").forEach(list3d);

// ===== 5. DATA CLEANING DEMO on the Home page (sample data) =====
if (current === "index") {
  // Each row: the messy version, and the clean version. null means the row is a repeat and is removed.
  const ROWS = [
    { raw: ["03/11/25", "Product A", "12", "200", "2400"], clean: ["03 Nov 25", "Product A", 12, 200, 2400] },
    { raw: ["2025-11-04", "product a", "8", "200", "1600"], clean: ["04 Nov 25", "Product A", 8, 200, 1600] },
    { raw: ["04-Nov-25", "Product B", "15", "150", ""], clean: ["04 Nov 25", "Product B", 15, 150, 2250] },
    { raw: ["03/11/25", "Product A", "12", "200", "2400"], clean: null },
    { raw: ["5 Nov 25", "PRODUCT C", "10", "300", "3000"], clean: ["05 Nov 25", "Product C", 10, 300, 3000] },
    { raw: ["06/11/2025", "Product B", "9", "150", "1350"], clean: ["06 Nov 25", "Product B", 9, 150, 1350] }
  ];
  const wait = ms => new Promise(done => setTimeout(done, calm ? 0 : ms));
  const button = get("demoButton"), body = get("demoRows"), result = get("demoResult");
  let isClean = false;

  const show = value => typeof value === "number" ? value.toLocaleString("en-IN") : value;
  const rawCells = row => row.raw.map((v, i) => {
    const bad = !row.clean || (row.clean[i] !== v && String(row.clean[i]) !== v);
    return `<td class="${bad ? "bad" : ""}">${v || "blank"}</td>`;
  }).join("");
  const cleanCells = row => row.clean.map((v, i) => `<td class="${String(v) === row.raw[i] ? "" : "good"}">${show(v)}</td>`).join("");

  function showRaw() {
    body.innerHTML = ROWS.map(row => `<tr>${rawCells(row)}</tr>`).join("");
    result.innerHTML = `<h3>Problems in this data</h3>
      <ul><li>Dates are written in different ways</li><li>Product names do not match</li><li>One amount is blank</li><li>One row is repeated</li></ul>`;
  }
  function showAnswer() {
    const total = {};
    for (const { clean } of ROWS) if (clean) total[clean[1]] = (total[clean[1]] || 0) + clean[4];
    const most = Math.max(...Object.values(total));
    const best = Object.keys(total).find(name => total[name] === most);
    const colors = ["#2676e2", "#60b4fa", "#2cc8dc"];
    result.innerHTML = `<h3>${best} has the highest sales</h3>
      <div class="columns">${Object.entries(total).map(([name, value], i) =>
        `<div><strong>${show(value)}</strong><i style="--h:${value / most};--c:${colors[i]}"></i><span>${name}</span></div>`).join("")}</div>`;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    if (isClean) {
      showRaw();
    } else {
      const rows = [...body.children];
      for (let i = 0; i < ROWS.length; i++) {
        rows[i].classList.add(ROWS[i].clean ? "turn" : "gone");
        await wait(290);
        if (ROWS[i].clean) rows[i].innerHTML = cleanCells(ROWS[i]);
        else rows[i].innerHTML = `<td colspan="5">&nbsp;</td>`;
        rows[i].classList.remove("turn");
        await wait(110);
      }
      rows.filter((_, i) => !ROWS[i].clean).forEach(row => row.remove());
      showAnswer();
    }
    isClean = !isClean;
    button.textContent = isClean ? "Show the messy data again" : "Clean the data";
    button.disabled = false;
  });
  showRaw();
}

// ===== 6. ONE QUESTION, FOUR TOOLS on the Skills page (same sample data as Home) =====
if (current === "skills") {
  const TOTALS = [["Product A", 4000], ["Product B", 3600], ["Product C", 3000]];
  // In the code, <b> is blue and <em> is green
  const TOOLS = {
    "Excel": { file: "sales.xlsx", note: "Total for each product", code: `<b>=SUMIFS</b>(E2:E6, B2:B6, <em>"Product A"</em>)
<b>=SUMIFS</b>(E2:E6, B2:B6, <em>"Product B"</em>)
<b>=SUMIFS</b>(E2:E6, B2:B6, <em>"Product C"</em>)` },
    "SQL": { file: "sales.sql", note: "Query result", code: `<b>SELECT</b> product, <b>SUM</b>(amount) <b>AS</b> total_sales
<b>FROM</b> sales
<b>GROUP BY</b> product
<b>ORDER BY</b> total_sales <b>DESC</b>;` },
    "Power BI": { file: "Measure (DAX)", note: "Total Sales by Product", chart: true, code: `Total Sales = <b>SUM</b>(Sales[Amount])` },
    "Python": { file: "sales.py", note: "Printed result", code: `<b>import</b> pandas <b>as</b> pd

sales = pd.<b>read_excel</b>(<em>"sales.xlsx"</em>)
total = sales.<b>groupby</b>(<em>"Product"</em>)[<em>"Amount"</em>].<b>sum</b>()
<b>print</b>(total.<b>sort_values</b>(ascending=<b>False</b>))` }
  };
  let run = 0;

  function result(tool) {
    const colors = ["#2676e2", "#60b4fa", "#2cc8dc"];
    const number = v => v.toLocaleString("en-IN");
    get("toolResult").innerHTML = `<h3>${tool.note}</h3>` + (tool.chart
      ? `<div class="columns">${TOTALS.map(([name, v], i) =>
          `<div><strong>${number(v)}</strong><i style="--h:${v / TOTALS[0][1]};--c:${colors[i]}"></i><span>${name}</span></div>`).join("")}</div>`
      : `<table class="answer"><thead><tr><th>Product</th><th>Total sales</th></tr></thead><tbody>${TOTALS.map(([name, v]) =>
          `<tr><td>${name}</td><td>${number(v)}</td></tr>`).join("")}</tbody></table>`);
  }

  async function choose(name) {
    const mine = ++run, tool = TOOLS[name];
    get("toolTabs").innerHTML = Object.keys(TOOLS).map(n => `<button type="button" aria-pressed="${n === name}">${n}</button>`).join("");
    get("toolFile").textContent = tool.file;
    get("toolResult").innerHTML = `<h3>${tool.note}</h3>`;
    if (!calm) { // types the code, keeping the colours
      const pieces = tool.code.match(/<[^>]+>|[^<]/g);
      let html = "";
      for (let i = 0; i < pieces.length; i++) {
        html += pieces[i];
        if (pieces[i].length > 1 || i % 2) continue;
        get("toolCode").innerHTML = html;
        await new Promise(done => setTimeout(done, 14));
        if (mine !== run) return; // another tool was chosen
      }
    }
    get("toolCode").innerHTML = tool.code;
    result(tool);
  }
  get("toolTabs").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (btn) choose(btn.textContent);
  });
  choose("Excel");
}
