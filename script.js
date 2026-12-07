/* ===================== CONFIG ===================== */
const FEST_DATE = new Date("2027-03-12T09:00:00+05:30"); // placeholder — set the real fest date
const WHATSAPP = "917275112007";                          // KIT admission WhatsApp (kit.ac.in)

/* ===================== PUBLIC DATA ===================== */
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
const programmes = [
  ["Engineering",[["B.Tech (CS)","4 yrs","https://kit.ac.in/btechcs"],["B.Tech (IT)","4 yrs","https://kit.ac.in/btech-it"],["B.Tech (EC)","4 yrs","https://kit.ac.in/btechec"],["B.Tech (EE)","4 yrs","https://kit.ac.in/btech-ee"],["B.Tech (ME)","4 yrs","https://kit.ac.in/btech-me"],["B.Tech (CS-AI ML)","4 yrs","https://kit.ac.in/btechcs-aiml#14"],["B.Tech (CS-AI)","4 yrs","https://kit.ac.in/btechai"],["B.Tech (CS-DS)","4 yrs","https://kit.ac.in/btechds"],["B.Tech (Biotechnology)","4 yrs","https://kit.ac.in/b-techbiotechnology#32"],["B.Tech (Lateral)","3 yrs","https://kit.ac.in/b-techlateral#34"]]],
  ["Computer Application",[["BCA","3 yrs","https://kit.ac.in/bca#36"],["MCA","2 yrs","https://kit.ac.in/mca#38"],["MCA (Lateral)","1 yr","https://kit.ac.in/mca-lateral#40"]]],
  ["Pharmacy",[["B.Pharma","4 yrs","https://kit.ac.in/bpharma"],["B.Pharma (Lateral)","3 yrs","https://kit.ac.in/bpharma-lateral"],["D.Pharma","2 yrs","https://kit.ac.in/d-pharma"]]],
  ["Polytechnic",[["Diploma (CS)","3 yrs","https://kit.ac.in/diploma-cs"],["Diploma (EE)","3 yrs","https://kit.ac.in/diploma-ee"],["Diploma (ME-P)","3 yrs","https://kit.ac.in/diploma-mep"],["Diploma (Lateral)","2 yrs","https://kit.ac.in/diploma-lateral"]]],
  ["Business Management",[["BBA","3 yrs","https://kit.ac.in/bba#42"],["MBA","2 yrs","https://kit.ac.in/mba"],["MBA (Lateral)","1 yr","https://kit.ac.in/mba-lateral"]]],
];
const recruiters = ["Wipro","HCL","Accenture","IBM","Infosys","TCS","Tech Mahindra","Cognizant"];
const faqs = [
  ["What is CyberShristhi?","CyberShristhi is the annual technical and entrepreneurial festival of Kanpur Institute of Technology, bringing together students, startups and industry leaders through competitions, hackathons, workshops, exhibitions and tech talks."],
  ["Who is eligible to participate in CyberShristhi'27?","Students from schools, colleges and universities across India can participate. Some events may have specific eligibility."],
  ["What are the official dates of CyberShristhi'27?","Dates will be announced soon on this website and our social channels."],
  ["Can I participate in multiple events?","Yes, as long as their schedules do not overlap."],
  ["What does the Festival Pass include and cost?","Pass details and pricing will be published when registrations open."],
  ["Is hostel accommodation available?","KIT has separate on-campus hostels for boys and girls with 24/7 security, Wi-Fi, laundry and a mess. Call 8262-905-906 for outstation participants."],
];

/* Faculty page — compiled from public KIT listings; verify and extend with the official list.
   Photos: put files at assets/faculty/<name-slug>.jpg  (e.g. assets/faculty/akhilesh-pandey.jpg) */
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

/* ---- DIRECTOR + HOD MESSAGES ----
   Photos:  assets/director.jpg, assets/hod/cse.jpg, ee.jpg, me.jpg, ece.jpg, mgmt.jpg, pharma.jpg
   The names marked "Name of HOD" and every message with sample:true are DRAFT TEXT.
   Replace with the official name/message, then set sample:false to remove the draft badge. */
const DESK = [
  { short:"Director", name:"Prof. (Dr.) Brajesh Varshney", role:"Director", dept:"Kanpur Institute of Technology", q:"Founder faculty member, KIT since 2004", email:"director.kit@kit.ac.in", photo:"assets/director.jpg", ini:"BV", sample:true,
    msg:["Welcome to Kanpur Institute of Technology, where we have been building excellence since 2004.","Our mission is to nurture engineers, managers and pharmacists who combine strong fundamentals with curiosity, ethics and the courage to build. Festivals like CyberShristhi give our students a stage to turn ideas into reality.","I invite every student, partner and visitor to be part of this journey."] },
  { short:"CSE / IT", name:"Mr. Akhilesh Pandey", role:"Head of Department", dept:"Computer Science & Engineering", q:"Ph.D (P), M.Tech, MCA", email:"akhilesh.pandey@kit.ac.in", photo:"assets/hod/cse.jpg", ini:"AP", sample:true,
    msg:["Welcome to the Department of Computer Science & Engineering at KIT Kanpur.","We are committed to empowering our students with relevant, current technology so that they are prepared to compute in a globalised technical world, while staying aware of their ethical responsibilities.","Through hands-on labs, industry exposure and events like CyberShristhi, every student is encouraged to build, break and innovate."] },
  { short:"Electrical", name:"Name of HOD", role:"Head of Department", dept:"Electrical Engineering", q:"", email:"", photo:"assets/hod/ee.jpg", ini:"EE", sample:true,
    msg:["Welcome to the Department of Electrical Engineering.","Our curriculum blends strong theory with practical laboratory experience in power systems, machines, control and renewable energy.","We prepare graduates who are ready to power the next generation of industry."] },
  { short:"Mechanical", name:"Name of HOD", role:"Head of Department", dept:"Mechanical Engineering", q:"", email:"", photo:"assets/hod/me.jpg", ini:"ME", sample:true,
    msg:["Welcome to the Department of Mechanical Engineering, one of the founding departments of KIT.","We focus on design, manufacturing, thermal science and automation, with a strong culture of student projects and technical societies.","Join us and help engineer the machines of tomorrow."] },
  { short:"ECE", name:"Name of HOD", role:"Head of Department", dept:"Electronics & Communication", q:"", email:"", photo:"assets/hod/ece.jpg", ini:"EC", sample:true,
    msg:["Welcome to the Department of Electronics & Communication Engineering.","From embedded systems and VLSI to communication networks and IoT, our students learn by building real systems.","We look forward to guiding you through an exciting engineering journey."] },
  { short:"BBA / MBA", name:"Name of HOD", role:"Head of Department", dept:"Management Studies", q:"", email:"", photo:"assets/hod/mgmt.jpg", ini:"MB", sample:true,
    msg:["Welcome to the Department of Management Studies.","We nurture leaders with analytical thinking, ethical judgement and an entrepreneurial mindset through case studies, live projects and industry interaction.","Your leadership journey begins here."] },
  { short:"Pharmacy", name:"Name of HOD", role:"Head / Principal", dept:"Kanpur Institute of Tech & Pharmacy", q:"", email:"", photo:"assets/hod/pharma.jpg", ini:"PH", sample:true,
    msg:["Welcome to the Kanpur Institute of Technology & Pharmacy.","Our programmes combine rigorous pharmaceutical science with laboratory practice and professional ethics.","We are proud to prepare healthcare professionals for the future."] },
];

/* ===================== HELPERS ===================== */
gsap.registerPlugin(ScrollTrigger);
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const pad = (n, l = 2) => String(n).padStart(l, "0");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const isTouch = matchMedia("(hover:none)").matches;
const initials = n => n.replace(/\(Dr\.\)|Prof\.|Dr\.|Mr\.|Ms\./g, "").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const slug = n => n.replace(/\(Dr\.\)|Prof\.|Dr\.|Mr\.|Ms\./g, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rnd = seed => { let s = (seed % 2147483646) + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const fmt = s => new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const inr = n => "₹ " + n.toLocaleString("en-IN");
const av = (name, photo, cls = "", ini) => `<div class="av ${cls}"><span>${ini || initials(name)}</span>${photo ? `<img src="${photo}" alt="" loading="lazy" onerror="this.remove()">` : ""}</div>`;

const ICON = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  award: '<circle cx="12" cy="8" r="7"/><path d="M8.2 13.9L7 23l5-3 5 3-1.2-9.1"/>',
  clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  card: '<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
};
const ico = (n, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;

function toast(msg, type = "") {
  const t = document.createElement("div"); t.className = "toast " + type; t.textContent = msg; $("#toasts").appendChild(t);
  gsap.from(t, { x: 60, opacity: 0, duration: .4, ease: "power3.out" });
  setTimeout(() => gsap.to(t, { opacity: 0, y: 10, duration: .4, onComplete: () => t.remove() }), 3200);
}
function openModal(html) { $("#mBox").innerHTML = html; $("#modal").classList.add("open"); gsap.from("#mBox", { y: 40, opacity: 0, scale: .96, duration: .45, ease: "power3.out" }); }
function closeModal() { $("#modal").classList.remove("open"); }
$("#modal").addEventListener("click", e => { if (e.target.id === "modal" || e.target.closest("[data-close]")) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
document.addEventListener("click", e => { const t = e.target.closest("[data-toast]"); if (t) toast(t.dataset.toast); });

const CH = "!<>-_\\/[]{}=+*^?#01";
function scramble(el) {
  if (!el.dataset.t) el.dataset.t = el.textContent;
  const text = el.dataset.t; let f = 0; clearInterval(el._s);
  el._s = setInterval(() => {
    el.textContent = text.split("").map((c, i) => i < f / 2 ? c : (c === " " ? " " : CH[Math.random() * CH.length | 0])).join("");
    if (++f > text.length * 2) { clearInterval(el._s); el.textContent = text; }
  }, 30);
}

/* ===================== CURSOR ===================== */
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, vel = 0;
const dot = $("#cur-dot"), cursorRing = $("#cur-ring"), lbl = $("#cur-label"), trail = $("#trail");
const T = Array.from({ length: 9 }, () => { const i = document.createElement("i"); trail.appendChild(i); return { el: i, x: mx, y: my }; });
addEventListener("pointermove", e => {
  vel = Math.min(60, vel + Math.hypot(e.clientX - mx, e.clientY - my)); mx = e.clientX; my = e.clientY;
  document.body.style.setProperty("--mx", mx + "px"); document.body.style.setProperty("--my", my + "px");
});
gsap.ticker.add(() => {
  rx += (mx - rx) * .16; ry += (my - ry) * .16; vel *= .92;
  dot.style.transform = `translate(${mx}px,${my}px)`; cursorRing.style.transform = `translate(${rx}px,${ry}px)`;
  let px = mx, py = my;
  T.forEach((t, i) => { t.x += (px - t.x) * .35; t.y += (py - t.y) * .35; px = t.x; py = t.y; t.el.style.transform = `translate(${t.x}px,${t.y}px) scale(${1 - i / 10})`; t.el.style.opacity = (.5 - i * .05) * Math.min(1, vel / 8); });
});
document.addEventListener("pointerover", e => {
  const lb = e.target.closest("[data-cursor]"), hv = e.target.closest("a,button,summary,input,select,textarea,label,.xcard,.card,.exl li,.rrow");
  document.body.classList.toggle("cur-label", !!lb); document.body.classList.toggle("cur-hover", !!hv && !lb);
  if (lb) lbl.textContent = lb.dataset.cursor;
});
addEventListener("pointerdown", e => {
  document.body.classList.add("cur-down");
  const r = document.createElement("div"); r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px"; document.body.appendChild(r);
  gsap.to(r, { scale: 5, opacity: 0, duration: .7, ease: "power2.out", onComplete: () => r.remove() });
});
addEventListener("pointerup", () => document.body.classList.remove("cur-down"));

/* ===================== WEBGL BACKGROUND ===================== */
const renderer = new THREE.WebGLRenderer({ canvas: $("#gl"), alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, .1, 100); cam.position.z = 8;
const group = new THREE.Group(); scene.add(group);
const icoGeo = new THREE.IcosahedronGeometry(2.4, 3);
const ico3 = new THREE.Mesh(icoGeo, new THREE.MeshBasicMaterial({ color: 0x00f0c8, wireframe: true, transparent: true, opacity: .32 }));
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), new THREE.MeshBasicMaterial({ color: 0x7a5cff, wireframe: true, transparent: true, opacity: .55 }));
const ring3 = new THREE.Mesh(new THREE.TorusGeometry(3.4, .01, 8, 160), new THREE.MeshBasicMaterial({ color: 0xff3d81, transparent: true, opacity: .6 })); ring3.rotation.x = 1.2;
group.add(ico3, core, ring3);
const base = icoGeo.attributes.position.array.slice();
const NP = 2200, pp = new Float32Array(NP * 3);
for (let i = 0; i < NP; i++) { const r = 5 + Math.random() * 14, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1); pp.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3); }
const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
const stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x9ffcf0, size: .035, transparent: true, opacity: .8 })); scene.add(stars);
const resizeGL = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
resizeGL(); addEventListener("resize", resizeGL);
let scrollY_ = 0, tmx = 0, tmy = 0; addEventListener("scroll", () => scrollY_ = scrollY);
addEventListener("pointermove", e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; });
const clock = new THREE.Clock();
gsap.ticker.add(() => {
  const t = clock.getElapsedTime(), pos = icoGeo.attributes.position, amp = .05 + vel * .004;
  for (let i = 0; i < pos.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2], k = 1 + Math.sin(x * 1.6 + t * 1.4) * Math.cos(y * 1.6 + t) * amp * 2; pos.setXYZ(i, x * k, y * k, z * k); }
  pos.needsUpdate = true;
  ico3.rotation.y = t * .12 + scrollY_ * .0007; ico3.rotation.x = t * .05 + tmy * .6;
  core.rotation.y = -t * .3; core.rotation.x = t * .2; ring3.rotation.z = t * .25; ring3.rotation.y = tmx;
  stars.rotation.y = t * .015 + scrollY_ * .0002; stars.rotation.x = tmy * .2;
  group.rotation.y += (tmx * .8 - group.rotation.y) * .05; group.rotation.x += (tmy * .5 - group.rotation.x) * .05;
  renderer.render(scene, cam);
});
function moveGL(route) {
  const home = route === "home", mobile = innerWidth < 900, app = route === "erp" || route === "login";
  gsap.to(group.position, { x: home ? 0 : (mobile ? 0 : 4.2), y: home ? (mobile ? 1.5 : 0) : (mobile ? 3 : 0), duration: 1.4, ease: "power3.inOut" });
  const s = home ? 1 : .6; gsap.to(group.scale, { x: s, y: s, z: s, duration: 1.4, ease: "power3.inOut" });
  gsap.to("#gl", { opacity: app ? .3 : 1, duration: 1 });
}

/* ===================== ERP DATA (demo, front-end only) ===================== */
const SUBJECTS = [
  { code: "KCS401", s: "OS", name: "Operating Systems", fac: "Dr. Meera Kapoor", cr: 4, color: "#00f0c8" },
  { code: "KCS402", s: "TAFL", name: "Theory of Automata & Formal Languages", fac: "Prof. Rajesh Mishra", cr: 4, color: "#7a5cff" },
  { code: "KCS403", s: "Python", name: "Python Programming", fac: "Dr. Meera Kapoor", cr: 3, color: "#ff3d81" },
  { code: "KCS404", s: "COA", name: "Computer Organization & Architecture", fac: "Prof. Rajesh Mishra", cr: 4, color: "#ffb020" },
  { code: "KNC405", s: "UHV", name: "Universal Human Values", fac: "Ms. P. Awasthi", cr: 2, color: "#38bdf8" },
];
const sub = c => SUBJECTS.find(s => s.code === c);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIMES = [["09:30", "10:20"], ["10:20", "11:10"], ["11:10", "12:00"], ["12:00", "12:50"], ["13:30", "14:20"], ["14:20", "15:10"]];
const TT = [
  ["KCS401", "KCS403", "KCS402", "KCS404", "KNC405", "LAB"], ["KCS402", "KCS401", "KCS404", "KCS403", "LAB", "LAB"],
  ["KCS404", "KCS402", "KCS401", "KNC405", "KCS403", "KCS401"], ["KCS403", "KCS404", "KCS402", "KCS401", "KCS402", "KNC405"],
  ["KCS401", "KCS404", "KCS403", "KCS402", "KNC405", "KCS403"], ["KCS402", "KCS401", "KCS404", "KCS403", "", ""],
];
const NAMES = ["Aarav Sharma", "Ananya Singh", "Rohan Verma", "Priya Gupta", "Vivek Mishra", "Sneha Yadav", "Kartik Tiwari", "Riya Pandey", "Aditya Srivastava", "Neha Dwivedi", "Harsh Agrawal", "Pooja Chauhan"];
const STUDENTS = NAMES.map((n, i) => ({ role: "student", id: "KIT2026" + pad(i + 1, 3), pass: "student123", name: n, course: "B.Tech CSE", year: "2nd Year", sem: 4, sec: "A", photo: "", email: n.toLowerCase().replace(/ /g, ".") + "@student.kit.example", phone: "98" + (10000000 + hash(n) % 89999999), dob: `200${4 + i % 2}-0${1 + i % 9}-1${i % 9}`, guardian: "Mr. " + n.split(" ")[1], hostel: i % 3 ? "Day scholar" : "Hostel" }));
const CLASSES = [{ id: "c1", code: "KCS401", sec: "CSE-A" }, { id: "c2", code: "KCS403", sec: "CSE-A" }, { id: "c3", code: "KCS403", sec: "CSE-B" }, { id: "c4", code: "KCS402", sec: "CSE-A" }, { id: "c5", code: "KCS404", sec: "CSE-A" }];
const FACS = [
  { role: "faculty", id: "FAC001", pass: "faculty123", name: "Dr. Meera Kapoor", dept: "Computer Science & Engineering", desig: "Associate Professor", q: "Ph.D (CSE), M.Tech", exp: "14 years", email: "meera.kapoor@kit.example", phone: "9876500001", photo: "", classes: ["c1", "c2", "c3"] },
  { role: "faculty", id: "FAC002", pass: "faculty123", name: "Prof. Rajesh Mishra", dept: "Computer Science & Engineering", desig: "Assistant Professor", q: "M.Tech (CSE)", exp: "9 years", email: "rajesh.mishra@kit.example", phone: "9876500002", photo: "", classes: ["c4", "c5"] },
];
const NOTICES = [
  { t: "CyberShristhi'27 volunteer registrations are open", by: "Student Affairs", date: addDays(-1), tag: "EVENT" },
  { t: "Mid-semester examination schedule released", by: "Examination Cell", date: addDays(-2), tag: "EXAM" },
  { t: "Library timing extended till 8 PM during exams", by: "Central Library", date: addDays(-4), tag: "LIBRARY" },
  { t: "Last date for Semester 4 fee payment", by: "Accounts Office", date: addDays(-6), tag: "FEES" },
];
const ASSIGN = [
  { id: 1, code: "KCS401", title: "Process scheduling problem set", due: addDays(3), marks: 15, sub: false },
  { id: 2, code: "KCS403", title: "Python mini-project: expense tracker", due: addDays(6), marks: 15, sub: false },
  { id: 3, code: "KCS402", title: "DFA/NFA conversion worksheet", due: addDays(9), marks: 15, sub: false },
  { id: 4, code: "KCS404", title: "Cache mapping numericals", due: addDays(-3), marks: 15, sub: true },
  { id: 5, code: "KNC405", title: "Reflection essay: Human values", due: addDays(-8), marks: 15, sub: true },
];
const FEES = [
  { id: 1, t: "Tuition Fee — Semester 3", amt: 42500, paid: true, ref: "RCPT-30421" },
  { id: 2, t: "Tuition Fee — Semester 4", amt: 42500, paid: false },
  { id: 3, t: "Examination Fee — Semester 4", amt: 1800, paid: false },
  { id: 4, t: "Hostel Fee — 2026-27", amt: 38000, paid: true, ref: "RCPT-28817" },
];
const BOOKS = [["Operating System Concepts", "Silberschatz, Galvin", -12, 2], ["Introduction to Automata Theory", "Hopcroft, Ullman", -7, 7], ["Python Crash Course", "Eric Matthes", -35, -21]];
const CATALOG = ["Computer Organization — Morris Mano", "Let Us C — Yashavant Kanetkar", "Data Structures — Seymour Lipschutz", "Discrete Mathematics — Kenneth Rosen", "Engineering Mathematics — B.S. Grewal", "Computer Networks — Tanenbaum", "Database System Concepts — Korth", "Digital Logic Design — Morris Mano"];
const ATT_LOG = {}, MARK_STORE = {};

const grade = p => p >= 90 ? "O" : p >= 80 ? "A+" : p >= 70 ? "A" : p >= 60 ? "B+" : p >= 50 ? "B" : "C";
const attOf = u => SUBJECTS.map(s => { const r = rnd(hash(u.id + s.code)), total = 36 + (r() * 10 | 0), att = Math.round(total * (.64 + r() * .32)); return { ...s, total, att, pct: att / total * 100 }; });
const marksOf = u => SUBJECTS.map(s => { const r = rnd(hash(u.id + s.code + "m")), ct1 = Math.round(15 + r() * 14), ct2 = Math.round(15 + r() * 14), as = Math.round(9 + r() * 6), at = Math.round(3 + r() * 2), tot = Math.round((ct1 + ct2) / 2 + as + at); return { ...s, ct1, ct2, as, at, tot, gr: grade(tot * 2) }; });
const sgpaOf = u => { const h = [1, 2, 3].map(i => +(7 + rnd(hash(u.id + "s" + i))() * 2.4).toFixed(2)); return [...h, +(6 + mean(marksOf(u).map(m => m.tot * 2)) / 100 * 4).toFixed(2)]; };

/* ===================== SESSION ===================== */
let session = null;
try { session = JSON.parse(localStorage.getItem("kit_session") || sessionStorage.getItem("kit_session") || "null"); } catch (e) {}
const me = () => session && [...STUDENTS, ...FACS].find(x => x.id === session.id && x.role === session.role);
function saveSession(s, remember) { session = s; try { localStorage.removeItem("kit_session"); sessionStorage.removeItem("kit_session"); if (s) (remember ? localStorage : sessionStorage).setItem("kit_session", JSON.stringify(s)); } catch (e) {} updateAuthUI(); }
function updateAuthUI() { const b = $("#signBtn"), u = me(); b.textContent = u ? "ERP · " + u.name.split(" ").slice(-1)[0].replace(/^Mr\.|^Dr\.|^Ms\./, "") : "Sign in"; b.href = u ? "#/erp" : "#/login"; }

/* ===================== SHARED UI PIECES ===================== */
function ring(pct, size = 120, color = "#00f0c8", label = "", sw = 10, txt) {
  const r = (size - sw) / 2, c = 2 * Math.PI * r, h = size / 2;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/><circle class="rg" cx="${h}" cy="${h}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${c * (1 - clamp(pct, 0, 100) / 100)}" transform="rotate(-90 ${h} ${h})" style="filter:drop-shadow(0 0 6px ${color})"/></svg><div class="rv-t"><b style="font-size:${size > 110 ? 26 : 18}px">${txt ?? Math.round(pct) + "%"}</b><small>${label}</small></div></div>`;
}
function lineChart(vals, labels, w = 520, h = 230) {
  const p = 38, x = i => p + i * (w - 2 * p) / (vals.length - 1), y = v => h - p - (v - 5) / 5 * (h - 2 * p);
  const pts = vals.map((v, i) => [x(i), y(v)]), d = pts.map((q, i) => (i ? "L" : "M") + q[0] + " " + q[1]).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart lines"><defs><linearGradient id="ga2" x1="0" x2="1"><stop offset="0" stop-color="#00f0c8"/><stop offset="1" stop-color="#7a5cff"/></linearGradient><linearGradient id="ga3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00f0c8" stop-opacity=".3"/><stop offset="1" stop-color="#00f0c8" stop-opacity="0"/></linearGradient></defs>
  ${[5, 6, 7, 8, 9, 10].map(v => `<line x1="${p}" x2="${w - p}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.07)"/><text x="8" y="${y(v) + 4}">${v}</text>`).join("")}
  <path d="${d} L${pts[pts.length - 1][0]} ${h - p} L${pts[0][0]} ${h - p}Z" fill="url(#ga3)"/>
  <path class="draw" d="${d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
  ${pts.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#04060a" stroke="#00f0c8" stroke-width="2"/><text x="${q[0]}" y="${q[1] - 12}" text-anchor="middle" style="fill:#eaf4f7">${vals[i]}</text><text x="${q[0]}" y="${h - 12}" text-anchor="middle">${labels[i]}</text>`).join("")}</svg>`;
}
const phead = (t, s, right = "") => `<div class="e-ph er"><div><h2>${t}</h2><p>${s}</p></div>${right}</div>`;
const stat = (l, v, s, ic, c) => `<div class="e-stat er" style="--c:${c}"><div class="si">${ico(ic, 22)}</div><div><small>${l}</small><b>${v}</b><span>${s}</span></div></div>`;
const bd = (t, k = "ok") => `<span class="bd ${k}">${t}</span>`;
const daysLeft = d => Math.ceil((new Date(d) - new Date()) / 864e5);

function heat(u, ov) {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), off = (new Date(y, m, 1).getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate(), r = rnd(hash(u.id + m));
  let h = [...DAYS, "Sun"].map(d => `<b>${d}</b>`).join("");
  for (let i = 0; i < off; i++) h += '<span class="d e"></span>';
  for (let d = 1; d <= dim; d++) { const dt = new Date(y, m, d), wd = (dt.getDay() + 6) % 7; const c = wd === 6 ? "h" : dt > now ? "f" : r() < ov / 100 ? "p" : "a"; h += `<span class="d ${c}">${d}</span>`; }
  return `<div class="hm">${h}</div><div class="legend"><span><i style="background:var(--a)"></i>Present</span><span><i style="background:var(--c)"></i>Absent</span><span><i style="background:rgba(255,255,255,.2)"></i>Holiday</span></div>`;
}
function ttTable(filter = () => true) {
  const now = new Date(), di = (now.getDay() + 6) % 7, mins = now.getHours() * 60 + now.getMinutes();
  let h = '<div class="tbl"><table class="tt"><thead><tr><th>Day</th>' + TIMES.map(t => `<th>${t[0]}<br><small>${t[1]}</small></th>`).join("") + "</tr></thead><tbody>";
  DAYS.forEach((d, i) => {
    h += `<tr class="${i === di ? "today" : ""}"><th>${d}</th>`;
    TT[i].forEach((c, j) => {
      const code = c === "LAB" ? "KCS403" : c, s = sub(code), [a, b] = TIMES[j].map(x => +x.slice(0, 2) * 60 + +x.slice(3)), isNow = i === di && mins >= a && mins < b;
      h += !c || !filter(code) ? '<td class="free">—</td>' : `<td class="${isNow ? "now" : ""}" style="--c:${s.color}"><b>${c === "LAB" ? "Python Lab" : s.s}</b><small>${s.fac}</small></td>`;
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}

/* ===================== FROM THE DESK (Director / HOD) ===================== */
const deskCard = p => `<article class="desk-card"><div class="portrait">${av(p.name, p.photo, "xl", p.ini)}<span class="ptag">${p.role.toUpperCase()}</span></div>
  <div class="desk-txt"><p class="eyebrow">From the desk of</p><h3>${p.name}</h3><small>${p.role} · ${p.dept}</small><div class="qmark">“</div>${p.msg.map(m => `<p>${m}</p>`).join("")}
  <div class="sig">${p.name}<span>${p.q || p.dept}</span></div>${p.email ? `<a class="link" href="mailto:${p.email}">${p.email}</a>` : ""}${p.sample ? '<span class="sample">DRAFT TEXT — REPLACE WITH OFFICIAL MESSAGE</span>' : ""}</div></article>`;
const deskHTML = () => `<div class="desk rv" id="desk"><div class="desk-tabs">${DESK.map((p, i) => `<button class="${i ? "" : "on"}" data-i="${i}" data-cursor="">${p.short}</button>`).join("")}</div><div id="deskBody">${deskCard(DESK[0])}</div></div>`;
function bindDesk() {
  $$("#desk .desk-tabs button").forEach(b => b.onclick = () => {
    $$("#desk .desk-tabs button").forEach(x => x.classList.toggle("on", x === b));
    gsap.to("#deskBody", { opacity: 0, y: 16, duration: .2, onComplete: () => { $("#deskBody").innerHTML = deskCard(DESK[+b.dataset.i]); gsap.to("#deskBody", { opacity: 1, y: 0, duration: .45 }); } });
  });
}

/* ===================== PUBLIC VIEWS ===================== */
const split = t => t.split(" ").map(w => `<span class="w"><span>${w}</span></span>`).join(" ");
const head = (eb, t, l = "") => `<div class="page-head"><p class="eyebrow">${eb}</p><h2 class="big split">${split(t)}</h2>${l ? `<p class="lead rv">${l}</p>` : ""}</div>`;
const mq = items => `<div class="mq"><div class="tr">${[...items, ...items, ...items, ...items].map(i => `<span>${i}</span>`).join("")}</div></div>`;

const views = {
  home: () => `
  <section class="hero">
    <div class="meta"><span><b>●</b> KANPUR INSTITUTE OF TECHNOLOGY</span><span>ANNUAL TECH FEST</span><span>EDITION <b>'27</b></span></div>
    <h1 id="hero-title">${"CYBER".split("").map(c => `<span class="l">${c}</span>`).join("")}<br/>${"SHRISTHI".split("").map(c => `<span class="l o">${c}</span>`).join("")}<span class="l">'27</span></h1>
    <p class="tag">Everything begins with a single event. From a single spark, an infinite future.</p>
    <div class="cta"><a href="#/contact" class="btn" data-magnetic data-cursor="GO">REGISTER NOW</a><a href="#/events" class="btn ghost" data-magnetic>EXPLORE EXHIBITS</a></div>
    <div class="counter"><div><b id="d">000</b><small>DAYS</small></div><div><b id="h">00</b><small>HRS</small></div><div><b id="m">00</b><small>MIN</small></div><div><b id="s">00</b><small>SEC</small></div></div>
    <div class="scrollhint">SCROLL</div>
  </section>
  ${mq(["CYBERSHRISTHI'27", "✦", "HACK", "✦", "BUILD", "✦", "COMPETE", "✦", "INNOVATE", "✦"])}
  <section class="stats"><div><b data-count="51" data-suffix=" LPA">0</b><span>Highest Package</span></div><div><b data-count="2234" data-suffix="+">0</b><span>Students Placed</span></div><div><b data-count="22" data-suffix="+">0</b><span>Years of Excellence</span></div><div><b data-count="200" data-suffix="+">0</b><span>Recruiting Companies</span></div></section>
  <section id="hs"><div class="hs-title"><p class="eyebrow">The first exhibit</p><h2 class="big" style="margin:0">The <em>Origin</em></h2></div>
    <div id="hs-track">${exhibits.map(([t, d, g], i) => `<a href="#/events" class="xcard" style="--g:${g}" data-cursor="OPEN"><div><span class="n">${pad(i + 1)} / ${pad(exhibits.length)}</span></div><div><h3>${t}</h3><p>${d}</p></div><span class="arrow">↗</span></a>`).join("")}<a href="#/events" class="xcard end" data-cursor="ALL"><h3>View all events</h3><span class="arrow" style="color:#001a15;font-size:60px">→</span></a></div></section>
  <section class="sec"><p class="eyebrow">Host Institute</p><h2 class="big split">Kanpur Institute of <em>Technology</em></h2>
    <p class="lead rv">Building excellence since 2004. KIT is an Autonomous Institute (conferred by UGC &amp; AKTU), NAAC 'A' Grade, approved by AICTE, New Delhi, and affiliated to AKTU, Lucknow. A 25-acre lush green campus with 25,000+ alumni and a 90%+ placement record.</p>
    <div class="two"><article class="card tilt rv"><h3>Kanpur Institute of Technology</h3><p>AKTU Code: 165 · BTE Code: 3394<br/>Approved by AICTE, New Delhi<br/>Affiliated to AKTU, Lucknow &amp; BTE, Lucknow</p><div class="chips"><span>B.Tech</span><span>BBA</span><span>BCA</span><span>MBA</span><span>MCA</span><span>Polytechnic</span></div><a class="link" href="https://kit.ac.in/kit" target="_blank" rel="noopener">Visit Website →</a></article>
    <article class="card tilt rv"><h3>Kanpur Institute of Tech &amp; Pharmacy</h3><p>AKTU Code: 550 · BTE Code: 3380<br/>Approved by PCI, New Delhi<br/>Affiliated to AKTU &amp; BTE, Lucknow</p><div class="chips"><span>B.Pharm</span><span>D.Pharm</span></div><a class="link" href="https://www.kit.ac.in/kitp/" target="_blank" rel="noopener">Visit Website →</a></article></div></section>
  <section class="sec"><p class="eyebrow">Leadership</p><h2 class="big split">From the <em>Desk</em></h2>${deskHTML()}</section>
  <section class="sec"><p class="eyebrow">Why KIT</p><div class="grid four"><article class="card tilt rv"><h4>Up to 100% Scholarship</h4><p>Merit-based scholarships for deserving students across all programmes.</p></article><article class="card tilt rv"><h4>25 Acre Campus</h4><p>Modern campus with state-of-the-art labs, libraries and sports facilities.</p></article><article class="card tilt rv"><h4>25,000+ Alumni</h4><p>A thriving alumni community across top companies and startups.</p></article><article class="card tilt rv"><h4>90%+ Placements</h4><p>148+ recruiting companies visit the campus annually.</p></article></div></section>
  <section class="sec"><p class="eyebrow">Programmes</p><h2 class="big split">30+ <em>Programmes</em></h2><div class="grid three">${programmes.map(([n, l]) => `<article class="card tilt prog rv"><h4>${n}</h4><ul>${l.map(([x, y, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${x}</a><span>${y}</span></li>`).join("")}</ul></article>`).join("")}</div></section>
  <section class="sec"><p class="eyebrow">Infrastructure</p><h2 class="big split">World-class <em>Campus</em></h2><div class="gallery"><figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/digital-classroom.png" alt=""/><figcaption>Smart Classrooms</figcaption></figure><figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/computer-lab.jpg" alt=""/><figcaption>Advanced Laboratories</figcaption></figure><figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/library.png" alt=""/><figcaption>Digital Library &amp; Zones</figcaption></figure><figure class="rv" data-cursor="VIEW"><img loading="lazy" src="https://kit.ac.in/web-assets/img/home/world-class/sports.png" alt=""/><figcaption>Sports &amp; Recreation</figcaption></figure></div></section>
  <section class="sec" style="padding-inline:0"><p class="eyebrow" style="margin-left:4vw">Top Recruiters · 148+ companies</p>${mq(recruiters)}</section>
  <section class="sec"><p class="eyebrow">FAQ</p><h2 class="big split">Questions</h2><div class="faq">${faqs.map(([q, a], i) => `<details class="rv"><summary><span><i>${pad(i + 1)}</i>${q}</span></summary><p>${a}</p></details>`).join("")}</div></section>`,

  events: () => head("The first exhibit", "The Origin", "Every revolution has an origin. Ten exhibits. One festival.") + `<section class="sec" style="padding-top:40px"><ul class="exl">${exhibits.map(([t, d], i) => `<li class="rv" data-cursor="OPEN"><span class="n">${pad(i + 1)}</span><div><h3>${t}</h3><p>${d}</p></div><span class="go">↗</span></li>`).join("")}</ul></section>`,
  competitions: () => head("Compete", "Competitions", "Prove your skills, win glory and prizes.") + `<section class="sec" style="padding-top:40px"><div class="grid">${competitions.map(([tg, t, d, p]) => `<article class="card tilt rv"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><div class="pz">${p}</div><a class="link" href="#/contact">Register →</a></article>`).join("")}</div></section>`,
  workshops: () => head("Learn", "Workshops", "Hands-on sessions led by industry experts and faculty.") + `<section class="sec" style="padding-top:40px"><div class="grid">${workshops.map(([tg, t, d]) => `<article class="card tilt rv"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><a class="link" href="#/contact">Enrol →</a></article>`).join("")}</div></section>`,
  hackathons: () => head("Build", "Hackathons", "Sleepless nights. Big ideas. Working prototypes.") + `<section class="sec" style="padding-top:40px"><div class="grid three">${hacks.map(([tg, t, d]) => `<article class="card tilt rv"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><a class="link" href="#/contact">Apply →</a></article>`).join("")}</div></section>`,

  faculty: () => head("Our mentors", "Faculty", "The people who shape KIT — messages from the Director and Heads of Department, followed by our faculty.") +
    `<section class="sec" style="padding-top:30px">${deskHTML()}
    <div class="filters rv" id="filters">${["All", "CSE / IT", "Electrical", "Mechanical"].map((f, i) => `<button class="${i ? "" : "on"}" data-f="${f}">${f}</button>`).join("")}</div>
    <div class="grid three">${faculty.map(f => `<article class="card tilt fac-card rv" data-d="${f.dept}">${f.hod ? '<span class="hodtag">HOD</span>' : ""}<div class="fac">${av(f.name, "assets/faculty/" + slug(f.name) + ".jpg", "lg")}<div><h4>${f.name}</h4><small>${f.role.toUpperCase()}</small><span>Dept. of ${f.dept}</span>${f.q ? `<span>${f.q}</span>` : ""}${f.email ? `<a href="mailto:${f.email}">${f.email}</a>` : ""}</div></div></article>`).join("")}</div></section>`,

  sponsors: () => head("Partners", "Sponsors", "Join the companies that trust KIT graduates.") + `<section class="sec" style="padding-top:40px">${[["TITLE SPONSOR", 1], ["ASSOCIATE SPONSORS", 3], ["POWERED BY / PARTNERS", 4]].map(([t, n]) => `<div class="tier"><h4>${t}</h4><div class="grid ${n > 1 ? "four" : ""}" style="${n === 1 ? "grid-template-columns:1fr" : ""}">${Array.from({ length: n }, () => `<div class="slot rv" data-cursor="YOU?">YOUR LOGO HERE</div>`).join("")}</div></div>`).join("")}<p class="eyebrow">Recruiters from KIT</p></section>${mq(recruiters)}<section class="sec"><a class="btn" href="mailto:cybershristhi@kit.ac.in?subject=Sponsorship%20Enquiry" data-magnetic data-cursor="MAIL">BECOME A SPONSOR</a></section>`,

  contact: () => head("Join the spark", "Register & Contact", "Send us your details and we'll reach out on WhatsApp.") +
    `<section class="sec" style="padding-top:40px"><form class="form rv" id="form"><input name="name" placeholder="Full Name *" required /><input name="phone" type="tel" placeholder="Phone *" required /><input name="email" type="email" placeholder="Email Id *" required />
    <select name="interest" required><option value="">Interested in *</option><option>Competitions</option><option>Workshops</option><option>Hackathons</option><option>Talks &amp; Summits</option><option>Sponsorship</option><option>Admissions at KIT</option></select>
    <textarea name="message" rows="4" placeholder="Your Message *" required></textarea><button class="btn" type="submit" data-magnetic data-cursor="SEND">SUBMIT VIA WHATSAPP</button><p class="note" id="note"></p></form>
    <div class="two" style="margin-top:50px"><article class="card tilt rv"><h4>Helpline</h4><p><a class="link" href="tel:8262905906">8262-905-906</a><br/><a class="link" href="https://wa.me/917275112007?text=Hi" target="_blank" rel="noopener">WhatsApp 72751 12007</a></p></article><article class="card tilt rv"><h4>Venue</h4><p>Kanpur Institute of Technology<br/>Kanpur, Uttar Pradesh, India</p><a class="link" href="https://kit.ac.in/" target="_blank" rel="noopener">kit.ac.in →</a></article></div></section>`,

  /* ---------- SIGN-IN (student / faculty) ---------- */
  login: () => `<section class="auth">
    <div class="auth-l"><p class="eyebrow">KIT ERP</p>
      <h1 class="auth-h">One portal.<br/><em>Every campus task.</em></h1>
      <p class="lead">Students track attendance, marks, timetable, fees and assignments. Faculty mark attendance, enter marks, set assignments and post notices.</p>
      <ul class="auth-feat">${[["check", "Live attendance"], ["award", "Marks & results"], ["clock", "Smart timetable"], ["card", "Fees & receipts"], ["clipboard", "Assignments"], ["bell", "Instant notices"]].map(([i, t]) => `<li>${ico(i)}${t}</li>`).join("")}</ul></div>
    <div class="auth-card" id="authCard">
      <div class="role" id="role" data-role="student"><i></i><button type="button" data-r="student" data-cursor="">Student</button><button type="button" data-r="faculty" data-cursor="">Faculty</button></div>
      <h3 id="authTitle">Student sign in</h3><p class="muted" style="margin-bottom:22px">Welcome back — please enter your credentials.</p>
      <form id="authForm" class="e-form" autocomplete="off">
        <label class="fl"><input id="aid" required placeholder=" " /><span id="aidL">Student ID</span></label>
        <label class="fl"><input id="apw" type="password" required placeholder=" " /><span>Password</span><button type="button" class="eye" id="eye">SHOW</button></label>
        <div class="row"><label class="chk"><input type="checkbox" id="rem" /> Remember me</label><a href="#" id="forgot">Forgot password?</a></div>
        <p class="err" id="aerr"></p>
        <button class="btn" type="submit" id="abtn"><span>Sign in</span></button>
      </form>
      <div class="demo-box"><div><small>DEMO ACCOUNT</small><span id="demoTxt"></span></div><button type="button" id="autofill">Autofill</button></div>
    </div></section>`,

  /* ---------- ERP shell ---------- */
  erp: () => ERP.shell(),
};

/* ===================== ERP ===================== */
const ERP = {
  menu: {
    student: [["dashboard", "Dashboard", "grid"], ["attendance", "Attendance", "check"], ["timetable", "Timetable", "clock"], ["marks", "Marks & Results", "award"], ["assignments", "Assignments", "clipboard"], ["fees", "Fees", "card"], ["library", "Library", "book"], ["notices", "Notices", "bell"], ["profile", "My Profile", "user"]],
    faculty: [["dashboard", "Dashboard", "grid"], ["mark", "Mark Attendance", "check"], ["marksEntry", "Enter Marks", "edit"], ["assignments", "Assignments", "clipboard"], ["students", "Students", "users"], ["timetable", "My Timetable", "clock"], ["notices", "Notices", "bell"], ["profile", "My Profile", "user"]],
  },
  shell() {
    const u = me(), m = this.menu[u.role];
    return `<section class="erp"><aside class="e-side">
      <div class="e-brand"><span class="dotg"></span><b>KIT ERP</b><small>${u.role === "student" ? "STUDENT" : "FACULTY"}</small></div>
      <div class="e-me">${av(u.name, u.photo, "md")}<div><b>${u.name}</b><small>${u.id}</small></div></div>
      <nav class="e-menu">${m.map(([k, l, ic]) => `<a href="#/erp/${k}" data-k="${k}">${ico(ic)}<span>${l}</span></a>`).join("")}</nav>
      <button class="e-out" id="logout">${ico("out")}<span>Sign out</span></button><p class="e-demo">Demo build · sample data</p></aside>
      <div class="e-main"><header class="e-top"><div class="e-search">${ico("search", 16)}<input id="eq" placeholder="Jump to… (e.g. fees, marks)" /></div><button class="e-bell" id="ebell" aria-label="Notices">${ico("bell")}<i></i></button></header><div id="erpMain"></div></div></section>`;
  },
  go(sub) {
    const u = me(), m = this.menu[u.role], k = m.find(x => x[0] === sub) ? sub : "dashboard";
    $$(".e-menu a").forEach(a => a.classList.toggle("on", a.dataset.k === k));
    $("#erpMain").innerHTML = this.pages[u.role][k]();
    this.binds[u.role][k]?.(); this.anim();
    if (location.hash !== "#/erp/" + k) history.replaceState(null, "", "#/erp/" + k);
    $$(".e-side .e-menu a")?.length && scrollTo({ top: 0, behavior: "smooth" });
  },
  anim() {
    gsap.from("#erpMain .er", { y: 30, opacity: 0, duration: .7, stagger: .06, ease: "power3.out", clearProps: "all" });
    $$("#erpMain .rg").forEach(c => gsap.to(c, { attr: { "stroke-dashoffset": c.dataset.off }, duration: 1.4, ease: "power3.out" }));
    $$("#erpMain [data-w]").forEach(b => gsap.to(b, { width: b.dataset.w + "%", duration: 1.2, ease: "power3.out" }));
    $$("#erpMain [data-h]").forEach(b => gsap.to(b, { height: b.dataset.h + "%", duration: 1.1, ease: "power3.out" }));
    $$("#erpMain .draw").forEach(p => gsap.to(p, { attr: { "stroke-dashoffset": 0 }, duration: 1.6, ease: "power2.out" }));
    $$("#erpMain [data-num]").forEach(n => { const o = { v: 0 }, d = +(n.dataset.dec || 0); gsap.to(o, { v: +n.dataset.num, duration: 1.4, ease: "power3.out", onUpdate: () => n.textContent = o.v.toFixed(d) }); });
  },
  pages: { student: {}, faculty: {} }, binds: { student: {}, faculty: {} },
};
const SP = ERP.pages.student, SB = ERP.binds.student, FP = ERP.pages.faculty, FB = ERP.binds.faculty;
const todayList = () => {
  const now = new Date(), di = (now.getDay() + 6) % 7, mins = now.getHours() * 60 + now.getMinutes();
  if (di > 5) return '<p class="muted">Sunday — no classes today.</p>';
  return '<ul class="tl">' + TT[di].map((c, j) => { if (!c) return ""; const s = sub(c === "LAB" ? "KCS403" : c), [a, b] = TIMES[j].map(x => +x.slice(0, 2) * 60 + +x.slice(3)); return `<li class="${mins >= a && mins < b ? "now" : ""}" style="--c:${s.color}"><span class="t">${TIMES[j][0]} – ${TIMES[j][1]}</span><i class="dotc"></i><div><b>${c === "LAB" ? "Python Lab" : s.name}</b><small>${s.fac}</small></div>${mins >= a && mins < b ? bd("NOW", "ok") : ""}</li>`; }).join("") + "</ul>";
};
const noticeList = (n = 99) => `<ul class="nl">${NOTICES.slice(0, n).map(x => `<li><div><b>${x.t}</b><small>${x.by} · ${fmt(x.date)}</small></div>${bd(x.tag, x.tag === "EXAM" ? "bad" : x.tag === "FEES" ? "warn" : "info")}</li>`).join("")}</ul>`;

/* ---------- STUDENT PAGES ---------- */
SP.dashboard = () => {
  const u = me(), att = attOf(u), ov = mean(att.map(a => a.pct)), sg = sgpaOf(u), cg = mean(sg.slice(0, 3)), pend = ASSIGN.filter(a => !a.sub).length, due = FEES.filter(f => !f.paid).reduce((s, f) => s + f.amt, 0);
  const hr = new Date().getHours(), greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening", next = ASSIGN.filter(a => !a.sub).sort((a, b) => a.due.localeCompare(b.due));
  return `<div class="e-hero er"><div><small>${greet}</small><h1>${u.name.split(" ")[0]}</h1><p>${u.course} · ${u.year} · Section ${u.sec}</p><div class="chips"><span>${u.id}</span><span>Semester ${u.sem}</span><span>${u.hostel}</span></div></div>${ring(ov, 130, "#00f0c8", "Attendance", 12)}</div>
  <div class="e-stats">${stat("CGPA", `<span data-num="${cg}" data-dec="2" style="font-size:inherit;color:inherit">0</span>`, "Semesters 1–3", "award", "#7a5cff")}${stat("Attendance", Math.round(ov) + "%", ov >= 75 ? "Eligible for exams" : "Shortage", "check", "#00f0c8")}${stat("Pending work", pend, "assignments due", "clipboard", "#ffb020")}${stat("Fees due", due ? inr(due) : "Nil", due ? "pay before deadline" : "all cleared", "card", "#ff3d81")}</div>
  <div class="e-grid2"><div class="e-card er"><h4>Today's classes</h4>${todayList()}</div>
  <div class="e-card er"><h4>Attendance by subject</h4>${att.map(a => `<div style="display:flex;justify-content:space-between;font-size:13px"><span>${a.s}</span><span>${a.pct.toFixed(0)}%</span></div><div class="e-bar" style="--c1:${a.color};--c2:${a.color}"><b data-w="${a.pct.toFixed(0)}"></b></div>`).join("")}</div></div>
  <div class="e-grid3"><div class="e-card er"><h4>Latest notices</h4>${noticeList(3)}</div>
  <div class="e-card er"><h4>Upcoming deadlines</h4><ul class="nl">${next.slice(0, 3).map(a => `<li><div><b>${a.title}</b><small>${sub(a.code).s} · due ${fmt(a.due)}</small></div>${bd(daysLeft(a.due) + "d", daysLeft(a.due) < 4 ? "bad" : "warn")}</li>`).join("") || '<li class="muted">All caught up</li>'}</ul></div>
  <div class="e-card er" style="background:linear-gradient(140deg,rgba(0,240,200,.16),rgba(122,92,255,.2))"><h4>CyberShristhi'27</h4><p class="muted" style="margin-bottom:14px">Register for competitions, workshops and hackathons at KIT's annual tech fest.</p><a class="btn sm" href="#/competitions">Explore events</a></div></div>`;
};
SP.attendance = () => {
  const u = me(), att = attOf(u), ov = mean(att.map(a => a.pct));
  return phead("Attendance", "Minimum 75% attendance is required in every subject") +
    `<div class="e-grid2 wide"><div class="e-card er center"><h4>Overall</h4>${ring(ov, 170, "#00f0c8", "Overall", 14)}<p class="muted">${ov >= 75 ? "You are eligible for the semester exams." : "Below 75% — attendance shortage."}</p></div>
    <div class="e-card er"><h4>This month</h4>${heat(u, ov)}</div></div>
    <div class="e-subs">${att.map(a => `<div class="e-card er sub-c">${ring(a.pct, 92, a.color, "", 9)}<div><b>${a.name}</b><small class="muted" style="display:block">${a.fac}</small><small class="muted">${a.att}/${a.total} classes</small><div style="margin-top:8px">${a.pct >= 85 ? bd("Safe") : a.pct >= 75 ? bd("OK", "warn") : bd("Low", "bad")}</div><small class="muted" style="display:block;margin-top:6px">${a.pct >= 75 ? `Can miss ${Math.max(0, Math.floor(a.att / .75 - a.total))} more class(es)` : `Attend next ${Math.ceil((.75 * a.total - a.att) / .25)} classes to reach 75%`}</small></div></div>`).join("")}</div>`;
};
SP.timetable = () => phead("Timetable", "Weekly schedule — today's column and current class are highlighted") + `<div class="e-card er">${ttTable()}</div><div class="e-card er" style="margin-top:18px"><h4>Subjects &amp; faculty</h4><div class="chips">${SUBJECTS.map(s => `<span style="border-color:${s.color};color:${s.color}">${s.code} · ${s.name} — ${s.fac}</span>`).join("")}</div></div>`;
SP.marks = () => {
  const u = me(), mk = marksOf(u), sg = sgpaOf(u), cg = mean(sg.slice(0, 3));
  return phead("Marks & Results", "Internal assessment — Semester 4", `<button class="btn sm ghost" data-toast="Marksheet download is a demo action">Download marksheet</button>`) +
    `<div class="e-grid2 wide"><div class="e-card er"><h4>SGPA trend</h4>${lineChart(sg, ["Sem 1", "Sem 2", "Sem 3", "Sem 4*"])}<p class="muted">*Projected from current internal marks</p></div>
    <div class="e-card er center"><h4>CGPA</h4>${ring(cg * 10, 160, "#7a5cff", "out of 10", 13, cg.toFixed(2))}<p class="muted">Semesters 1–3</p></div></div>
    <div class="e-card er tbl"><table class="e-table"><thead><tr><th>Subject</th><th>CT-1 /30</th><th>CT-2 /30</th><th>Assign /15</th><th>Att /5</th><th>Internal /50</th><th>Grade</th></tr></thead><tbody>${mk.map(m => `<tr><td><b>${m.name}</b><br><small class="muted">${m.code}</small></td><td>${m.ct1}</td><td>${m.ct2}</td><td>${m.as}</td><td>${m.at}</td><td><b>${m.tot}</b></td><td>${bd(m.gr, m.tot >= 35 ? "ok" : "warn")}</td></tr>`).join("")}</tbody></table></div>`;
};
SP.assignments = () => phead("Assignments", "Submit before the deadline", `<div class="tabs" id="asTabs"><button class="on" data-f="all">All</button><button data-f="pending">Pending</button><button data-f="done">Submitted</button></div>`) +
  `<div id="asList">${ASSIGN.map(a => { const s = sub(a.code), dl = daysLeft(a.due); return `<div class="as er" data-s="${a.sub ? "done" : "pending"}" style="--c:${s.color}"><div class="grow"><b>${a.title}</b><small>${s.name} · ${a.marks} marks · due ${fmt(a.due)}</small></div>${a.sub ? bd("Submitted") : bd(dl < 0 ? "Overdue" : dl + " days left", dl < 4 ? "bad" : "warn")}${a.sub ? "" : `<button class="btn sm" data-sub="${a.id}">Submit</button>`}</div>`; }).join("")}</div>`;
SB.assignments = () => {
  $$("#asTabs button").forEach(b => b.onclick = () => { $$("#asTabs button").forEach(x => x.classList.toggle("on", x === b)); $$("#asList .as").forEach(r => r.style.display = b.dataset.f === "all" || r.dataset.s === b.dataset.f ? "" : "none"); });
  $$("[data-sub]").forEach(b => b.onclick = () => {
    const a = ASSIGN.find(x => x.id === +b.dataset.sub);
    openModal(`<h3>Submit assignment</h3><p class="muted">${a.title} · ${sub(a.code).name}</p><label class="dz" style="margin-top:16px;display:grid"><input type="file" id="fl" hidden/><span id="fln">Click to choose a file (PDF / DOC / ZIP)</span></label><div class="e-form" style="margin-top:12px"><textarea placeholder="Note to faculty (optional)"></textarea></div><div class="m-actions"><button class="btn sm ghost" data-close>Cancel</button><button class="btn sm" id="subGo">Submit</button></div>`);
    $("#fl").onchange = e => $("#fln").textContent = e.target.files[0]?.name || "Click to choose a file";
    $("#subGo").onclick = () => { a.sub = true; closeModal(); toast("Assignment submitted ✓"); ERP.go("assignments"); };
  });
};
SP.fees = () => {
  const paid = FEES.filter(f => f.paid).reduce((s, f) => s + f.amt, 0), due = FEES.filter(f => !f.paid).reduce((s, f) => s + f.amt, 0);
  return phead("Fees", "Payments and receipts (demo — no real payment is processed)", due ? `<button class="btn" id="payAll">Pay all dues · ${inr(due)}</button>` : "") +
    `<div class="e-stats">${stat("Paid", inr(paid), "this academic year", "check", "#00f0c8")}${stat("Due", due ? inr(due) : "Nil", due ? "payable now" : "cleared", "card", "#ff3d81")}${stat("Total", inr(paid + due), "2026-27", "shield", "#7a5cff")}</div>
    <div class="e-card er tbl"><table class="e-table"><thead><tr><th>Description</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>${FEES.map(f => `<tr><td><b>${f.t}</b></td><td>${inr(f.amt)}</td><td>${f.paid ? bd("Paid") : bd("Due", "bad")}</td><td>${f.paid ? `<button class="btn sm ghost" data-toast="Receipt ${f.ref} downloaded (demo)">Receipt</button>` : `<button class="btn sm" data-pay="${f.id}">Pay now</button>`}</td></tr>`).join("")}</tbody></table></div>`;
};
SB.fees = () => {
  const pay = ids => {
    const items = FEES.filter(f => ids.includes(f.id)), tot = items.reduce((s, f) => s + f.amt, 0);
    openModal(`<h3>Pay ${inr(tot)}</h3><p class="muted">${items.map(i => i.t).join(" · ")}</p><div class="pay-opt"><label><input type="radio" name="pm" checked/><span>UPI</span></label><label><input type="radio" name="pm"/><span>Card</span></label><label><input type="radio" name="pm"/><span>Net banking</span></label></div><p class="muted">Demo checkout — no real payment.</p><div class="m-actions"><button class="btn sm ghost" data-close>Cancel</button><button class="btn sm" id="payGo">Pay ${inr(tot)}</button></div>`);
    $("#payGo").onclick = () => {
      $("#payGo").innerHTML = '<span class="spin"></span>';
      setTimeout(() => { items.forEach(f => { f.paid = true; f.ref = "RCPT-" + (30000 + Math.random() * 9999 | 0); }); $("#mBox").innerHTML = `<div class="ok-ring">${ico("check", 36)}</div><h3 style="text-align:center">Payment successful</h3><p class="muted" style="text-align:center">${inr(tot)} received · receipt ${items[0].ref}</p><div class="m-actions"><button class="btn sm" data-close>Done</button></div>`; ERP.go("fees"); }, 1200);
    };
  };
  $$("[data-pay]").forEach(b => b.onclick = () => pay([+b.dataset.pay])); $("#payAll") && ($("#payAll").onclick = () => pay(FEES.filter(f => !f.paid).map(f => f.id)));
};
SP.library = () => phead("Library", "Issued books and catalogue search") +
  `<div class="e-grid2 wide"><div class="e-card er tbl"><h4>Issued books</h4><table class="e-table"><thead><tr><th>Title</th><th>Issued</th><th>Due</th><th>Status</th></tr></thead><tbody>${BOOKS.map(b => { const dl = daysLeft(addDays(b[3])); return `<tr><td><b>${b[0]}</b><br><small class="muted">${b[1]}</small></td><td>${fmt(addDays(b[2]))}</td><td>${fmt(addDays(b[3]))}</td><td>${dl < 0 ? bd("Overdue · ₹" + (-dl * 2) + " fine", "bad") : bd(dl + " days left", dl < 4 ? "warn" : "ok")}</td></tr>`; }).join("")}</tbody></table></div>
  <div class="e-card er"><h4>Search catalogue</h4><div class="e-form"><input id="bk" placeholder="Search books…" /></div><ul class="nl" id="bkList">${CATALOG.map(c => `<li><b>${c}</b>${bd("Available")}</li>`).join("")}</ul></div></div>`;
SB.library = () => { $("#bk").oninput = e => { const q = e.target.value.toLowerCase(); $$("#bkList li").forEach(li => li.style.display = li.textContent.toLowerCase().includes(q) ? "" : "none"); }; };
SP.notices = () => phead("Notices", "Announcements from departments and the institute") + `<div class="e-card er">${noticeList()}</div>`;
SP.profile = () => {
  const u = me();
  return phead("My Profile", "Personal and academic details") +
    `<div class="e-card er pf"><div><div id="pfPhoto">${av(u.name, u.photo, "xl")}</div><label class="btn sm ghost" style="margin-top:14px;width:100%">Change photo<input type="file" id="pfFile" accept="image/*" hidden/></label></div>
    <div><h2 style="font-size:34px;margin-bottom:4px">${u.name}</h2><p class="muted" style="margin-bottom:22px">${u.course} · ${u.year}</p><div class="pf-grid">${[["Student ID", u.id], ["Semester", u.sem], ["Section", u.sec], ["Date of birth", u.dob], ["Email", u.email], ["Phone", u.phone], ["Guardian", u.guardian], ["Residence", u.hostel]].map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join("")}</div></div></div>`;
};
SB.profile = () => { $("#pfFile").onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { me().photo = r.result; $("#pfPhoto").innerHTML = av(me().name, r.result, "xl"); toast("Profile photo updated"); }; r.readAsDataURL(f); }; };

/* ---------- FACULTY PAGES ---------- */
const myClasses = () => CLASSES.filter(c => me().classes.includes(c.id));
const cName = c => `${sub(c.code).name} · ${c.sec}`;
FP.dashboard = () => {
  const u = me(), cl = myClasses(), di = (new Date().getDay() + 6) % 7, today = di > 5 ? 0 : TT[di].filter(c => c && sub(c === "LAB" ? "KCS403" : c).fac === u.name).length;
  const hr = new Date().getHours(), greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening", labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], r = rnd(hash(u.id));
  return `<div class="e-hero er"><div><small>${greet}</small><h1>${u.name}</h1><p>${u.desig} · ${u.dept}</p><div class="chips"><span>${u.id}</span><span>${u.exp} experience</span></div></div><div class="e-form" style="min-width:210px"><a class="btn sm" href="#/erp/mark">${ico("check", 16)} Mark attendance</a><a class="btn sm ghost" href="#/erp/notices">${ico("plus", 16)} Post notice</a></div></div>
  <div class="e-stats">${stat("Classes today", today, "scheduled", "clock", "#00f0c8")}${stat("My classes", cl.length, "this semester", "book", "#7a5cff")}${stat("Students", STUDENTS.length * cl.length, "across sections", "users", "#ffb020")}${stat("To evaluate", ASSIGN.filter(a => !a.sub).length * 4, "submissions", "clipboard", "#ff3d81")}</div>
  <div class="e-grid2"><div class="e-card er"><h4>Today's schedule</h4><ul class="tl">${di > 5 ? '<li class="muted">Sunday — no classes.</li>' : TT[di].map((c, j) => { if (!c) return ""; const s = sub(c === "LAB" ? "KCS403" : c); return s.fac !== u.name ? "" : `<li style="--c:${s.color}"><span class="t">${TIMES[j][0]} – ${TIMES[j][1]}</span><i class="dotc"></i><div><b>${c === "LAB" ? "Python Lab" : s.name}</b><small>Section CSE-A</small></div></li>`; }).join("") || '<li class="muted">No classes today.</li>'}</ul></div>
  <div class="e-card er"><h4>Class attendance — last 6 sessions</h4><div class="bars">${labels.map(l => `<div class="col"><i data-h="${Math.round(68 + r() * 28)}"></i><small>${l}</small></div>`).join("")}</div></div></div>
  <div class="e-grid2"><div class="e-card er"><h4>Recent notices</h4>${noticeList(3)}</div><div class="e-card er"><h4>My classes</h4><ul class="nl">${cl.map(c => `<li><div><b>${sub(c.code).name}</b><small>${c.sec} · ${c.code}</small></div>${bd(STUDENTS.length + " students", "info")}</li>`).join("")}</ul></div></div>`;
};
FP.mark = () => phead("Mark Attendance", "Select a class, then tap a student to toggle present / absent") +
  `<div class="e-card er"><div class="tabs" id="clsTabs">${myClasses().map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c.id}">${sub(c.code).s} · ${c.sec}</button>`).join("")}</div>
  <div class="e-row"><label class="in">Date <input type="date" id="adate" value="${addDays(0)}" /></label><div class="grow"></div><button class="btn sm ghost" id="allP">All present</button><button class="btn sm ghost" id="allA">All absent</button></div>
  <div class="live" id="live"></div><div class="roster" id="roster"></div><button class="btn" id="saveAtt">Save attendance</button></div>`;
FB.mark = () => {
  let cur = myClasses()[0].id, st = {};
  const draw = () => {
    STUDENTS.forEach(s => { if (!(s.id in st)) st[s.id] = true; });
    $("#roster").innerHTML = STUDENTS.map(s => `<div class="rrow ${st[s.id] ? "p" : ""}" data-id="${s.id}">${av(s.name, s.photo, "sm")}<div><b>${s.name}</b><small>${s.id}</small></div><span class="sw"></span></div>`).join("");
    const p = Object.values(st).filter(Boolean).length; $("#live").innerHTML = `<span>Present <b>${p}</b></span><span>Absent <b style="color:var(--c)">${STUDENTS.length - p}</b></span><span>Strength <b>${STUDENTS.length}</b></span>`;
    $$(".rrow").forEach(r => r.onclick = () => { st[r.dataset.id] = !st[r.dataset.id]; draw(); });
  };
  const load = () => { const k = cur + "|" + $("#adate").value; st = {}; if (ATT_LOG[k]) STUDENTS.forEach(s => st[s.id] = ATT_LOG[k].includes(s.id)); draw(); };
  $$("#clsTabs button").forEach(b => b.onclick = () => { $$("#clsTabs button").forEach(x => x.classList.toggle("on", x === b)); cur = b.dataset.c; load(); });
  $("#adate").onchange = load; $("#allP").onclick = () => { STUDENTS.forEach(s => st[s.id] = true); draw(); }; $("#allA").onclick = () => { STUDENTS.forEach(s => st[s.id] = false); draw(); };
  $("#saveAtt").onclick = () => { ATT_LOG[cur + "|" + $("#adate").value] = STUDENTS.filter(s => st[s.id]).map(s => s.id); toast(`Attendance saved · ${ATT_LOG[cur + "|" + $("#adate").value].length}/${STUDENTS.length} present`); };
  load();
};
FP.marksEntry = () => phead("Enter Marks", "Class-test marks (maximum 30)") +
  `<div class="e-card er"><div class="tabs" id="clsTabs">${myClasses().map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c.id}">${sub(c.code).s} · ${c.sec}</button>`).join("")}</div>
  <div class="e-row"><label class="in">Exam <select id="exam"><option>CT-1</option><option>CT-2</option></select></label><div class="grow"></div><div class="live" id="mstats" style="margin:0"></div></div>
  <div class="tbl"><table class="e-table"><thead><tr><th>Student</th><th>ID</th><th>Marks /30</th><th>Grade</th></tr></thead><tbody id="mtb"></tbody></table></div><div style="margin-top:18px"><button class="btn" id="saveM">Save marks</button></div></div>`;
FB.marksEntry = () => {
  let cur = myClasses()[0].id;
  const val = (s, ex) => { const k = cur + "|" + ex; return MARK_STORE[k]?.[s.id] ?? Math.round(14 + rnd(hash(s.id + cur + ex))() * 15); };
  const stats = () => { const v = $$("#mtb input").map(i => +i.value || 0); $("#mstats").innerHTML = `<span>Avg <b>${mean(v).toFixed(1)}</b></span><span>High <b>${Math.max(...v)}</b></span><span>Low <b>${Math.min(...v)}</b></span>`; $$("#mtb tr").forEach((tr, i) => tr.lastElementChild.innerHTML = bd(grade(v[i] / 30 * 100), v[i] >= 15 ? "ok" : "warn")); };
  const draw = () => { const ex = $("#exam").value; $("#mtb").innerHTML = STUDENTS.map(s => `<tr><td><div style="display:flex;gap:10px;align-items:center">${av(s.name, s.photo, "sm")}<b>${s.name}</b></div></td><td>${s.id}</td><td><input type="number" min="0" max="30" value="${val(s, ex)}" data-id="${s.id}"/></td><td></td></tr>`).join(""); $$("#mtb input").forEach(i => i.oninput = () => { i.value = clamp(+i.value, 0, 30); stats(); }); stats(); };
  $$("#clsTabs button").forEach(b => b.onclick = () => { $$("#clsTabs button").forEach(x => x.classList.toggle("on", x === b)); cur = b.dataset.c; draw(); });
  $("#exam").onchange = draw;
  $("#saveM").onclick = () => { const k = cur + "|" + $("#exam").value; MARK_STORE[k] = {}; $$("#mtb input").forEach(i => MARK_STORE[k][i.dataset.id] = +i.value); toast("Marks saved for " + $("#exam").value); };
  draw();
};
FP.assignments = () => phead("Assignments", "Create and track assignments for your classes") +
  `<div class="e-grid2 wide"><div class="e-card er"><h4>Active assignments</h4><div id="fasList">${ASSIGN.map(a => { const r = rnd(hash("as" + a.id)); return `<div class="as" style="--c:${sub(a.code).color}"><div class="grow"><b>${a.title}</b><small>${sub(a.code).name} · due ${fmt(a.due)} · ${a.marks} marks</small></div>${bd((a.sub ? 9 + (r() * 3 | 0) : 4 + (r() * 5 | 0)) + "/" + STUDENTS.length + " submitted", "info")}</div>`; }).join("")}</div></div>
  <div class="e-card er"><h4>New assignment</h4><form class="e-form" id="asForm"><select id="asC">${myClasses().map(c => `<option value="${c.code}">${cName(c)}</option>`).join("")}</select><input id="asT" placeholder="Title" required/><input id="asD" type="date" value="${addDays(7)}" required/><input id="asM" type="number" value="15" min="1" max="50"/><button class="btn" type="submit">${ico("plus", 16)} Publish</button></form></div></div>`;
FB.assignments = () => { $("#asForm").onsubmit = e => { e.preventDefault(); ASSIGN.unshift({ id: Date.now(), code: $("#asC").value, title: $("#asT").value, due: $("#asD").value, marks: +$("#asM").value, sub: false }); toast("Assignment published to students"); ERP.go("assignments"); }; };
FP.students = () => phead("Students", "Roster with attendance and test performance (demo)", `<div class="e-search" style="max-width:300px;margin:0">${ico("search", 16)}<input id="sq" placeholder="Search students…"/></div>`) +
  `<div class="e-card er tbl"><table class="e-table"><thead><tr><th>Student</th><th>ID</th><th>Attendance</th><th>CT avg /30</th><th>Status</th></tr></thead><tbody id="stb">${STUDENTS.map(s => { const a = mean(attOf(s).map(x => x.pct)), c = mean(marksOf(s).map(m => (m.ct1 + m.ct2) / 2)); return `<tr><td><div style="display:flex;gap:10px;align-items:center">${av(s.name, s.photo, "sm")}<b>${s.name}</b></div></td><td>${s.id}</td><td>${a.toFixed(0)}%</td><td>${c.toFixed(1)}</td><td>${a >= 75 ? bd("Regular") : bd("Shortage", "bad")}</td></tr>`; }).join("")}</tbody></table></div>`;
FB.students = () => { $("#sq").oninput = e => { const q = e.target.value.toLowerCase(); $$("#stb tr").forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? "" : "none"); }; };
FP.timetable = () => phead("My Timetable", "Only your lectures are shown") + `<div class="e-card er">${ttTable(code => sub(code).fac === me().name)}</div>`;
FP.notices = () => phead("Notices", "Post an announcement — students see it instantly") +
  `<div class="e-grid2 wide"><div class="e-card er"><h4>All notices</h4><div id="nList">${noticeList()}</div></div><div class="e-card er"><h4>Post notice</h4><form class="e-form" id="nForm"><input id="nT" placeholder="Notice title" required/><select id="nG"><option>EVENT</option><option>EXAM</option><option>FEES</option><option>LIBRARY</option><option>CLASS</option></select><textarea placeholder="Details (optional)"></textarea><button class="btn" type="submit">${ico("up", 16)} Publish notice</button></form></div></div>`;
FB.notices = () => { $("#nForm").onsubmit = e => { e.preventDefault(); NOTICES.unshift({ t: $("#nT").value, by: me().name, date: addDays(0), tag: $("#nG").value }); toast("Notice published"); ERP.go("notices"); }; };
FP.profile = () => { const u = me(); return phead("My Profile", "Faculty details") + `<div class="e-card er pf"><div><div id="pfPhoto">${av(u.name, u.photo, "xl")}</div><label class="btn sm ghost" style="margin-top:14px;width:100%">Change photo<input type="file" id="pfFile" accept="image/*" hidden/></label></div><div><h2 style="font-size:34px;margin-bottom:4px">${u.name}</h2><p class="muted" style="margin-bottom:22px">${u.desig} · ${u.dept}</p><div class="pf-grid">${[["Faculty ID", u.id], ["Qualification", u.q], ["Experience", u.exp], ["Email", u.email], ["Phone", u.phone], ["Classes", myClasses().map(c => sub(c.code).s + " " + c.sec).join(", ")]].map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join("")}</div></div></div>`; };
FB.profile = SB.profile; FP.assignments && 0;

/* ===================== AUTH PAGE LOGIC ===================== */
function bindAuth() {
  let role = "student"; const card = $("#authCard");
  const setRole = r => { role = r; $("#role").dataset.role = r; $("#authTitle").textContent = (r === "student" ? "Student" : "Faculty") + " sign in"; $("#aidL").textContent = r === "student" ? "Student ID" : "Faculty ID"; $("#demoTxt").innerHTML = r === "student" ? "ID <b>KIT2026001</b> · Password <b>student123</b>" : "ID <b>FAC001</b> · Password <b>faculty123</b>"; $("#aerr").textContent = ""; };
  setRole("student");
  $$("#role button").forEach(b => b.onclick = () => setRole(b.dataset.r));
  $("#eye").onclick = () => { const p = $("#apw"); p.type = p.type === "password" ? "text" : "password"; $("#eye").textContent = p.type === "password" ? "SHOW" : "HIDE"; };
  $("#forgot").onclick = e => { e.preventDefault(); toast("Contact the ERP administrator or your department office to reset your password"); };
  $("#autofill").onclick = () => { $("#aid").value = role === "student" ? "KIT2026001" : "FAC001"; $("#apw").value = role === "student" ? "student123" : "faculty123"; };
  $("#authForm").onsubmit = e => {
    e.preventDefault(); const id = $("#aid").value.trim().toUpperCase(), pw = $("#apw").value, btn = $("#abtn");
    btn.disabled = true; btn.innerHTML = '<span class="spin"></span>';
    setTimeout(() => {
      const u = (role === "student" ? STUDENTS : FACS).find(x => x.id === id && x.pass === pw);
      if (!u) { btn.disabled = false; btn.innerHTML = "<span>Sign in</span>"; $("#aerr").textContent = "Invalid ID or password for " + role + " login."; card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); return; }
      saveSession({ role, id: u.id }, $("#rem").checked); toast("Welcome, " + u.name.split(" ")[0] + "!"); location.hash = "#/erp";
    }, 800);
  };
}

/* ===================== PER-VIEW INIT ===================== */
let cd;
function initView(route, sub_) {
  ScrollTrigger.getAll().forEach(s => s.kill()); clearInterval(cd);
  $$(".split .w>span").forEach((s, i) => gsap.to(s, { y: 0, duration: 1.1, ease: "power4.out", delay: .05 * i }));
  const letters = $$("#hero-title .l");
  if (letters.length) {
    gsap.from(letters, { yPercent: 120, rotate: 6, opacity: 0, duration: 1.2, ease: "power4.out", stagger: .045, delay: .1 });
    $("#hero-title").onpointermove = e => letters.forEach(l => { const r = l.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy); d < 180 ? gsap.to(l, { x: -dx * .25, y: -dy * .25, rotate: dx * .03, duration: .4, overwrite: "auto" }) : gsap.to(l, { x: 0, y: 0, rotate: 0, duration: .8, ease: "elastic.out(1,.4)", overwrite: "auto" }); });
  }
  $$(".rv").forEach(el => gsap.to(el, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } }));
  $$("[data-count]").forEach(el => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => { const o = { v: 0 }, sf = el.dataset.suffix || ""; gsap.to(o, { v: +el.dataset.count, duration: 2, ease: "power3.out", onUpdate: () => el.textContent = Math.floor(o.v).toLocaleString("en-IN") + sf }); } }));
  const tr = $("#hs-track");
  if (tr) gsap.to(tr, { x: () => -(tr.scrollWidth - innerWidth), ease: "none", scrollTrigger: { trigger: "#hs", start: "top top", end: () => "+=" + (tr.scrollWidth - innerWidth), pin: true, scrub: 1, invalidateOnRefresh: true } });
  const tick = () => { if (!$("#d")) return; let diff = Math.max(0, FEST_DATE - new Date()); const d = diff / 864e5 | 0; diff -= d * 864e5; const h = diff / 36e5 | 0; diff -= h * 36e5; const m = diff / 6e4 | 0; diff -= m * 6e4; $("#d").textContent = pad(d, 3); $("#h").textContent = pad(h); $("#m").textContent = pad(m); $("#s").textContent = pad(diff / 1e3 | 0); };
  tick(); cd = setInterval(tick, 1000);
  if (!isTouch) {
    $$(".tilt").forEach(c => { c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty("--gx", x * 100 + "%"); c.style.setProperty("--gy", y * 100 + "%"); gsap.to(c, { rotateY: (x - .5) * 10, rotateX: (.5 - y) * 10, transformPerspective: 900, duration: .4, ease: "power2.out" }); }); c.addEventListener("pointerleave", () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .8, ease: "elastic.out(1,.5)" })); });
    $$("[data-magnetic]").forEach(b => { b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .5, duration: .3 }); }); b.addEventListener("pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: .9, ease: "elastic.out(1,.4)" })); });
  }
  $$("[data-scramble]").forEach(el => el.onmouseenter = () => scramble(el));
  if ($("#desk")) bindDesk();
  $$("#filters button").forEach(b => b.onclick = () => { $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); $$(".fac-card").forEach(c => { const show = b.dataset.f === "All" || c.dataset.d === b.dataset.f; c.style.display = show ? "" : "none"; if (show) gsap.from(c, { opacity: 0, y: 20, duration: .4 }); }); ScrollTrigger.refresh(); });
  const f = $("#form");
  if (f) f.onsubmit = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`CyberShristhi'27 Enquiry\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nInterest: ${d.interest}\nMessage: ${d.message}`)}`, "_blank"); $("#note").textContent = "Thank you! Opening WhatsApp to send your enquiry…"; f.reset(); };
  if (route === "login") bindAuth();
  if (route === "erp") {
    ERP.go(sub_);
    $("#logout").onclick = () => { saveSession(null); toast("Signed out"); location.hash = "#/login"; };
    $("#ebell").onclick = () => location.hash = "#/erp/notices";
    $("#eq").onkeydown = e => { if (e.key !== "Enter") return; const q = e.target.value.toLowerCase(), hit = ERP.menu[me().role].find(m => m[1].toLowerCase().includes(q) || m[0].toLowerCase().includes(q)); hit ? (location.hash = "#/erp/" + hit[0], e.target.value = "") : toast("No matching section", "err"); };
  }
  $$(".links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + route));
  moveGL(route); setTimeout(() => ScrollTrigger.refresh(), 300);
}

/* ===================== ROUTER ===================== */
let current = null, busy = false;
const parse = () => { const p = location.hash.replace(/^#\/?/, "").split("/"); return { r: p[0] || "home", sub: p[1] || "" }; };
function render(r, s) { $("#app").innerHTML = views[r](s); scrollTo(0, 0); initView(r, s); current = r; $("#footer").style.display = r === "erp" || r === "login" ? "none" : ""; }
function go() {
  let { r, sub: s } = parse(); if (!views[r]) r = "home";
  if (r === "erp" && !me()) { location.hash = "#/login"; return; }
  if (r === "login" && me()) { location.hash = "#/erp"; return; }
  if (r === "erp" && current === "erp" && $("#erpMain")) { ERP.go(s); return; }
  if (!current) return render(r, s);
  if (r === current || busy) return;
  busy = true; $("#curtainTxt").textContent = r === "erp" ? "KIT ERP" : r === "login" ? "SIGN IN" : r.toUpperCase();
  gsap.timeline({ onComplete: () => busy = false })
    .set("#curtain", { transformOrigin: "bottom" }).to("#curtain", { scaleY: 1, duration: .6, ease: "power4.inOut" })
    .add(() => render(r, s)).set("#curtain", { transformOrigin: "top" }).to("#curtain", { scaleY: 0, duration: .7, ease: "power4.inOut", delay: .15 });
  $("#links").classList.remove("open"); $("#burger").classList.remove("x");
}
addEventListener("hashchange", go);
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 30));
$("#burger").onclick = () => { $("#links").classList.toggle("open"); $("#burger").classList.toggle("x"); };
$("#links").addEventListener("click", e => { if (e.target.tagName === "A") { $("#links").classList.remove("open"); $("#burger").classList.remove("x"); } });
updateAuthUI();

/* ===================== LOADER ===================== */
const ld = { v: 0 };
gsap.to(ld, { v: 100, duration: 2, ease: "power2.inOut", onUpdate: () => { $("#ldNum").textContent = pad(Math.floor(ld.v), 3); $("#ldBar").style.width = ld.v + "%"; },
  onComplete: () => { gsap.to("#loader", { yPercent: -100, duration: .9, ease: "power4.inOut", onComplete: () => $("#loader").remove() }); if (!location.hash) location.hash = "#/home"; go(); } });