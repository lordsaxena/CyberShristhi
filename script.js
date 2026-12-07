/* ================= CONFIG (edit) ================= */
const FEST_DATE = new Date("2027-03-12T09:00:00+05:30"); // placeholder — set real date
const WHATSAPP = "917275112007";                          // KIT admission WhatsApp (kit.ac.in)
const ERP_URL = "";                                       // put your real KIT ERP login URL here

/* ================= DATA ================= */
const exhibits = [
  ["Tech Summit","Engineering the future through disruptive innovations","rgba(0,240,200,.4)"],
  ["AI Summit","Exploring the frontiers of artificial intelligence and machine learning","rgba(122,92,255,.45)"],
  ["Cyber Conclave","Defending the digital world — security, privacy and ethical hacking","rgba(255,61,129,.4)"],
  ["MedTech","Revolutionising healthcare with advanced medical engineering","rgba(0,240,200,.4)"],
  ["Space & Aerospace","Scaling new heights in aerospace and interplanetary exploration","rgba(122,92,255,.45)"],
  ["E-Conclave","Igniting the entrepreneurial spirit of tomorrow's leaders","rgba(255,61,129,.4)"],
  ["Sustainability","Crafting eco-friendly solutions for a greener planet","rgba(0,240,200,.4)"],
  ["Industry 4.0","Mastering the smart manufacturing and automation revolution","rgba(122,92,255,.45)"],
  ["Women in Tech Panel","Celebrating and empowering women leaders in the tech ecosystem","rgba(255,61,129,.4)"],
  ["Vision 360","Shaping technology policy through multifaceted dialogue","rgba(0,240,200,.4)"],
];
const competitions = [
  ["CODE","Code Sprint","Competitive programming across DSA and problem solving.","Prize pool: TBA"],
  ["CTF","Capture The Flag","Jeopardy-style cybersecurity challenges: web, crypto, forensics.","Prize pool: TBA"],
  ["ROBO","RoboWars","Design, build and battle your bot in the arena.","Prize pool: TBA"],
  ["AI","AI Quest","Machine learning challenge on a real-world dataset.","Prize pool: TBA"],
  ["DESIGN","UI/UX Showdown","Redesign a product experience in a timed sprint.","Prize pool: TBA"],
  ["QUIZ","Tech Quiz","A battle of wits across science, tech and pop-culture.","Prize pool: TBA"],
];
const workshops = [
  ["WS-01","Ethical Hacking & Pentesting","Hands-on recon, exploitation and reporting."],
  ["WS-02","Generative AI in Practice","Build and deploy LLM-powered apps."],
  ["WS-03","Full-Stack Web Development","From React frontends to API backends."],
  ["WS-04","IoT & Embedded Systems","Sensors, microcontrollers and cloud dashboards."],
  ["WS-05","Cloud & DevOps Essentials","CI/CD, containers and deployment."],
  ["WS-06","Data Science with Python","Analysis, visualisation and modelling."],
];
const hacks = [
  ["24 HRS","CyberShristhi Hackathon","Build a working prototype around AI, security or sustainability."],
  ["36 HRS","Cyber Defence Challenge","Blue-team vs red-team simulated attack and defence."],
  ["48 HRS","Innovate for India","Solve problems for campuses, cities and communities."],
];
/* Programmes — from kit.ac.in */
const programmes = [
  ["Engineering",[["B.Tech (CS)","4 yrs","https://kit.ac.in/btechcs"],["B.Tech (IT)","4 yrs","https://kit.ac.in/btech-it"],["B.Tech (EC)","4 yrs","https://kit.ac.in/btechec"],["B.Tech (EE)","4 yrs","https://kit.ac.in/btech-ee"],["B.Tech (ME)","4 yrs","https://kit.ac.in/btech-me"],["B.Tech (CS-AI ML)","4 yrs","https://kit.ac.in/btechcs-aiml#14"],["B.Tech (CS-AI)","4 yrs","https://kit.ac.in/btechai"],["B.Tech (CS-DS)","4 yrs","https://kit.ac.in/btechds"],["B.Tech (Biotechnology)","4 yrs","https://kit.ac.in/b-techbiotechnology#32"],["B.Tech (Lateral)","3 yrs","https://kit.ac.in/b-techlateral#34"]]],
  ["Computer Application",[["BCA","3 yrs","https://kit.ac.in/bca#36"],["MCA","2 yrs","https://kit.ac.in/mca#38"],["MCA (Lateral)","1 yr","https://kit.ac.in/mca-lateral#40"]]],
  ["Pharmacy",[["B.Pharma","4 yrs","https://kit.ac.in/bpharma"],["B.Pharma (Lateral)","3 yrs","https://kit.ac.in/bpharma-lateral"],["D.Pharma","2 yrs","https://kit.ac.in/d-pharma"]]],
  ["Polytechnic",[["Diploma (CS)","3 yrs","https://kit.ac.in/diploma-cs"],["Diploma (EE)","3 yrs","https://kit.ac.in/diploma-ee"],["Diploma (ME-P)","3 yrs","https://kit.ac.in/diploma-mep"],["Diploma (Lateral)","2 yrs","https://kit.ac.in/diploma-lateral"]]],
  ["Business Management",[["BBA","3 yrs","https://kit.ac.in/bba#42"],["MBA","2 yrs","https://kit.ac.in/mba"],["MBA (Lateral)","1 yr","https://kit.ac.in/mba-lateral"]]],
];
const recruiters = ["Wipro","HCL","Accenture","IBM","Infosys","TCS","Tech Mahindra","Cognizant"];
/* Faculty — compiled from public KIT listings; VERIFY and extend with the official faculty page */
const director = { name:"Prof. (Dr.) Brajesh Varshney", role:"Director", email:"director.kit@kit.ac.in", note:"Founder faculty member, joined KIT in 2004; formerly HOD (Mechanical Engineering), Assistant Dean Academics and Dean Academics." };
const faculty = [
  { name:"Mr. Akhilesh Pandey", role:"Assistant Professor · HOD", dept:"CSE / IT", q:"Ph.D(P), M.Tech, MCA", email:"akhilesh.pandey@kit.ac.in", hod:true },
  { name:"Dr. Shalini Gupta", role:"Associate Professor", dept:"CSE / IT", q:"Ph.D, M.Tech, MCA, B.Sc. (CS)", email:"shalini.gupta@kit.ac.in" },
  { name:"Mr. Rahul Singh", role:"Assistant Professor", dept:"CSE / IT", q:"", email:"rs@kit.ac.in" },
  { name:"Mr. Vimal Kumar Awasthi", role:"Assistant Professor", dept:"CSE / IT", q:"", email:"vka@kit.ac.in" },
  { name:"Ms. Farah Shan", role:"Assistant Professor", dept:"CSE / IT", q:"", email:"fsk@kit.ac.in" },
  { name:"Dr. Rakesh Kumar Pandey", role:"Associate Professor", dept:"Electrical", q:"", email:"rkp@kit.ac.in" },
  { name:"Mr. Abhishek Vishnoi", role:"Assistant Professor", dept:"Electrical", q:"", email:"abv@kit.ac.in" },
  { name:"Ms. Almas", role:"Assistant Professor", dept:"Electrical", q:"", email:"" },
  { name:"Dr. Digamber Singh", role:"Associate Professor", dept:"Mechanical", q:"", email:"" },
  { name:"Mr. Dhananjay Singh", role:"Assistant Professor", dept:"Mechanical", q:"", email:"dhananjay.singh@kit.ac.in" },
];
const faqs = [
  ["What is CyberShristhi?","CyberShristhi is the annual technical and entrepreneurial festival of Kanpur Institute of Technology, bringing together students, startups and industry leaders through competitions, hackathons, workshops, exhibitions and tech talks."],
  ["Who is eligible to participate in CyberShristhi'27?","Students from schools, colleges and universities across India can participate. Some events may have specific eligibility; check each event page."],
  ["What are the official dates of CyberShristhi'27?","Dates will be announced soon on this website and our social channels."],
  ["Can I participate in multiple events?","Yes, as long as their schedules do not overlap."],
  ["What is the Festival Pass fee and what does it include?","Pass details and pricing will be published when registrations open."],
  ["What is the payment process?","Payments will be accepted online through the registration portal."],
  ["Is hostel accommodation available?","KIT has separate on-campus hostels for boys and girls with 24/7 security, Wi-Fi, laundry and a mess. Call 8262-905-906 for outstation participants."],
];

/* ================= HELPERS ================= */
gsap.registerPlugin(ScrollTrigger);
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const pad = (n, l = 2) => String(n).padStart(l, "0");
const isTouch = matchMedia("(hover:none)").matches;
const initials = n => n.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|\(Dr\.\))\s*/g, "").replace(/\(Dr\.\)\s*/,"").split(" ").filter(Boolean).slice(0,2).map(w => w[0]).join("");

/* Text scramble */
const CH = "!<>-_\\/[]{}=+*^?#01";
function scramble(el) {
  if (!el.dataset.t) el.dataset.t = el.textContent;
  const text = el.dataset.t; let f = 0;
  clearInterval(el._s);
  el._s = setInterval(() => {
    el.textContent = text.split("").map((c, i) => i < f / 2 ? c : (c === " " ? " " : CH[Math.random() * CH.length | 0])).join("");
    if (++f > text.length * 2) { clearInterval(el._s); el.textContent = text; }
  }, 30);
}

/* ================= CURSOR ================= */
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, vel = 0;
const dot = $("#cur-dot"), ring = $("#cur-ring"), lbl = $("#cur-label"), trail = $("#trail");
const T = Array.from({ length: 9 }, () => { const i = document.createElement("i"); trail.appendChild(i); return { el: i, x: mx, y: my }; });
addEventListener("pointermove", e => {
  vel = Math.min(60, vel + Math.hypot(e.clientX - mx, e.clientY - my));
  mx = e.clientX; my = e.clientY;
  document.body.style.setProperty("--mx", mx + "px");
  document.body.style.setProperty("--my", my + "px");
});
gsap.ticker.add(() => {
  rx += (mx - rx) * .16; ry += (my - ry) * .16; vel *= .92;
  dot.style.transform = `translate(${mx}px,${my}px)`;
  ring.style.transform = `translate(${rx}px,${ry}px)`;
  let px = mx, py = my;
  T.forEach((t, i) => {
    t.x += (px - t.x) * .35; t.y += (py - t.y) * .35; px = t.x; py = t.y;
    t.el.style.transform = `translate(${t.x}px,${t.y}px) scale(${1 - i / 10})`;
    t.el.style.opacity = (.5 - i * .05) * Math.min(1, vel / 8);
  });
});
document.addEventListener("pointerover", e => {
  const lb = e.target.closest("[data-cursor]");
  const hv = e.target.closest("a,button,summary,input,select,textarea,.xcard,.card,.exl li");
  document.body.classList.toggle("cur-label", !!lb);
  document.body.classList.toggle("cur-hover", !!hv && !lb);
  if (lb) lbl.textContent = lb.dataset.cursor;
});
addEventListener("pointerdown", e => {
  document.body.classList.add("cur-down");
  const r = document.createElement("div"); r.className = "ripple";
  r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px"; document.body.appendChild(r);
  gsap.to(r, { scale: 5, opacity: 0, duration: .7, ease: "power2.out", onComplete: () => r.remove() });
});
addEventListener("pointerup", () => document.body.classList.remove("cur-down"));

/* ================= WEBGL BACKGROUND ================= */
const canvas = $("#gl");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(60, 1, .1, 100); cam.position.z = 8;
const group = new THREE.Group(); scene.add(group);

const icoGeo = new THREE.IcosahedronGeometry(2.4, 3);
const ico = new THREE.Mesh(icoGeo, new THREE.MeshBasicMaterial({ color: 0x00f0c8, wireframe: true, transparent: true, opacity: .32 }));
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), new THREE.MeshBasicMaterial({ color: 0x7a5cff, wireframe: true, transparent: true, opacity: .55 }));
const ring3 = new THREE.Mesh(new THREE.TorusGeometry(3.4, .01, 8, 160), new THREE.MeshBasicMaterial({ color: 0xff3d81, transparent: true, opacity: .6 }));
ring3.rotation.x = 1.2;
group.add(ico, core, ring3);
const base = icoGeo.attributes.position.array.slice();

const N = 2200, pp = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  const r = 5 + Math.random() * 14, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1);
  pp[i * 3] = r * Math.sin(ph) * Math.cos(th); pp[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th); pp[i * 3 + 2] = r * Math.cos(ph);
}
const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
const stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x9ffcf0, size: .035, transparent: true, opacity: .8 }));
scene.add(stars);

function resizeGL() { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
resizeGL(); addEventListener("resize", resizeGL);

let scrollY_ = 0, tmx = 0, tmy = 0;
addEventListener("scroll", () => scrollY_ = scrollY);
addEventListener("pointermove", e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; });
const clock = new THREE.Clock();
gsap.ticker.add(() => {
  const t = clock.getElapsedTime(), pos = icoGeo.attributes.position, amp = .05 + vel * .004;
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
    const k = 1 + Math.sin(x * 1.6 + t * 1.4) * Math.cos(y * 1.6 + t) * amp * 2;
    pos.setXYZ(i, x * k, y * k, z * k);
  }
  pos.needsUpdate = true;
  ico.rotation.y = t * .12 + scrollY_ * .0007; ico.rotation.x = t * .05 + tmy * .6;
  core.rotation.y = -t * .3; core.rotation.x = t * .2;
  ring3.rotation.z = t * .25; ring3.rotation.y = tmx;
  stars.rotation.y = t * .015 + scrollY_ * .0002; stars.rotation.x = tmy * .2;
  group.rotation.y += (tmx * .8 - group.rotation.y) * .05;
  group.rotation.x += (tmy * .5 - group.rotation.x) * .05;
  renderer.render(scene, cam);
});
function moveGL(route) {
  const home = route === "home", mobile = innerWidth < 900;
  gsap.to(group.position, { x: home ? 0 : (mobile ? 0 : 4.2), y: home ? (mobile ? 1.5 : 0) : (mobile ? 3 : 0), duration: 1.4, ease: "power3.inOut" });
  const s = home ? 1 : .6; gsap.to(group.scale, { x: s, y: s, z: s, duration: 1.4, ease: "power3.inOut" });
}

/* ================= VIEWS ================= */
const split = t => t.split(" ").map(w => `<span class="w"><span>${w}</span></span>`).join(" ");
const head = (eyebrow, title, lead = "") =>
  `<div class="page-head"><p class="eyebrow">${eyebrow}</p><h2 class="big split">${split(title)}</h2>${lead ? `<p class="lead rv">${lead}</p>` : ""}</div>`;
const mq = (items, cls = "") => `<div class="mq ${cls}"><div class="tr">${[...items, ...items, ...items, ...items].map(i => `<span>${i}</span>`).join("")}</div></div>`;

const views = {
  home: () => `
  <section class="hero">
    <div class="meta"><span><b>●</b> KANPUR INSTITUTE OF TECHNOLOGY</span><span>ANNUAL TECH FEST</span><span>EDITION <b>'27</b></span></div>
    <h1 id="hero-title">${"CYBER".split("").map(c => `<span class="l">${c}</span>`).join("")}<br/>${"SHRISTHI".split("").map(c => `<span class="l o">${c}</span>`).join("")}<span class="l">'27</span></h1>
    <p class="tag">Everything begins with a single event. From a single spark, an infinite future.</p>
    <div class="cta">
      <a href="#/contact" class="btn" data-magnetic data-cursor="GO">REGISTER NOW</a>
      <a href="#/events" class="btn ghost" data-magnetic>EXPLORE EXHIBITS</a>
    </div>
    <div class="counter"><div><b id="d">000</b><small>DAYS</small></div><div><b id="h">00</b><small>HRS</small></div><div><b id="m">00</b><small>MIN</small></div><div><b id="s">00</b><small>SEC</small></div></div>
    <div class="scrollhint">SCROLL</div>
  </section>

  ${mq(["CYBERSHRISTHI'27", "✦", "HACK", "✦", "BUILD", "✦", "COMPETE", "✦", "INNOVATE", "✦"])}

  <section class="stats">
    <div><b data-count="51" data-suffix=" LPA">0</b><span>Highest Package</span></div>
    <div><b data-count="2234" data-suffix="+">0</b><span>Students Placed</span></div>
    <div><b data-count="22" data-suffix="+">0</b><span>Years of Excellence</span></div>
    <div><b data-count="200" data-suffix="+">0</b><span>Recruiting Companies</span></div>
  </section>

  <section id="hs">
    <div class="hs-title"><p class="eyebrow">The first exhibit</p><h2 class="big" style="margin:0">The <em>Origin</em></h2></div>
    <div id="hs-track">
      ${exhibits.map(([t, d, g], i) => `<a href="#/events" class="xcard" style="--g:${g}" data-cursor="OPEN"><div><span class="n">${pad(i + 1)} / ${pad(exhibits.length)}</span></div><div><h3>${t}</h3><p>${d}</p></div><span class="arrow">↗</span></a>`).join("")}
      <a href="#/events" class="xcard end" data-cursor="ALL"><h3>View all events</h3><span class="arrow" style="color:#001a15;font-size:60px">→</span></a>
    </div>
  </section>

  <section class="sec">
    <p class="eyebrow">Host Institute</p>
    <h2 class="big split">Kanpur Institute of <em>Technology</em></h2>
    <p class="lead rv">Building excellence since 2004. KIT is an Autonomous Institute (conferred by UGC &amp; AKTU), NAAC 'A' Grade, approved by AICTE, New Delhi, and affiliated to AKTU, Lucknow. A 25-acre lush green campus with 25,000+ alumni and a 90%+ placement record.</p>
    <div class="two">
      <article class="card tilt rv"><h3>Kanpur Institute of Technology</h3><p>AKTU Code: 165 · BTE Code: 3394<br/>Approved by AICTE, New Delhi<br/>Affiliated to AKTU, Lucknow &amp; BTE, Lucknow</p><div class="chips"><span>B.Tech</span><span>BBA</span><span>BCA</span><span>MBA</span><span>MCA</span><span>Polytechnic</span></div><a class="link" href="https://kit.ac.in/kit" target="_blank" rel="noopener">Visit Website →</a></article>
      <article class="card tilt rv"><h3>Kanpur Institute of Tech &amp; Pharmacy</h3><p>AKTU Code: 550 · BTE Code: 3380<br/>Approved by PCI, New Delhi<br/>Affiliated to AKTU &amp; BTE, Lucknow</p><div class="chips"><span>B.Pharm</span><span>D.Pharm</span></div><a class="link" href="https://www.kit.ac.in/kitp/" target="_blank" rel="noopener">Visit Website →</a></article>
    </div>
  </section>

  <section class="sec">
    <p class="eyebrow">Why KIT</p>
    <div class="grid four">
      <article class="card tilt rv"><h4>Up to 100% Scholarship</h4><p>Merit-based scholarships for deserving students across all programmes.</p></article>
      <article class="card tilt rv"><h4>25 Acre Campus</h4><p>Modern campus with state-of-the-art labs, libraries and sports facilities.</p></article>
      <article class="card tilt rv"><h4>25,000+ Alumni</h4><p>A thriving alumni community across top companies and startups.</p></article>
      <article class="card tilt rv"><h4>90%+ Placements</h4><p>148+ recruiting companies visit the campus annually.</p></article>
    </div>
  </section>

  <section class="sec">
    <p class="eyebrow">Programmes</p>
    <h2 class="big split">30+ <em>Programmes</em></h2>
    <div class="grid three">
      ${programmes.map(([n, l]) => `<article class="card tilt prog rv"><h4>${n}</h4><ul>${l.map(([x, y, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${x}</a><span>${y}</span></li>`).join("")}</ul></article>`).join("")}
    </div>
  </section>

  <section class="sec">
    <p class="eyebrow">Infrastructure</p>
    <h2 class="big split">World-class <em>Campus</em></h2>
    <div class="gallery">
      <figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/digital-classroom.png" alt=""/><figcaption>Smart Classrooms</figcaption></figure>
      <figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/computer-lab.jpg" alt=""/><figcaption>Advanced Laboratories</figcaption></figure>
      <figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/library.png" alt=""/><figcaption>Digital Library &amp; Zones</figcaption></figure>
      <figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/sports.png" alt=""/><figcaption>Sports &amp; Recreation</figcaption></figure>
    </div>
  </section>

  <section class="sec" style="padding-inline:0">
    <p class="eyebrow" style="margin-left:4vw">Top Recruiters · 148+ companies</p>
    ${mq(recruiters)}
  </section>

  <section class="sec">
    <p class="eyebrow">FAQ</p><h2 class="big split">Questions</h2>
    <div class="faq">${faqs.map(([q, a], i) => `<details class="rv"><summary><span><i>${pad(i + 1)}</i>${q}</span></summary><p>${a}</p></details>`).join("")}</div>
  </section>`,

  events: () => head("The first exhibit", "The Origin", "Every revolution has an origin. Ten exhibits. One festival.") +
    `<section class="sec" style="padding-top:40px"><ul class="exl">${exhibits.map(([t, d], i) => `<li class="rv" data-cursor="OPEN"><span class="n">${pad(i + 1)}</span><div><h3>${t}</h3><p>${d}</p></div><span class="go">↗</span></li>`).join("")}</ul></section>`,

  competitions: () => head("Compete", "Competitions", "Prove your skills, win glory and prizes.") +
    `<section class="sec" style="padding-top:40px"><div class="grid">${competitions.map(([tg, t, d, p]) => `<article class="card tilt rv"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><div class="pz">${p}</div><a class="link" href="#/contact">Register →</a></article>`).join("")}</div></section>`,

  workshops: () => head("Learn", "Workshops", "Hands-on sessions led by industry experts and faculty.") +
    `<section class="sec" style="padding-top:40px"><div class="grid">${workshops.map(([tg, t, d]) => `<article class="card tilt rv"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><a class="link" href="#/contact">Enrol →</a></article>`).join("")}</div></section>`,

  hackathons: () => head("Build", "Hackathons", "Sleepless nights. Big ideas. Working prototypes.") +
    `<section class="sec" style="padding-top:40px"><div class="grid three">${hacks.map(([tg, t, d]) => `<article class="card tilt rv"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><a class="link" href="#/contact">Apply →</a></article>`).join("")}</div></section>`,

  faculty: () => head("Our mentors", "Faculty", "The people who shape KIT — compiled from public KIT listings; replace with the official faculty database.") +
    `<section class="sec" style="padding-top:40px">
      <article class="card tilt director rv"><div class="av">${initials(director.name)}</div><div><span class="tg mono" style="color:var(--a);font-size:11px;letter-spacing:.25em">${director.role.toUpperCase()}</span><h3 style="font-size:32px;margin:6px 0 10px">${director.name}</h3><p>${director.note}</p><a class="link" href="mailto:${director.email}">${director.email}</a></div></article>
      <div class="filters" id="filters">${["All", "CSE / IT", "Electrical", "Mechanical"].map((f, i) => `<button class="${i ? "" : "on"}" data-f="${f}" data-cursor="">${f}</button>`).join("")}</div>
      <div class="grid three" id="facGrid">${faculty.map(f => `<article class="card tilt fac-card rv" data-d="${f.dept}">${f.hod ? '<span class="hodtag">HOD</span>' : ""}<div class="fac"><div class="av">${initials(f.name)}</div><div><h4>${f.name}</h4><small>${f.role.toUpperCase()}</small><span>Dept. of ${f.dept}</span>${f.q ? `<span>${f.q}</span>` : ""}${f.email ? `<a href="mailto:${f.email}">${f.email}</a>` : ""}</div></div></article>`).join("")}</div>
    </section>`,

  erp: () => head("Student portal", "KIT ERP", "Attendance, fees, results and timetable in one place.") +
    `<section class="sec erp-wrap" style="padding-top:40px">
      <div id="erpLogin"><article class="card login rv"><span class="demo">DEMO UI</span><h3>Sign in</h3><p>Use any ID and password to preview the dashboard.${ERP_URL ? `<br/><a class="link" href="${ERP_URL}" target="_blank" rel="noopener">Open the official KIT ERP →</a>` : ""}</p>
        <form class="form" id="erpForm"><input placeholder="Student / Faculty ID" required /><input type="password" placeholder="Password" required /><button class="btn" type="submit" data-magnetic>LOGIN</button></form></article></div>
      <div id="erpDash" style="display:none">
        <div class="dash">
          <aside class="card side"><h4 style="margin-bottom:16px">Hello, <span id="who">Student</span></h4>
            ${["Overview", "Attendance", "Timetable", "Fees", "Results"].map((t, i) => `<button class="${i ? "" : "on"}" data-p="${t}">${t}</button>`).join("")}
            <button id="logout" style="color:var(--c)">Logout</button></aside>
          <div>
            <div class="panel on" data-p="Overview"><div class="grid four">
              <article class="card"><span class="tg">ATTENDANCE</span><h3>84%</h3><p>Overall this semester</p></article>
              <article class="card"><span class="tg">CGPA</span><h3>8.2</h3><p>Up to last semester</p></article>
              <article class="card"><span class="tg">FEES DUE</span><h3>₹ 0</h3><p>All dues cleared</p></article>
              <article class="card"><span class="tg">NOTICES</span><h3>3</h3><p>New this week</p></article></div>
              <article class="card" style="margin-top:20px"><h4>Notice board</h4><div class="tbl"><table><tr><td>CyberShristhi'27 volunteer registrations open</td><td><span class="pill ok">NEW</span></td></tr><tr><td>Mid-semester exam schedule released</td><td><span class="pill warn">IMPORTANT</span></td></tr><tr><td>Library timing update</td><td><span class="pill ok">INFO</span></td></tr></table></div></article></div>
            <div class="panel" data-p="Attendance"><article class="card"><h4>Subject-wise attendance</h4>
              ${[["Engineering Mathematics", 88], ["Applied Physics", 79], ["Fundamentals of Computer", 91], ["C Programming", 84], ["Communication Skills", 76]].map(([s, v]) => `<div style="display:flex;justify-content:space-between;font-size:14px"><span>${s}</span><span class="mono">${v}%</span></div><div class="bar"><b data-w="${v}"></b></div>`).join("")}</article></div>
            <div class="panel" data-p="Timetable"><article class="card tbl"><table><tr><th>Time</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th></tr>
              <tr><td>09:30</td><td>Maths</td><td>Physics</td><td>C Prog</td><td>Maths</td><td>FoC</td></tr>
              <tr><td>10:30</td><td>FoC</td><td>Maths</td><td>Physics</td><td>C Prog</td><td>Comm.</td></tr>
              <tr><td>11:30</td><td>C Lab</td><td>C Lab</td><td>Physics Lab</td><td>Physics Lab</td><td>Maths</td></tr>
              <tr><td>14:00</td><td>Comm.</td><td>FoC</td><td>Maths</td><td>Physics</td><td>C Prog</td></tr></table></article></div>
            <div class="panel" data-p="Fees"><article class="card tbl"><table><tr><th>Term</th><th>Amount</th><th>Status</th></tr><tr><td>Semester 1</td><td>₹ —</td><td><span class="pill ok">PAID</span></td></tr><tr><td>Semester 2</td><td>₹ —</td><td><span class="pill ok">PAID</span></td></tr></table></article></div>
            <div class="panel" data-p="Results"><article class="card tbl"><table><tr><th>Subject</th><th>Internal</th><th>Grade</th></tr><tr><td>Engineering Mathematics</td><td>24/30</td><td><span class="pill ok">A</span></td></tr><tr><td>Applied Physics</td><td>22/30</td><td><span class="pill ok">B+</span></td></tr><tr><td>C Programming</td><td>27/30</td><td><span class="pill ok">A+</span></td></tr></table></article></div>
          </div></div></div></section>`,

  sponsors: () => head("Partners", "Sponsors", "Join the companies that trust KIT graduates.") +
    `<section class="sec" style="padding-top:40px">
      ${[["TITLE SPONSOR", 1], ["ASSOCIATE SPONSORS", 3], ["POWERED BY / PARTNERS", 4]].map(([t, n]) => `<div class="tier"><h4>${t}</h4><div class="grid ${n === 1 ? "" : "four"}" style="${n === 1 ? "grid-template-columns:1fr" : ""}">${Array.from({ length: n }, () => `<div class="slot rv" data-cursor="YOU?">YOUR LOGO HERE</div>`).join("")}</div></div>`).join("")}
      <p class="eyebrow">Recruiters from KIT</p></section>` + mq(recruiters) +
    `<section class="sec"><a class="btn" href="mailto:cybershristhi@kit.ac.in?subject=Sponsorship%20Enquiry" data-magnetic data-cursor="MAIL">BECOME A SPONSOR</a></section>`,

  contact: () => head("Join the spark", "Register & Contact", "Send us your details and we'll reach out on WhatsApp.") +
    `<section class="sec" style="padding-top:40px"><form class="form rv" id="form">
      <input name="name" placeholder="Full Name *" required /><input name="phone" type="tel" placeholder="Phone *" required /><input name="email" type="email" placeholder="Email Id *" required />
      <select name="interest" required><option value="">Interested in *</option><option>Competitions</option><option>Workshops</option><option>Hackathons</option><option>Talks &amp; Summits</option><option>Sponsorship</option><option>Admissions at KIT</option></select>
      <textarea name="message" rows="4" placeholder="Your Message *" required></textarea>
      <button class="btn" type="submit" data-magnetic data-cursor="SEND">SUBMIT VIA WHATSAPP</button><p class="note" id="note"></p></form>
      <div class="two" style="margin-top:50px"><article class="card tilt rv"><h4>Helpline</h4><p><a class="link" href="tel:8262905906">8262-905-906</a><br/><a class="link" href="https://wa.me/917275112007?text=Hi" target="_blank" rel="noopener">WhatsApp 72751 12007</a></p></article>
      <article class="card tilt rv"><h4>Venue</h4><p>Kanpur Institute of Technology<br/>Kanpur, Uttar Pradesh, India</p><a class="link" href="https://kit.ac.in/" target="_blank" rel="noopener">kit.ac.in →</a></article></div></section>`,
};

/* ================= PER-VIEW INIT ================= */
let cd;
function initView(route) {
  ScrollTrigger.getAll().forEach(s => s.kill());
  clearInterval(cd);

  // Split headings
  $$(".split .w>span").forEach((s, i) => gsap.to(s, { y: 0, duration: 1.1, ease: "power4.out", delay: .05 * i }));
  // Hero letters
  const letters = $$("#hero-title .l");
  if (letters.length) {
    gsap.from(letters, { yPercent: 120, rotate: 6, opacity: 0, duration: 1.2, ease: "power4.out", stagger: .045, delay: .1 });
    $("#hero-title").onpointermove = e => letters.forEach(l => {
      const r = l.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy);
      if (d < 180) gsap.to(l, { x: -dx * .25, y: -dy * .25, rotate: dx * .03, duration: .4, overwrite: "auto" });
      else gsap.to(l, { x: 0, y: 0, rotate: 0, duration: .8, ease: "elastic.out(1,.4)", overwrite: "auto" });
    });
  }
  // Reveal
  $$(".rv").forEach(el => gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
  // Stat counters
  $$("[data-count]").forEach(el => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => {
    const o = { v: 0 }, tg = +el.dataset.count, sf = el.dataset.suffix || "";
    gsap.to(o, { v: tg, duration: 2, ease: "power3.out", onUpdate: () => el.textContent = Math.floor(o.v).toLocaleString("en-IN") + sf });
  } }));
  // Horizontal scroll
  const tr = $("#hs-track");
  if (tr) gsap.to(tr, { x: () => -(tr.scrollWidth - innerWidth), ease: "none", scrollTrigger: { trigger: "#hs", start: "top top", end: () => "+=" + (tr.scrollWidth - innerWidth), pin: true, scrub: 1, invalidateOnRefresh: true } });
  // Marquee speed on scroll
  $$(".mq .tr").forEach(m => ScrollTrigger.create({ trigger: m, start: "top bottom", end: "bottom top", onUpdate: s => gsap.to(m, { timeScale: 1 })}));

  // Countdown
  const tick = () => {
    if (!$("#d")) return;
    let diff = Math.max(0, FEST_DATE - new Date());
    const d = diff / 864e5 | 0; diff -= d * 864e5; const h = diff / 36e5 | 0; diff -= h * 36e5; const m = diff / 6e4 | 0; diff -= m * 6e4;
    $("#d").textContent = pad(d, 3); $("#h").textContent = pad(h); $("#m").textContent = pad(m); $("#s").textContent = pad(diff / 1e3 | 0);
  };
  tick(); cd = setInterval(tick, 1000);

  // Tilt cards
  if (!isTouch) $$(".tilt").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--gx", x * 100 + "%"); c.style.setProperty("--gy", y * 100 + "%");
      gsap.to(c, { rotateY: (x - .5) * 12, rotateX: (.5 - y) * 12, transformPerspective: 900, duration: .4, ease: "power2.out" });
    });
    c.addEventListener("pointerleave", () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .8, ease: "elastic.out(1,.5)" }));
  });
  // Magnetic
  if (!isTouch) $$("[data-magnetic]").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .5, duration: .3 }); });
    b.addEventListener("pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: .9, ease: "elastic.out(1,.4)" }));
  });
  // Scramble hover
  $$("[data-scramble]").forEach(el => el.onmouseenter = () => scramble(el));

  // Faculty filter
  $$("#filters button").forEach(b => b.onclick = () => {
    $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
    $$(".fac-card").forEach(c => {
      const show = b.dataset.f === "All" || c.dataset.d === b.dataset.f;
      gsap.to(c, { opacity: show ? 1 : 0, scale: show ? 1 : .9, duration: .4, onComplete: () => c.style.display = show ? "" : "none", onStart: () => { if (show) c.style.display = ""; } });
    });
    ScrollTrigger.refresh();
  });

  // ERP
  const ef = $("#erpForm");
  if (ef) {
    ef.onsubmit = e => {
      e.preventDefault(); $("#who").textContent = ef.querySelector("input").value;
      $("#erpLogin").style.display = "none"; $("#erpDash").style.display = "block";
      gsap.from("#erpDash .card", { y: 40, opacity: 0, stagger: .08, duration: .8, ease: "power3.out" });
    };
    $("#logout").onclick = () => { $("#erpDash").style.display = "none"; $("#erpLogin").style.display = "block"; ef.reset(); };
    $$(".side button[data-p]").forEach(b => b.onclick = () => {
      $$(".side button[data-p]").forEach(x => x.classList.toggle("on", x === b));
      $$(".panel").forEach(p => p.classList.toggle("on", p.dataset.p === b.dataset.p));
      $$(".panel.on .bar b").forEach(x => gsap.to(x, { width: x.dataset.w + "%", duration: 1.2, ease: "power3.out" }));
      gsap.from(".panel.on", { y: 20, opacity: 0, duration: .5 });
    });
    $$(".panel[data-p=Attendance] .bar b").forEach(x => x.style.width = "0");
  }

  // Contact form → WhatsApp
  const f = $("#form");
  if (f) f.onsubmit = e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f));
    const text = encodeURIComponent(`CyberShristhi'27 Enquiry\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nInterest: ${d.interest}\nMessage: ${d.message}`);
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
    $("#note").textContent = "Thank you! Opening WhatsApp to send your enquiry…"; f.reset();
  };

  // Active nav
  $$(".links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + route));
  moveGL(route);
  setTimeout(() => ScrollTrigger.refresh(), 300);
}

/* ================= ROUTER + TRANSITION ================= */
let current = null, busy = false;
function render(route) {
  $("#app").innerHTML = (views[route] || views.home)();
  scrollTo(0, 0); initView(route); current = route;
}
function go() {
  const route = (location.hash.replace("#/", "") || "home"); const r = views[route] ? route : "home";
  if (r === current || busy) return;
  if (!current) return render(r);
  busy = true; $("#curtainTxt").textContent = r === "erp" ? "KIT ERP" : r.toUpperCase();
  gsap.timeline({ onComplete: () => busy = false })
    .set("#curtain", { transformOrigin: "bottom" })
    .to("#curtain", { scaleY: 1, duration: .6, ease: "power4.inOut" })
    .add(() => render(r))
    .set("#curtain", { transformOrigin: "top" })
    .to("#curtain", { scaleY: 0, duration: .7, ease: "power4.inOut", delay: .15 });
  $("#links").classList.remove("open"); $("#burger").classList.remove("x");
}
addEventListener("hashchange", go);

/* ================= NAV ================= */
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 30));
$("#burger").onclick = () => { $("#links").classList.toggle("open"); $("#burger").classList.toggle("x"); };

/* ================= LOADER ================= */
const ld = { v: 0 };
gsap.to(ld, { v: 100, duration: 2, ease: "power2.inOut", onUpdate: () => { $("#ldNum").textContent = pad(Math.floor(ld.v), 3); $("#ldBar").style.width = ld.v + "%"; },
  onComplete: () => {
    gsap.to("#loader", { yPercent: -100, duration: .9, ease: "power4.inOut", onComplete: () => $("#loader").remove() });
    if (!location.hash) location.hash = "#/home";
    render((location.hash.replace("#/", "")) in views ? location.hash.replace("#/", "") : "home");
  } });