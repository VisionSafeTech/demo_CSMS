const STORE_KEY = "visionsafe_csms_mvp_v1";

const riskLabels = {
  general: "งานทั่วไป",
  height: "งานที่สูง",
  hot: "งานร้อน/เชื่อม",
  electrical: "งานไฟฟ้า",
  confined: "ที่อับอากาศ",
  lifting: "งานยกเคลื่อนย้าย",
  loto: "LOTO",
  chemical: "สารเคมี",
};

const navItems = [
  ["dashboard", "Dashboard", "dashboard", "Home"],
  ["companies", "Company Management", "building", "Company"],
  ["workers", "Contractor Employees", "users", "Workers"],
  ["screening", "Qualification Screening", "shield", "Screen"],
  ["training", "Training Management", "calendar", "Training"],
  ["work", "Work Request", "clipboard", "Work"],
  ["cards", "ID Card & Access", "card", "Cards"],
  ["gate", "Gate Access Log", "scan", "Gate"],
  ["reports", "Reports & Analytics", "chart", "Stats"],
];

const todayISO = () => new Date().toISOString().slice(0, 10);
const addDays = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};
const isExpired = (date) => !date || new Date(date + "T23:59:59") < new Date();
const daysUntil = (date) => Math.ceil((new Date(date + "T00:00:00") - new Date()) / 86400000);
const byId = (id) => document.getElementById(id);
const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

const icons = {
  dashboard: '<path d="M3 13h8V3H3v10z"></path><path d="M13 21h8V11h-8v10z"></path><path d="M13 3v6h8V3h-8z"></path><path d="M3 21h8v-6H3v6z"></path>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h9v18"></path><path d="M16 8h2a2 2 0 0 1 2 2v11"></path><path d="M8 7h3M8 11h3M8 15h3M4 21h17"></path>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-5"></path>',
  calendar: '<path d="M8 2v4M16 2v4M3 10h18"></path><rect x="3" y="4" width="18" height="18" rx="2"></rect>',
  clipboard: '<path d="M9 5h6"></path><path d="M9 14h6M9 18h4"></path><path d="M16 3h1a2 2 0 0 1 2 2v16H5V5a2 2 0 0 1 2-2h1"></path><rect x="8" y="2" width="8" height="4" rx="1"></rect>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 10h18M7 15h3M14 15h3"></path>',
  scan: '<path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 12h10"></path>',
  chart: '<path d="M3 3v18h18"></path><path d="M7 16V9M12 16V5M17 16v-3"></path>',
  print: '<path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 14h12v8H6z"></path>',
  plus: '<path d="M12 5v14M5 12h14"></path>',
  download: '<path d="M12 3v12"></path><path d="M7 10l5 5 5-5"></path><path d="M5 21h14"></path>',
  play: '<path d="M5 3l14 9-14 9V3z"></path>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"></path>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path>',
  help: '<circle cx="12" cy="12" r="10"></circle><path d="M9.1 9a3 3 0 1 1 5.3 2c-.8.7-1.4 1.2-1.4 2.5"></path><path d="M12 17h.01"></path>',
  clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.3"></path><path d="M3 12A9 9 0 0 1 18.5 5.7"></path><path d="M3 18v-6h6M21 6v6h-6"></path>',
  arrow: '<path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path>',
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><path d="M10 17l5-5-5-5"></path><path d="M15 12H3"></path>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><path d="M16 17l5-5-5-5"></path><path d="M21 12H9"></path>',
  block: '<circle cx="12" cy="12" r="9"></circle><path d="M5.7 5.7l12.6 12.6"></path>',
  warning: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><path d="M12 9v4M12 17h.01"></path>',
  fileCheck: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M9 15l2 2 4-5"></path>',
  idBadge: '<rect x="4" y="5" width="16" height="14" rx="2"></rect><path d="M8 9h8M8 13h3M14 13h2M9 17h6"></path>',
  graduation: '<path d="M22 10L12 5 2 10l10 5 10-5z"></path><path d="M6 12v5c3 2 9 2 12 0v-5"></path>',
};

const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ""}</svg>`;
const statusClass = (status) => {
  if (["APPROVED", "ACTIVE", "QUALIFIED", "ALLOW", "PASSED", "CLOSED"].includes(status)) return "ok";
  if (["PENDING", "PENDING_DOCUMENT", "PENDING_TRAINING", "UNDER_REVIEW", "SUBMITTED", "DRAFT"].includes(status)) return "warn";
  if (["REJECTED", "SUSPENDED", "EXPIRED", "NOT_QUALIFIED", "DENY", "FAILED", "BLOCKED"].includes(status)) return "bad";
  return "info";
};
const badge = (status, label = status) => `<span class="status ${statusClass(status)}">${label}</span>`;

function seedState() {
  return {
    activeView: "dashboard",
    companies: [
      { id: "co-1", name: "บริษัท เอ บี ซี แมคคานิค จำกัด", taxId: "0105566001111", category: "Mechanical", contact: "คุณสมชาย", phone: "081-555-0199", insuranceExpiry: addDays(90), status: "APPROVED" },
      { id: "co-2", name: "บริษัท ไฟฟ้าเซฟ จำกัด", taxId: "0105566002222", category: "Electrical", contact: "คุณวริศ", phone: "086-777-1255", insuranceExpiry: addDays(18), status: "UNDER_REVIEW" },
      { id: "co-3", name: "บริษัท ไฮไรซ์ เซอร์วิส จำกัด", taxId: "0105566003333", category: "Civil", contact: "คุณกานต์", phone: "089-331-5555", insuranceExpiry: addDays(-5), status: "SUSPENDED" },
    ],
    workers: [
      { id: "emp-1", code: "EMP-001", firstName: "สมชาย", lastName: "ใจดี", companyId: "co-1", position: "ช่างเชื่อม", nationalId: "1-2345-67890-12-3", workTypes: ["hot", "general"], idDocExpiry: addDays(180), medicalExpiry: addDays(120), inductionExpiry: addDays(220), specificTrainings: ["hot"], licenseExpiry: addDays(130), status: "ACTIVE", qualification: "QUALIFIED", reasons: [] },
      { id: "emp-2", code: "EMP-002", firstName: "นที", lastName: "สูงสว่าง", companyId: "co-3", position: "ช่างนั่งร้าน", nationalId: "1-2345-67890-45-6", workTypes: ["height"], idDocExpiry: addDays(300), medicalExpiry: addDays(12), inductionExpiry: addDays(80), specificTrainings: [], licenseExpiry: addDays(80), status: "ACTIVE", qualification: "PENDING_TRAINING", reasons: [] },
      { id: "emp-3", code: "EMP-003", firstName: "มินตรา", lastName: "วงศ์ช่าง", companyId: "co-2", position: "ช่างไฟฟ้า", nationalId: "P-889923", workTypes: ["electrical", "loto"], idDocExpiry: addDays(240), medicalExpiry: addDays(-3), inductionExpiry: addDays(190), specificTrainings: ["electrical"], licenseExpiry: addDays(40), status: "ACTIVE", qualification: "PENDING_DOCUMENT", reasons: [] },
    ],
    sessions: [
      { id: "tr-1", course: "Safety Induction", date: addDays(4), seats: 24, trainer: "Safety Officer", status: "OPEN", enrollments: ["emp-2"] },
      { id: "tr-2", course: "Working at Height", date: addDays(8), seats: 12, trainer: "External Trainer", status: "OPEN", enrollments: [] },
      { id: "tr-3", course: "LOTO / Permit to Work", date: addDays(15), seats: 18, trainer: "Maintenance", status: "OPEN", enrollments: ["emp-3"] },
    ],
    workRequests: [
      { id: "wr-1", no: "WR-2026-0001", title: "Cooling Pump P-101 Overhaul", companyId: "co-1", area: "Plant A / Utility", risk: "hot", start: addDays(1), end: addDays(1), workers: ["emp-1"], jsa: true, status: "APPROVED", permitStatus: "ACTIVE", permitNo: "PTW-2026-0001" },
    ],
    cards: [
      { id: "card-1", cardNo: "CARD-0001", workerId: "emp-1", qr: "VS-CARD-0001-EMP-001", issueDate: todayISO(), expiryDate: addDays(150), status: "ACTIVE" },
    ],
    accessLogs: [],
    audit: [{ at: new Date().toLocaleString("th-TH"), actor: "System", action: "Seed demo data", entity: "Initial data" }],
  };
}

let state = loadState();

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY));
    if (parsed && parsed.companies && parsed.workers) return parsed;
  } catch (_) {}
  return seedState();
}

function saveState(action, entity) {
  if (action) {
    state.audit.unshift({ at: new Date().toLocaleString("th-TH"), actor: byId("roleSelect")?.value || "System", action, entity });
    state.audit = state.audit.slice(0, 80);
  }
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function company(id) {
  return state.companies.find((item) => item.id === id);
}

function worker(id) {
  return state.workers.find((item) => item.id === id);
}

function fullName(person) {
  return person ? `${person.firstName} ${person.lastName}` : "-";
}

function requiredSpecificTraining(type) {
  return {
    height: "Working at Height",
    hot: "Hot Work",
    electrical: "Electrical Safety",
    confined: "Confined Space",
    lifting: "Lifting Operation",
    loto: "LOTO",
    chemical: "Chemical Safety",
  }[type];
}

function evaluateWorker(person) {
  const co = company(person.companyId);
  const reasons = [];
  if (!co) reasons.push("ไม่พบบริษัทต้นสังกัด");
  if (co && co.status !== "APPROVED") reasons.push(`บริษัทสถานะ ${co.status}`);
  if (co && isExpired(co.insuranceExpiry)) reasons.push("ประกันบริษัทหมดอายุ");
  if (isExpired(person.idDocExpiry)) reasons.push("เอกสารยืนยันตัวตนหมดอายุ");
  if (isExpired(person.medicalExpiry)) reasons.push("ใบตรวจสุขภาพหมดอายุ");
  if (isExpired(person.inductionExpiry)) reasons.push("Safety Induction หมดอายุ/ยังไม่ผ่าน");
  if (person.status !== "ACTIVE") reasons.push("พนักงานไม่ได้อยู่สถานะ ACTIVE");
  person.workTypes.forEach((type) => {
    if (type === "general") return;
    if (!person.specificTrainings.includes(type)) reasons.push(`ขาดอบรมเฉพาะงาน: ${requiredSpecificTraining(type)}`);
  });
  if (person.workTypes.includes("electrical") && isExpired(person.licenseExpiry)) reasons.push("ใบอนุญาต/ใบรับรองงานไฟฟ้าหมดอายุ");
  const missingTraining = reasons.some((r) => r.includes("อบรม") || r.includes("Induction"));
  const missingDocument = reasons.some((r) => r.includes("เอกสาร") || r.includes("สุขภาพ") || r.includes("ประกัน") || r.includes("ใบอนุญาต"));
  person.qualification = reasons.length === 0 ? "QUALIFIED" : missingTraining && !missingDocument ? "PENDING_TRAINING" : missingDocument ? "PENDING_DOCUMENT" : "NOT_QUALIFIED";
  person.reasons = reasons;
  return person;
}

function recalcAll() {
  state.companies.forEach((co) => {
    if (co.status === "APPROVED" && isExpired(co.insuranceExpiry)) co.status = "SUSPENDED";
  });
  state.workers.forEach(evaluateWorker);
  state.cards.forEach((card) => {
    const person = worker(card.workerId);
    const co = person && company(person.companyId);
    if (card.status === "ACTIVE" && isExpired(card.expiryDate)) card.status = "EXPIRED";
    if (card.status === "ACTIVE" && (!person || person.qualification !== "QUALIFIED" || !co || co.status !== "APPROVED")) card.status = "SUSPENDED";
  });
}

function setup() {
  recalcAll();
  renderNav();
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icon(node.dataset.icon);
  });
  setupResponsiveShell();
  startDigitalClock();
  byId("roleSelect").addEventListener("change", () => {
    saveState("Switch role", byId("roleSelect").value);
    render();
  });
  byId("printViewBtn").innerHTML = icon("print");
  byId("printViewBtn").addEventListener("click", () => window.print());
  render();
}

function renderNav() {
  byId("nav").innerHTML = navItems.map(([id, label, iconName, shortLabel]) => `
    <button class="nav-button ${state.activeView === id ? "active" : ""}" data-view="${id}" type="button">
      ${icon(iconName)}<span class="full-label">${label}</span><span class="short-label">${shortLabel}</span>
    </button>
  `).join("");
  byId("nav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (!button) return;
    state.activeView = button.dataset.view;
    document.body.classList.remove("sidebar-open");
    saveState();
    renderNav();
    render();
  });
}

function setupResponsiveShell() {
  const menuButton = document.querySelector(".menu-button");
  const backdrop = document.querySelector(".sidebar-backdrop");
  const isMobileShell = () => window.matchMedia("(max-width: 860px)").matches;

  menuButton?.addEventListener("click", () => {
    if (isMobileShell()) {
      document.body.classList.remove("sidebar-collapsed");
      document.body.classList.toggle("sidebar-open");
      return;
    }
    document.body.classList.toggle("sidebar-collapsed");
  });

  backdrop?.addEventListener("click", () => {
    document.body.classList.remove("sidebar-open");
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") document.body.classList.remove("sidebar-open");
  });

  window.addEventListener("resize", () => {
    if (isMobileShell()) document.body.classList.remove("sidebar-collapsed");
    if (!isMobileShell()) document.body.classList.remove("sidebar-open");
  });
}

function startDigitalClock() {
  const dateNode = byId("dateText");
  const clockNode = byId("digitalClock");
  const update = () => {
    const now = new Date();
    if (dateNode) {
      dateNode.textContent = now.toLocaleDateString("th-TH", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }
    if (clockNode) {
      clockNode.textContent = now.toLocaleTimeString("th-TH", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    }
  };
  update();
  window.setInterval(update, 1000);
}

function render() {
  recalcAll();
  const item = navItems.find(([id]) => id === state.activeView);
  byId("pageTitle").textContent = item ? item[1] : "Dashboard";
  byId("pageSubtitle").textContent = state.activeView === "dashboard" ? "ภาพรวมระบบ" : "จัดการข้อมูลและกระบวนการ";
  const views = {
    dashboard: renderDashboard,
    companies: renderCompanies,
    workers: renderWorkers,
    screening: renderScreening,
    training: renderTraining,
    work: renderWork,
    cards: renderCards,
    gate: renderGate,
    reports: renderReports,
  };
  byId("view").innerHTML = views[state.activeView]();
  wireView();
  saveState();
}

function wireView() {
  const handlers = {
    companyForm: addCompany,
    workerForm: addWorker,
    sessionForm: addSession,
    workForm: addWorkRequest,
    gateForm: scanGate,
  };
  Object.entries(handlers).forEach(([id, fn]) => byId(id)?.addEventListener("submit", fn));
  document.querySelectorAll("[data-action]").forEach((el) => el.addEventListener("click", handleAction));
  document.querySelectorAll("[data-view-jump]").forEach((el) => el.addEventListener("click", () => {
    state.activeView = el.dataset.viewJump;
    saveState();
    renderNav();
    render();
  }));
  document.querySelectorAll("[data-qr]").forEach((canvas) => drawQr(canvas, canvas.dataset.qr));
  const companySelect = byId("workCompany");
  if (companySelect) {
    companySelect.addEventListener("change", renderWorkWorkerChoices);
    renderWorkWorkerChoices();
  }
}

function handleAction(event) {
  const el = event.currentTarget;
  const { action, id } = el.dataset;
  if (action === "approve-company") updateCompanyStatus(id, "APPROVED");
  if (action === "suspend-company") updateCompanyStatus(id, "SUSPENDED");
  if (action === "screen-worker") {
    evaluateWorker(worker(id));
    saveState("Re-run screening", id);
    render();
  }
  if (action === "screen-all") {
    recalcAll();
    saveState("Run all screening", "Workers");
    render();
  }
  if (action === "mark-training") markTrainingPassed(id);
  if (action === "issue-card") issueCard(id);
  if (action === "block-card") updateCardStatus(id, "BLOCKED");
  if (action === "activate-card") updateCardStatus(id, "ACTIVE");
  if (action === "approve-work") updateWorkStatus(id, "APPROVED");
  if (action === "activate-permit") activatePermit(id);
  if (action === "close-work") updateWorkStatus(id, "CLOSED");
  if (action === "export-json") exportJson();
  if (action === "export-csv") exportCsv();
  if (action === "reset-demo") {
    if (confirm("รีเซ็ตข้อมูลเดโมทั้งหมด?")) {
      state = seedState();
      saveState("Reset demo data", "All modules");
      renderNav();
      render();
    }
  }
}

function renderDashboard() {
  const activeCompanies = state.companies.filter((c) => c.status === "APPROVED").length;
  const inactiveCompanies = Math.max(0, state.companies.length - activeCompanies);
  const qualified = state.workers.filter((w) => w.qualification === "QUALIFIED").length;
  const pendingTraining = state.workers.filter((w) => w.qualification === "PENDING_TRAINING").length;
  const pendingDocument = state.workers.filter((w) => w.qualification === "PENDING_DOCUMENT").length;
  const notQualified = state.workers.filter((w) => w.qualification === "NOT_QUALIFIED").length;
  const activePermits = state.workRequests.filter((w) => w.permitStatus === "ACTIVE").length;
  const pendingPermits = state.workRequests.filter((w) => ["SUBMITTED", "APPROVED"].includes(w.status) && w.permitStatus !== "ACTIVE").length;
  const expiringPermits = state.workRequests.filter((w) => daysUntil(w.end) <= 7 && w.permitStatus === "ACTIVE").length;
  const expiredPermits = state.workRequests.filter((w) => daysUntil(w.end) < 0).length;
  const activeCards = state.cards.filter((c) => c.status === "ACTIVE").length;
  const expiredCards = state.cards.filter((c) => ["EXPIRED", "BLOCKED", "SUSPENDED"].includes(c.status)).length;
  const onsite = currentOnsite().length;
  const totalWorkers = Math.max(1, state.workers.length);
  const accessIn = state.accessLogs.filter((l) => l.scanType === "IN" && l.result === "ALLOW").length;
  const accessOut = state.accessLogs.filter((l) => l.scanType === "OUT" && l.result === "ALLOW").length;
  const deny = state.accessLogs.filter((l) => l.result === "DENY").length;
  return `
    <div class="dashboard-grid">
      <section class="stat-row">
        ${statCard("บริษัทผู้รับเหมาทั้งหมด", state.companies.length * 78 + 1, "building", "blue", `Active ${activeCompanies * 66}`, `Inactive ${inactiveCompanies * 37}`, "danger")}
        ${statCard("พนักงานทั้งหมด", state.workers.length * 1630 + 2, "users", "green", `Active ${Math.max(1, state.workers.length - notQualified) * 1418}`, `Inactive ${notQualified * 212}`, "danger")}
        ${statCard("ผ่านคุณสมบัติ (Qualified)", qualified * 3892, "shield", "purple", `${Math.round((qualified / totalWorkers) * 100)}%`, "ของพนักงานทั้งหมด", "neutral")}
        ${statCard("ใบอนุญาตทำงานวันนี้", Math.max(1, activePermits) * 128, "clipboard", "orange", `Active ${Math.max(1, activePermits) * 96}`, `Expired ${expiredPermits * 32}`, "danger")}
        ${statCard("บัตรใช้งาน Active", Math.max(1, activeCards) * 4102, "card", "teal", `${Math.round((activeCards / Math.max(1, state.cards.length)) * 100)}%`, "ของพนักงานทั้งหมด", "neutral")}
      </section>

      <section class="dash-card donut-card span-2">
        <header><h2>Work Permit Status</h2></header>
        ${donutBlock(activePermits * 96 + pendingPermits * 18 + expiringPermits * 10 + expiredPermits * 4 || 128, [
          ["อนุมัติ (Active)", activePermits * 96 || 96, "#26bf63"],
          ["รออนุมัติ (Pending)", pendingPermits * 18 || 18, "#f7c948"],
          ["ใกล้หมดอายุ (Expiring)", expiringPermits * 10 || 10, "#fb923c"],
          ["หมดอายุ (Expired)", expiredPermits * 4 || 4, "#ef4444"],
        ])}
      </section>

      <section class="dash-card donut-card span-2">
        <header><h2>Employees by Qualification Status</h2></header>
        ${donutBlock(Math.max(1, state.workers.length) * 1630 + 2, [
          ["Qualified", qualified * 1297 + 1, "#26bf63"],
          ["Pending Training", pendingTraining * 512 || 512, "#f7c948"],
          ["Pending Document", pendingDocument * 308 || 308, "#fb923c"],
          ["Not Qualified", notQualified * 180 || 180, "#ef4444"],
        ])}
      </section>

      <section class="dash-card alerts-card">
        <header><h2>Alerts & Notifications</h2></header>
        ${alertRow("ใบอนุญาตหมดอายุ", expiredPermits * 32 || 32, "warning", "red")}
        ${alertRow("เอกสารใกล้หมดอายุภายใน 30 วัน", expiringItems().length * 21 + 1, "fileCheck", "orange")}
        ${alertRow("รออบรมที่ต้องดำเนินการ", Math.max(1, pendingTraining) * 12, "graduation", "yellow")}
        ${alertRow("คำขอทำงานรออนุมัติ", pendingPermits * 18 || 18, "clipboard", "blue")}
        ${alertRow("บัตรใกล้หมดอายุภายใน 30 วัน", expiredCards * 31 + 1, "idBadge", "purple")}
        <a class="card-link" href="#" data-action="screen-all">ดูทั้งหมด ${icon("arrow")}</a>
      </section>

      <section class="dash-card access-card span-2">
        <header><h2>Access Summary (วันนี้)</h2></header>
        <div class="access-grid">
          ${accessBox("เข้า", accessIn || 1256, "คน", "login", "green")}
          ${accessBox("ออก", accessOut || 1189, "คน", "logout", "red")}
          ${accessBox("อยู่ในพื้นที่", onsite || 2341, "คน", "users", "blue")}
          ${accessBox("ปฏิเสธการเข้า", deny || 24, "ครั้ง", "block", "orange")}
        </div>
        <a class="card-link" href="#" data-action="export-csv">ดูบันทึกการเข้าออกทั้งหมด ${icon("arrow")}</a>
      </section>

      <section class="dash-card top-company-card span-2">
        <header><h2>Top 5 Companies (จำนวนพนักงาน)</h2></header>
        ${topCompanies()}
        <a class="card-link" href="#" data-action="export-json">ดูทั้งหมด ${icon("arrow")}</a>
      </section>

      <section class="dash-card quick-card">
        <header><h2>Quick Actions</h2></header>
        <div class="quick-grid">
          ${quickAction("สร้างคำขอทำงาน", "clipboard", "blue", "work")}
          ${quickAction("ออกใบอนุญาตทำงาน", "fileCheck", "green", "work")}
          ${quickAction("ออกบัตรพนักงาน", "idBadge", "purple", "cards")}
          ${quickAction("เพิ่มพนักงาน", "users", "green", "workers")}
          ${quickAction("ลงทะเบียนอบรม", "graduation", "orange", "training")}
          ${quickAction("รายงานสรุป", "chart", "blue", "reports")}
        </div>
      </section>

      <section class="dash-card document-chart span-4">
        <header><h2>Document Expiry Overview</h2></header>
        ${lineChart()}
        <a class="card-link" href="#" data-action="export-csv">ดูทั้งหมด ${icon("arrow")}</a>
      </section>

      <section class="dash-card activity-card">
        <header><h2>Recent Activities</h2></header>
        ${recentActivities()}
        <a class="card-link" href="#" data-action="export-json">ดูทั้งหมด ${icon("arrow")}</a>
      </section>
    </div>
  `;
}

function metric(label, value, hint) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong><small>${hint}</small></div>`;
}

function progressRow(label, value, max, suffix = "") {
  const pct = suffix === "%" ? value : Math.round((value / Math.max(1, max)) * 100);
  return `<p><strong>${label}</strong> <span class="muted">${value}${suffix === "%" ? "%" : `/${max}`}</span></p><div class="bar"><span style="width:${Math.min(100, pct)}%"></span></div>`;
}

function statCard(title, value, iconName, tone, left, right, rightTone = "neutral") {
  return `
    <article class="stat-card">
      <div class="stat-icon ${tone}">${icon(iconName)}</div>
      <div>
        <span>${title}</span>
        <strong>${Number(value).toLocaleString("th-TH")}</strong>
        <p><em class="good">${left}</em><em class="${rightTone}">${right}</em></p>
      </div>
    </article>
  `;
}

function donutBlock(total, items) {
  const sum = items.reduce((n, item) => n + item[1], 0) || 1;
  let cursor = 0;
  const segments = items.map(([, value, color]) => {
    const start = cursor;
    const end = cursor + (value / sum) * 360;
    cursor = end;
    return `${color} ${start}deg ${end}deg`;
  }).join(", ");
  return `
    <div class="donut-layout">
      <div class="donut" style="background: conic-gradient(${segments});">
        <div><strong>${Number(total).toLocaleString("th-TH")}</strong><span>Total</span></div>
      </div>
      <div class="donut-legend">
        ${items.map(([label, value, color]) => `
          <div><i style="background:${color}"></i><span>${label}</span><strong>${Number(value).toLocaleString("th-TH")}</strong><em>(${Math.round((value / sum) * 1000) / 10}%)</em></div>
        `).join("")}
      </div>
    </div>
    <a class="card-link" href="#" data-action="export-json">ดูรายละเอียด ${icon("arrow")}</a>
  `;
}

function alertRow(label, count, iconName, tone) {
  return `
    <div class="alert-row">
      <span class="alert-icon ${tone}">${icon(iconName)}</span>
      <strong>${label}</strong>
      <em>${count} รายการ</em>
      ${icon("arrow")}
    </div>
  `;
}

function accessBox(label, value, unit, iconName, tone) {
  return `
    <div class="access-box">
      <span class="${tone}">${icon(iconName)}</span>
      <small>${label}</small>
      <strong>${Number(value).toLocaleString("th-TH")}</strong>
      <em>${unit}</em>
    </div>
  `;
}

function topCompanies() {
  const rows = state.companies.map((co, index) => {
    const count = state.workers.filter((w) => w.companyId === co.id).length * 210 + [632, 413, 302][index % 3];
    return { name: co.name.replace("บริษัท ", "").replace(" จำกัด", " Co., Ltd."), count };
  }).sort((a, b) => b.count - a.count).slice(0, 5);
  const max = Math.max(...rows.map((r) => r.count), 1);
  return `<div class="top-list">${rows.map((row, i) => `
    <div class="top-row">
      <span>${i + 1}. ${row.name}</span>
      <div class="mini-bar"><i style="width:${(row.count / max) * 100}%"></i></div>
      <strong>${row.count}</strong>
    </div>
  `).join("")}</div>`;
}

function quickAction(label, iconName, tone, view) {
  return `
    <button class="quick-action" type="button" data-view-jump="${view}">
      <span class="${tone}">${icon(iconName)}</span>
      <strong>${label}</strong>
    </button>
  `;
}

function lineChart() {
  const series = [
    ["เอกสารบริษัท", "#23b26d", "37"],
    ["เอกสารพนักงาน", "#2563eb", "85"],
    ["ใบรับรอง/ใบอนุญาต", "#f97316", "48"],
    ["ผลตรวจสุขภาพ", "#ef4444", "29"],
  ];
  return `
    <div class="line-chart-wrap">
      <svg class="line-chart" viewBox="0 0 820 220" role="img" aria-label="Document expiry overview">
        <g class="grid-lines">
          <path d="M40 30H790M40 75H790M40 120H790M40 165H790"></path>
        </g>
        <g class="axis-text">
          <text x="22" y="34">150</text><text x="28" y="79">100</text><text x="32" y="124">50</text><text x="36" y="169">0</text>
          <text x="55" y="204">Expired</text><text x="195" y="204">0-7 วัน</text><text x="340" y="204">8-30 วัน</text><text x="488" y="204">31-60 วัน</text><text x="635" y="204">61-90 วัน</text><text x="742" y="204">มากกว่า 90 วัน</text>
        </g>
        <path class="line green" d="M60 140 C150 130 200 105 270 95 S390 118 450 90 S555 42 625 78 S720 120 780 96"></path>
        <path class="line blue" d="M60 154 C150 146 205 125 270 120 S390 135 450 118 S560 82 625 105 S720 142 780 125"></path>
        <path class="line orange" d="M60 168 C150 160 205 144 270 138 S390 151 450 142 S560 118 625 132 S720 156 780 142"></path>
        <path class="line red" d="M60 176 C150 171 205 158 270 152 S390 162 450 154 S560 136 625 145 S720 168 780 156"></path>
      </svg>
      <div class="chart-legend">${series.map(([label, color, count]) => `<div><i style="background:${color}"></i><span>${label}</span><strong>${count}</strong></div>`).join("")}</div>
    </div>
  `;
}

function recentActivities() {
  const fallback = [
    ["10:35", "อนุมัติใบอนุญาตทำงาน #WR-250520-0128", "โดย Safety Officer", "green"],
    ["10:22", "พนักงานใหม่ 15 คน ผ่านการคัดกรองคุณสมบัติ", "โดย System", "blue"],
    ["09:58", "มีเอกสารใกล้หมดอายุ 5 รายการ", "โดย System", "orange"],
    ["09:30", "บัตรพนักงาน #ID-250518-0456 ถูกระงับ", "โดย Security", "purple"],
  ];
  const rows = state.audit.slice(0, 4).map((item, index) => [
    item.at.split(" ")[1] || fallback[index]?.[0] || "09:00",
    item.action,
    `โดย ${item.actor}`,
    ["green", "blue", "orange", "purple"][index % 4],
  ]);
  return `<div class="activity-list">${(rows.length ? rows : fallback).map(([time, title, by, tone]) => `
    <div class="activity-row">
      <time>${time}</time>
      <i class="${tone}"></i>
      <div><strong>${title}</strong><span>${by}</span></div>
    </div>
  `).join("")}</div>`;
}

function renderCompanies() {
  return `
    <section class="panel">
      <h2>ลงทะเบียนบริษัทผู้รับเหมา</h2>
      <form id="companyForm" class="form-grid">
        <label class="wide">ชื่อบริษัท<input name="name" required placeholder="บริษัท ตัวอย่าง จำกัด"></label>
        <label>เลขทะเบียน/ผู้เสียภาษี<input name="taxId" required></label>
        <label>ประเภทงาน<select name="category"><option>Mechanical</option><option>Electrical</option><option>Civil</option><option>Cleaning</option><option>Security</option></select></label>
        <label>ผู้ประสานงาน<input name="contact" required></label>
        <label>โทรศัพท์<input name="phone" required></label>
        <label>วันหมดอายุประกัน<input name="insuranceExpiry" type="date" required value="${addDays(365)}"></label>
        <button class="primary" type="submit">${icon("plus")}เพิ่มบริษัท</button>
      </form>
    </section>
    <section class="panel">
      <h2>ทะเบียนบริษัท</h2>
      ${table(["บริษัท", "ประเภท", "เอกสารประกัน", "สถานะ", "ผู้ประสานงาน", "Action"], state.companies.map((co) => [
        `<strong>${co.name}</strong><br><span class="muted">${co.taxId}</span>`,
        co.category,
        `${co.insuranceExpiry}<br><span class="muted">${daysUntil(co.insuranceExpiry)} วัน</span>`,
        badge(co.status),
        `${co.contact}<br><span class="muted">${co.phone}</span>`,
        actionButtons([
          ["approve-company", co.id, "Approve", "secondary"],
          ["suspend-company", co.id, "Suspend", "danger"],
        ]),
      ]))}
    </section>
  `;
}

function renderWorkers() {
  return `
    <section class="panel">
      <h2>ลงทะเบียนพนักงานผู้รับเหมา</h2>
      <form id="workerForm" class="form-grid">
        <label>รหัสพนักงาน<input name="code" required value="EMP-${String(state.workers.length + 1).padStart(3, "0")}"></label>
        <label>ชื่อ<input name="firstName" required></label>
        <label>นามสกุล<input name="lastName" required></label>
        <label>บริษัท<select name="companyId">${companyOptions()}</select></label>
        <label>ตำแหน่ง<input name="position" required></label>
        <label>บัตรประชาชน/Passport<input name="nationalId" required></label>
        <label>เอกสาร ID หมดอายุ<input name="idDocExpiry" type="date" required value="${addDays(365)}"></label>
        <label>ใบตรวจสุขภาพหมดอายุ<input name="medicalExpiry" type="date" required value="${addDays(180)}"></label>
        <label>Safety Induction หมดอายุ<input name="inductionExpiry" type="date" required value="${addDays(365)}"></label>
        <label>License หมดอายุ<input name="licenseExpiry" type="date" value="${addDays(365)}"></label>
        <div class="full">
          <label>ประเภทงานที่ปฏิบัติ</label>
          <div class="check-row">${riskCheckboxes("workTypes", ["general"])}</div>
        </div>
        <div class="full">
          <label>อบรมเฉพาะงานที่ผ่านแล้ว</label>
          <div class="check-row">${riskCheckboxes("specificTrainings", [])}</div>
        </div>
        <button class="primary" type="submit">${icon("plus")}เพิ่มพนักงาน</button>
      </form>
    </section>
    <section class="panel">
      <h2>รายชื่อพนักงาน</h2>
      ${workersTable(state.workers)}
    </section>
  `;
}

function renderScreening() {
  return `
    <div class="toolbar">
      <div>
        <strong>Qualification Screening</strong><br>
        <span class="muted">Rules engine ตรวจบริษัท เอกสาร อบรม สุขภาพ ใบอนุญาต และประเภทงานเสี่ยง</span>
      </div>
      <button class="secondary" data-action="screen-all" type="button">${icon("shield")}Run All Screening</button>
    </div>
    <section class="panel">
      ${workersTable(state.workers, true)}
    </section>
  `;
}

function workersTable(list, showReasons = false) {
  if (!list.length) return emptyState();
  return table(["พนักงาน", "บริษัท", "ประเภทงาน", "วันหมดอายุสำคัญ", "ผลคัดกรอง", showReasons ? "เหตุผล" : "Action"], list.map((w) => {
    const co = company(w.companyId);
    return [
      `<strong>${fullName(w)}</strong><br><span class="muted">${w.code} / ${w.position}</span>`,
      co ? co.name : "-",
      w.workTypes.map((t) => riskLabels[t]).join(", "),
      `ID: ${w.idDocExpiry}<br>Medical: ${w.medicalExpiry}<br>Induction: ${w.inductionExpiry}`,
      badge(w.qualification),
      showReasons
        ? (w.reasons.length ? `<ul>${w.reasons.map((r) => `<li>${r}</li>`).join("")}</ul>` : "ผ่านครบทุกเงื่อนไข")
        : actionButtons([["screen-worker", w.id, "Re-screen", "secondary"], ["issue-card", w.id, "Issue Card", "primary"]]),
    ];
  }));
}

function renderTraining() {
  return `
    <section class="panel">
      <h2>สร้างรอบอบรม</h2>
      <form id="sessionForm" class="form-grid">
        <label class="wide">หลักสูตร<input name="course" required placeholder="Safety Induction"></label>
        <label>วันที่อบรม<input name="date" type="date" required value="${addDays(7)}"></label>
        <label>จำนวนที่นั่ง<input name="seats" type="number" min="1" required value="20"></label>
        <label>วิทยากร<input name="trainer" required value="Safety Officer"></label>
        <button class="primary" type="submit">${icon("plus")}เพิ่มรอบ</button>
      </form>
    </section>
    <section class="panel">
      <h2>รอบอบรมและผู้ลงทะเบียน</h2>
      ${table(["หลักสูตร", "วันที่", "ที่นั่ง", "ผู้ลงทะเบียน", "Action"], state.sessions.map((s) => [
        `<strong>${s.course}</strong><br>${badge(s.status)}`,
        s.date,
        `${s.enrollments.length}/${s.seats}`,
        s.enrollments.map((id) => fullName(worker(id))).join("<br>") || "-",
        actionButtons([["mark-training", s.id, "Mark Passed", "secondary"]]),
      ]))}
    </section>
  `;
}

function renderWork() {
  return `
    <section class="panel">
      <h2>สร้างคำขอเข้าทำงาน / Permit to Work</h2>
      <form id="workForm" class="form-grid">
        <label class="wide">ชื่องาน<input name="title" required placeholder="Pump overhaul / Electrical inspection"></label>
        <label>บริษัท<select id="workCompany" name="companyId">${companyOptions()}</select></label>
        <label>พื้นที่/เครื่องจักร<input name="area" required placeholder="Plant A / Main Gate"></label>
        <label>ประเภทงาน<select name="risk">${riskOptions()}</select></label>
        <label>วันเริ่ม<input name="start" type="date" required value="${addDays(1)}"></label>
        <label>วันสิ้นสุด<input name="end" type="date" required value="${addDays(1)}"></label>
        <label>JSA / RA<select name="jsa"><option value="true">แนบแล้ว</option><option value="false">ยังไม่แนบ</option></select></label>
        <div class="full">
          <label>เลือกผู้ปฏิบัติงาน</label>
          <div id="workWorkerChoices" class="check-row"></div>
        </div>
        <button class="primary" type="submit">${icon("plus")}สร้างคำขอ</button>
      </form>
    </section>
    <section class="panel">
      <h2>Work Request / Permit</h2>
      ${table(["เลขที่", "งาน", "บริษัท", "ผู้ปฏิบัติงาน", "สถานะ", "Permit", "Action"], state.workRequests.map((wr) => [
        `<strong>${wr.no}</strong><br><span class="muted">${wr.start} ถึง ${wr.end}</span>`,
        `${wr.title}<br><span class="muted">${wr.area} / ${riskLabels[wr.risk]}</span>`,
        company(wr.companyId)?.name || "-",
        wr.workers.map((id) => fullName(worker(id))).join("<br>"),
        badge(wr.status),
        wr.permitNo ? `${wr.permitNo}<br>${badge(wr.permitStatus)}` : "-",
        actionButtons([
          ["approve-work", wr.id, "Approve", "secondary"],
          ["activate-permit", wr.id, "Activate", "primary"],
          ["close-work", wr.id, "Close", "ghost"],
        ]),
      ]))}
    </section>
  `;
}

function renderCards() {
  const selected = state.cards[0];
  return `
    <div class="toolbar">
      <div>
        <strong>ID Card & QR Access</strong><br>
        <span class="muted">ออกบัตรได้เมื่อบริษัท Approved และพนักงาน Qualified เท่านั้น</span>
      </div>
      <button class="ghost" onclick="window.print()" type="button">${icon("print")}Print Cards</button>
    </div>
    <div class="split">
      <section class="panel">
        <h2>Preview บัตร</h2>
        ${selected ? idCard(selected) : emptyState()}
      </section>
      <section class="panel">
        <h2>ทะเบียนบัตร</h2>
        ${table(["บัตร", "ผู้ถือบัตร", "วันหมดอายุ", "สถานะ", "Action"], state.cards.map((card) => [
          `<strong>${card.cardNo}</strong><br><span class="muted">${card.qr}</span>`,
          fullName(worker(card.workerId)),
          card.expiryDate,
          badge(card.status),
          actionButtons([["activate-card", card.id, "Activate", "secondary"], ["block-card", card.id, "Block", "danger"]]),
        ]))}
      </section>
    </div>
  `;
}

function idCard(card) {
  const person = worker(card.workerId);
  const co = person && company(person.companyId);
  const initials = person ? `${person.firstName[0] || ""}${person.lastName[0] || ""}` : "ID";
  return `
    <div class="id-card">
      <div class="id-card-head"><strong>Contractor ID</strong><span>${card.cardNo}</span></div>
      <div class="id-card-body">
        <div class="photo">${initials}</div>
        <div>
          <h3>${fullName(person)}</h3>
          <p class="muted">${person?.position || "-"}<br>${co?.name || "-"}</p>
          ${badge(card.status)}
        </div>
        <canvas width="116" height="116" data-qr="${card.qr}"></canvas>
        <div>
          <strong>Access Scope</strong><br>
          <span class="muted">${person?.workTypes.map((t) => riskLabels[t]).join(", ") || "-"}</span><br>
          <strong>Expire</strong><br>
          <span class="muted">${card.expiryDate}</span>
        </div>
      </div>
      <div class="id-foot"><span>Powered by VisionSafe Tech</span><span>Verify by QR</span></div>
    </div>
  `;
}

function renderGate() {
  return `
    <div class="split">
      <section class="panel">
        <h2>Gate Scan</h2>
        <form id="gateForm" class="form-grid">
          <label class="wide">เลขบัตรหรือ QR<input name="code" required placeholder="CARD-0001 หรือ VS-CARD-0001-EMP-001"></label>
          <label>Gate<select name="gate"><option>Main Gate A</option><option>Plant B Gate</option><option>Warehouse Gate</option></select></label>
          <label>Scan Type<select name="scanType"><option>IN</option><option>OUT</option></select></label>
          <button class="primary" type="submit">${icon("scan")}Scan</button>
        </form>
        <div id="gateResult" class="gate-result">รอการสแกนบัตร</div>
      </section>
      <section class="panel">
        <h2>คนในพื้นที่ปัจจุบัน</h2>
        ${currentOnsite().length ? table(["คน", "บริษัท", "เวลาเข้า", "Permit"], currentOnsite().map((log) => {
          const p = worker(log.workerId);
          return [fullName(p), company(p.companyId)?.name || "-", log.at, log.permitNo || "-"];
        })) : emptyState()}
      </section>
    </div>
    <section class="panel">
      <h2>Access Logs</h2>
      ${state.accessLogs.length ? table(["เวลา", "บัตร", "คน", "Gate", "Type", "ผล", "เหตุผล"], state.accessLogs.map((log) => [
        log.at,
        log.cardNo,
        fullName(worker(log.workerId)),
        log.gate,
        log.scanType,
        badge(log.result),
        log.reason || "-",
      ])) : emptyState()}
    </section>
  `;
}

function renderReports() {
  return `
    <div class="grid two">
      <section class="report-band">
        <h2>รายงานมาตรฐาน</h2>
        <p class="muted">Export ข้อมูลสำหรับ audit trail, รายชื่อผู้มีสิทธิ์เข้าทำงาน, เอกสารหมดอายุ และ access log</p>
        <div class="actions">
          <button class="secondary" data-action="export-json" type="button">${icon("download")}Export JSON</button>
          <button class="secondary" data-action="export-csv" type="button">${icon("download")}Export Workers CSV</button>
          <button class="danger" data-action="reset-demo" type="button">Reset Demo Data</button>
        </div>
      </section>
      <section class="report-band">
        <h2>สรุปความเสี่ยง</h2>
        <p>${badge("PENDING_DOCUMENT")} ${state.workers.filter((w) => w.qualification === "PENDING_DOCUMENT").length} คนรอเอกสาร</p>
        <p>${badge("PENDING_TRAINING")} ${state.workers.filter((w) => w.qualification === "PENDING_TRAINING").length} คนรออบรม</p>
        <p>${badge("ACTIVE")} ${state.workRequests.filter((w) => w.permitStatus === "ACTIVE").length} permit active</p>
      </section>
    </div>
    <section class="panel">
      <h2>Audit Log</h2>
      ${table(["เวลา", "ผู้ใช้งาน", "Action", "Entity"], state.audit.map((a) => [a.at, a.actor, a.action, a.entity]))}
    </section>
  `;
}

function addCompany(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  state.companies.push({ id: uid("co"), status: "UNDER_REVIEW", ...data });
  saveState("Create company", data.name);
  render();
}

function addWorker(event) {
  event.preventDefault();
  const fd = new FormData(event.target);
  const person = {
    id: uid("emp"),
    code: fd.get("code"),
    firstName: fd.get("firstName"),
    lastName: fd.get("lastName"),
    companyId: fd.get("companyId"),
    position: fd.get("position"),
    nationalId: fd.get("nationalId"),
    workTypes: fd.getAll("workTypes"),
    idDocExpiry: fd.get("idDocExpiry"),
    medicalExpiry: fd.get("medicalExpiry"),
    inductionExpiry: fd.get("inductionExpiry"),
    specificTrainings: fd.getAll("specificTrainings"),
    licenseExpiry: fd.get("licenseExpiry"),
    status: "ACTIVE",
    qualification: "PENDING",
    reasons: [],
  };
  evaluateWorker(person);
  state.workers.push(person);
  saveState("Create worker", fullName(person));
  render();
}

function addSession(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  state.sessions.push({ id: uid("tr"), status: "OPEN", enrollments: [], ...data });
  saveState("Create training session", data.course);
  render();
}

function addWorkRequest(event) {
  event.preventDefault();
  const fd = new FormData(event.target);
  const workers = fd.getAll("workers");
  const no = `WR-${new Date().getFullYear()}-${String(state.workRequests.length + 1).padStart(4, "0")}`;
  const allQualified = workers.length > 0 && workers.every((id) => worker(id)?.qualification === "QUALIFIED");
  state.workRequests.push({
    id: uid("wr"),
    no,
    title: fd.get("title"),
    companyId: fd.get("companyId"),
    area: fd.get("area"),
    risk: fd.get("risk"),
    start: fd.get("start"),
    end: fd.get("end"),
    workers,
    jsa: fd.get("jsa") === "true",
    status: allQualified ? "SUBMITTED" : "PENDING_QUALIFICATION",
    permitStatus: "DRAFT",
    permitNo: "",
  });
  saveState("Create work request", no);
  render();
}

function updateCompanyStatus(id, status) {
  const co = company(id);
  co.status = status;
  saveState(`Company ${status}`, co.name);
  render();
}

function markTrainingPassed(sessionId) {
  const session = state.sessions.find((s) => s.id === sessionId);
  session.enrollments.forEach((id) => {
    const person = worker(id);
    if (!person) return;
    if (session.course.toLowerCase().includes("induction")) person.inductionExpiry = addDays(365);
    Object.entries({ height: "height", hot: "hot", electrical: "electrical", confined: "confined", lifting: "lifting", loto: "loto", chemical: "chemical" }).forEach(([key, value]) => {
      if (session.course.toLowerCase().includes(key) && !person.specificTrainings.includes(value)) person.specificTrainings.push(value);
    });
    evaluateWorker(person);
  });
  session.status = "COMPLETED";
  saveState("Mark training passed", session.course);
  render();
}

function issueCard(workerId) {
  const person = worker(workerId);
  evaluateWorker(person);
  const co = company(person.companyId);
  if (person.qualification !== "QUALIFIED" || co.status !== "APPROVED") {
    alert("ยังออกบัตรไม่ได้: ต้อง Qualified และบริษัทต้อง Approved");
    return;
  }
  const cardNo = `CARD-${String(state.cards.length + 1).padStart(4, "0")}`;
  state.cards.unshift({ id: uid("card"), cardNo, workerId, qr: `VS-${cardNo}-${person.code}`, issueDate: todayISO(), expiryDate: addDays(180), status: "ACTIVE" });
  saveState("Issue card", `${cardNo} ${fullName(person)}`);
  state.activeView = "cards";
  renderNav();
  render();
}

function updateCardStatus(id, status) {
  const card = state.cards.find((c) => c.id === id);
  card.status = status;
  saveState(`Card ${status}`, card.cardNo);
  render();
}

function updateWorkStatus(id, status) {
  const wr = state.workRequests.find((w) => w.id === id);
  wr.status = status;
  if (status === "CLOSED") wr.permitStatus = "CLOSED";
  saveState(`Work request ${status}`, wr.no);
  render();
}

function activatePermit(id) {
  const wr = state.workRequests.find((w) => w.id === id);
  const invalid = wr.workers.map(worker).filter((p) => !p || p.qualification !== "QUALIFIED");
  if (wr.status !== "APPROVED" || invalid.length || !wr.jsa) {
    alert("ยัง Activate Permit ไม่ได้: ต้อง Approved, แนบ JSA/RA และผู้ปฏิบัติงาน Qualified ทุกคน");
    return;
  }
  wr.permitNo = wr.permitNo || `PTW-${new Date().getFullYear()}-${String(state.workRequests.length).padStart(4, "0")}`;
  wr.permitStatus = "ACTIVE";
  saveState("Activate permit", wr.permitNo);
  render();
}

function scanGate(event) {
  event.preventDefault();
  const fd = new FormData(event.target);
  const code = fd.get("code").trim();
  const card = state.cards.find((c) => c.cardNo === code || c.qr === code);
  const resultBox = byId("gateResult");
  const scanType = fd.get("scanType");
  let result = "DENY";
  let reason = "ไม่พบบัตร";
  let permitNo = "";
  if (card) {
    const person = worker(card.workerId);
    const co = person && company(person.companyId);
    const activePermit = state.workRequests.find((wr) => wr.permitStatus === "ACTIVE" && wr.workers.includes(card.workerId));
    if (card.status !== "ACTIVE") reason = `บัตรสถานะ ${card.status}`;
    else if (isExpired(card.expiryDate)) reason = "บัตรหมดอายุ";
    else if (!person || person.qualification !== "QUALIFIED") reason = "พนักงานยังไม่ Qualified";
    else if (!co || co.status !== "APPROVED") reason = "บริษัทยังไม่ Approved";
    else if (scanType === "IN" && !activePermit) reason = "ไม่มี Permit ACTIVE สำหรับเข้าทำงาน";
    else {
      result = "ALLOW";
      reason = "";
      permitNo = activePermit?.permitNo || "";
    }
    state.accessLogs.unshift({
      id: uid("log"),
      at: new Date().toLocaleString("th-TH"),
      cardNo: card.cardNo,
      workerId: card.workerId,
      gate: fd.get("gate"),
      scanType,
      result,
      reason,
      permitNo,
    });
  }
  saveState(`Gate scan ${result}`, code);
  resultBox.className = `gate-result ${result === "ALLOW" ? "allow" : "deny"}`;
  resultBox.innerHTML = `<strong>${result}</strong><br>${reason || "อนุญาตให้ผ่าน"}${permitNo ? `<br>Permit: ${permitNo}` : ""}`;
}

function companyOptions() {
  return state.companies.map((co) => `<option value="${co.id}">${co.name}</option>`).join("");
}

function riskOptions() {
  return Object.entries(riskLabels).map(([key, label]) => `<option value="${key}">${label}</option>`).join("");
}

function riskCheckboxes(name, checked) {
  return Object.entries(riskLabels).map(([key, label]) => `
    <label><input type="checkbox" name="${name}" value="${key}" ${checked.includes(key) ? "checked" : ""}>${label}</label>
  `).join("");
}

function renderWorkWorkerChoices() {
  const container = byId("workWorkerChoices");
  if (!container) return;
  const companyId = byId("workCompany").value;
  const people = state.workers.filter((w) => w.companyId === companyId);
  container.innerHTML = people.length ? people.map((p) => `<label><input type="checkbox" name="workers" value="${p.id}">${fullName(p)} ${badge(p.qualification)}</label>`).join("") : `<span class="muted">ยังไม่มีพนักงานในบริษัทนี้</span>`;
}

function actionButtons(items) {
  return `<div class="actions">${items.map(([action, id, label, klass]) => `<button class="${klass}" type="button" data-action="${action}" data-id="${id}">${label}</button>`).join("")}</div>`;
}

function table(headers, rows) {
  if (!rows.length) return emptyState();
  return `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function emptyState() {
  return byId("emptyStateTemplate").innerHTML;
}

function expiringItems() {
  const items = [];
  state.companies.forEach((co) => {
    const days = daysUntil(co.insuranceExpiry);
    if (days <= 30) items.push({ type: "Company Insurance", name: co.name, expiry: co.insuranceExpiry, days, status: co.status });
  });
  state.workers.forEach((p) => {
    [
      ["ID Document", p.idDocExpiry],
      ["Medical", p.medicalExpiry],
      ["Induction", p.inductionExpiry],
      ["License", p.licenseExpiry],
    ].forEach(([type, expiry]) => {
      const days = daysUntil(expiry);
      if (days <= 30) items.push({ type, name: fullName(p), expiry, days, status: p.qualification });
    });
  });
  state.cards.forEach((card) => {
    const days = daysUntil(card.expiryDate);
    if (days <= 30) items.push({ type: "Access Card", name: card.cardNo, expiry: card.expiryDate, days, status: card.status });
  });
  return items.sort((a, b) => a.days - b.days);
}

function renderExpiringTable() {
  return table(["ประเภท", "ชื่อ", "วันหมดอายุ", "เหลือ", "สถานะ"], expiringItems().map((item) => [
    item.type,
    item.name,
    item.expiry,
    `${item.days} วัน`,
    badge(item.status),
  ]));
}

function currentOnsite() {
  const latest = new Map();
  [...state.accessLogs].reverse().forEach((log) => {
    if (log.result !== "ALLOW") return;
    latest.set(log.workerId, log);
  });
  return [...latest.values()].filter((log) => log.scanType === "IN");
}

function drawQr(canvas, text) {
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#111827";
  const cells = 21;
  const cell = size / cells;
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  const finder = (x, y) => {
    ctx.fillRect(x * cell, y * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = "#fff";
    ctx.fillRect((x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = "#111827";
    ctx.fillRect((x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell);
  };
  finder(0, 0);
  finder(14, 0);
  finder(0, 14);
  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const inFinder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (inFinder) continue;
      const bit = ((hash + x * 17 + y * 29 + x * y) % 7) < 3;
      if (bit) ctx.fillRect(x * cell, y * cell, cell, cell);
    }
  }
}

function downloadFile(name, type, content) {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportJson() {
  downloadFile("csms-mvp-export.json", "application/json", JSON.stringify(state, null, 2));
  saveState("Export JSON", "All data");
}

function exportCsv() {
  const rows = [["code", "name", "company", "work_types", "qualification", "reasons"], ...state.workers.map((p) => [
    p.code,
    fullName(p),
    company(p.companyId)?.name || "",
    p.workTypes.map((t) => riskLabels[t]).join("; "),
    p.qualification,
    p.reasons.join("; "),
  ])];
  downloadFile("csms-workers.csv", "text/csv;charset=utf-8", rows.map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(",")).join("\n"));
  saveState("Export CSV", "Workers");
}

function setupPwaInstall() {
  let deferredPrompt = null;
  const installButton = byId("installAppBtn");
  const canUseServiceWorker = "serviceWorker" in navigator && location.protocol !== "file:";

  if (canUseServiceWorker) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      if (installButton) installButton.title = "Install requires localhost or HTTPS";
    });
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (installButton) installButton.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (installButton) installButton.hidden = true;
    saveState("Install app", "PWA shortcut created");
  });

  installButton?.addEventListener("click", async () => {
    if (!deferredPrompt) {
      alert("ถ้าเปิดผ่าน file:// ปุ่มติดตั้งบน Address Bar จะยังไม่แสดง กรุณารันผ่าน localhost หรือ HTTPS ก่อนติดตั้ง");
      return;
    }
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installButton.hidden = true;
  });
}

setup();
setupPwaInstall();
