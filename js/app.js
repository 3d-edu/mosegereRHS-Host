/* MOSEGERE RHS & HOSTELS — browser-only demonstration.
   Data is saved in localStorage on this device only. */
/* CHATBOT */

function toggleChat() {
   const chat = document.getElementById("chatWindow");
   chat.hidden = !chat.hidden;
}

function getBotReply(message) {
   const text = message.toLowerCase();

   if (/hello|hi|hey|good morning|good evening/.test(text)) {
      return "Hello! Welcome to Mosegere RHS & Hostels. How may I assist you?";
   }

   if (/location|where|direction|directions|kegogi/.test(text)) {
      return "Mosegere RHS & Hostels is located in Kegogi, Kenya.";
   }

   if (/rent|price|cost|charges|fee/.test(text)) {
      return "The indicative single-room rent is KSh 3,500 per month. Please contact management to confirm current rates.";
   }

   if (/deposit/.test(text)) {
      return "The previously listed indicative deposit is KSh 1,500. Confirm the current amount with management before paying.";
   }

   if (/available|vacancy|vacant|room/.test(text)) {
      return "Please contact management on 0706 407 311 to confirm current room availability.";
   }

   if (/book|booking|reserve/.test(text)) {
      return "You can enquire through our website or WhatsApp management on 0710 636 502.";
   }

   if (/contact|phone|call|whatsapp/.test(text)) {
      return "Call 0706 407 311 or WhatsApp 0710 636 502.";
   }

   if (/email/.test(text)) {
      return "You can email edujrnmic@gmail.com.";
   }

   if (/water|security|facility|facilities/.test(text)) {
      return "Please contact management for details about current facilities and arrangements.";
   }

   if (/payment|pay|mpesa/.test(text)) {
      return "Contact management directly for verified payment instructions. Do not send money to unverified numbers.";
   }

   if (/complaint|repair|maintenance|problem/.test(text)) {
      return "Please contact management directly on 0706 407 311 to report your concern.";
   }

   if (/thank/.test(text)) {
      return "You're welcome! Thank you for choosing Mosegere RHS & Hostels.";
   }

   return "Thank you for your question. Please contact our management on 0706 407 311 for assistance.";
}

document.getElementById("chatForm")
   ?.addEventListener("submit", event => {
      event.preventDefault();

      const input = document.getElementById("chatInput");
      const messages = document.getElementById("chatMessages");
      const message = input.value.trim();

      if (!message) return;

      const userMessage = document.createElement("p");
      userMessage.className = "user-message";
      userMessage.textContent = message;
      messages.appendChild(userMessage);

      const reply = document.createElement("p");
      reply.className = "bot-message";
      reply.textContent = getBotReply(message);
      messages.appendChild(reply);

      input.value = "";
      messages.scrollTop = messages.scrollHeight;
   });

/* SECURITY HELPER */

function escapeHTML(value) {
   return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
   })[character]);
}


const STORAGE_KEY = "mosegere_frontend_demo_v1";
const WHATSAPP_MAIN = "254710636502";
const MANAGER_USERNAME = "manager";
const MANAGER_PASSWORD = "demo123";
const roomPhotos = [
   "js/images/a1.jpg",
   "js/images/a2&a3.jpg",
   "js/images/a2&a3.jpg",
   "js/images/a4&a5.jpg",
   "js/images/view.jpg",
];
const defaultState = {
   rooms: [
      { code: "A1", type: "Single", rent: 3500, deposit: 1500, status: "unknown" },
      { code: "A2", type: "Single", rent: 3500, deposit: 1500, status: "unknown" },
      { code: "A3", type: "Single", rent: 3500, deposit: 1500, status: "unknown" },
      { code: "A4", type: "Single", rent: 3500, deposit: 1500, status: "unknown" },
      { code: "A5", type: "Single", rent: 3500, deposit: 1500, status: "unknown" }
   ],
   users: [], bookings: [], payments: [], complaints: [], announcements: [], media: [],
   settings: { dueDay: "5", reminderBefore: "3", remindersOn: true, reminderMessage: "Hi [Name], your rent of Ksh [Amount] for House [House] is due on [Due Date]. Please contact management to arrange payment." }
};
let state = loadState(), currentUser = null, activeType = "all";
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "Ksh " + Number(n || 0).toLocaleString("en-KE");
function loadState() { try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return saved ? { ...structuredClone(defaultState), ...saved, settings: { ...defaultState.settings, ...(saved.settings || {}) } } : structuredClone(defaultState) } catch { return structuredClone(defaultState) } }
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
function toast(message) { const el = $("#toast"); el.textContent = message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 3200) }
function openModal(id) { const m = $("#" + id); m.classList.add("open"); m.setAttribute("aria-hidden", "false") }
function closeModals() { $$(".modal").forEach(m => { m.classList.remove("open"); m.setAttribute("aria-hidden", "true") }) }
$$("[data-close]").forEach(x => x.addEventListener("click", closeModals));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModals() });
$$("[data-open]").forEach(b => b.addEventListener("click", () => openModal(b.dataset.open)));
$("#menuToggle").addEventListener("click", () => { const open = $("#mainNav").classList.toggle("open"); $("#menuToggle").setAttribute("aria-expanded", String(open)) });
$$(".main-nav a").forEach(a => a.addEventListener("click", () => { $("#mainNav").classList.remove("open"); $("#menuToggle").setAttribute("aria-expanded", "false") }));
$("#year").textContent = new Date().getFullYear();

function renderRooms() {
   const filter = $("#availabilityFilter").value;
   const list = state.rooms.filter(r => (activeType === "all" || r.type === activeType) && (filter === "all" || r.status === filter));
   $("#roomGrid").innerHTML = list.length ? list.map(r => {
      const i = Math.max(0, state.rooms.findIndex(x => x.code === r.code));
      const status = r.status === "vacant" ? "Vacant" : r.status === "occupied" ? "Occupied" : "Ask management";
      return `<article class="room-card"><div class="room-image" style="background-image:url('${roomPhotos[i % roomPhotos.length]}')"><span class="room-tag">ROOM ${esc(r.code)}</span></div><div class="room-content"><div class="room-top"><h3>${esc(r.code)}</h3><span class="room-status ${r.status === "occupied" ? "occupied" : ""}">${status}</span></div><p>${esc(r.type)} accommodation · Indicative rent ${money(r.rent)} / month · Deposit ${money(r.deposit)}.</p><button class="room-action" data-enquire="${esc(r.code)}">Enquire about this room ↗</button></div></article>`;
   }).join("") : '<p class="muted">No rooms match this filter.</p>';
   $$("[data-enquire]").forEach(b => b.addEventListener("click", () => { const room = b.dataset.enquire; $("#enquiryRoom").value = room; $("#enquiryMessage").value = `Hello, I would like to ask about room ${room}. Please confirm availability and current price.`; $("#contact").scrollIntoView({ behavior: "smooth" }); }));
}
$$(".filter").forEach(b => b.addEventListener("click", () => { $$(".filter").forEach(x => x.classList.toggle("active", x === b)); activeType = b.dataset.filter; renderRooms() }));
$("#availabilityFilter").addEventListener("change", renderRooms);

function renderPublic() {
   $("#announcementFeed").innerHTML = state.announcements.length ? [...state.announcements].reverse().map(a => `<div class="notice"><b>${esc(a.title)}</b><p>${esc(a.message)}</p></div>`).join("") : '<p class="muted">No announcements yet.</p>';
   $("#mediaFeed").innerHTML = state.media.length ? [...state.media].reverse().map(m => `<div class="media-entry">${m.kind === "video" ? `<video controls src="${m.data}"></video>` : `<img src="${m.data}" alt="Hostel update">`}<p>${esc(m.caption)}</p></div>`).join("") : '<p class="muted">No media has been posted yet.</p>';
}


$("#enquiryForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); const message = `Hello Mosegere RHS & Hostels %0AName: ${encodeURIComponent(d.name)}%0APhone: ${encodeURIComponent(d.phone)}%0ARoom: ${encodeURIComponent(d.room || "Not specified")}%0AMessage: ${encodeURIComponent(d.message)}`; window.open(`https://wa.me/${WHATSAPP_MAIN}?text=${message}`, "_blank", "noopener,noreferrer") });





$$("[data-tab]").forEach(b => b.addEventListener("click", () => switchAuth(b.dataset.tab)));
function switchAuth(tab) { $$("[data-tab]").forEach(b => b.classList.toggle("active", b.dataset.tab === tab)); $("#loginForm").classList.toggle("hidden", tab !== "login"); $("#registerForm").classList.toggle("hidden", tab !== "register"); $("#authHeading").textContent = tab === "login" ? "Sign in" : "Create demo account"; $("#authMessage").textContent = "Demo accounts are saved in this browser only." }
$("#registerForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); if (state.users.some(u => u.phone === d.phone)) { $("#authMessage").textContent = "That phone number already has a demo account."; return } const user = { id: Date.now(), name: d.name, phone: d.phone, password: d.password, role: "tenant", house: "" }; state.users.push(user); saveState(); currentUser = user; closeModals(); renderTenant(); openModal("tenantModal"); toast("Demo account created on this device.") });
$("#loginForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); if (d.identity === MANAGER_USERNAME && d.password === MANAGER_PASSWORD) { currentUser = { name: "Hostel Manager", role: "manager" }; closeModals(); renderManager(); openModal("managerModal"); return } const user = state.users.find(u => (u.phone === d.identity || u.name.toLowerCase() === d.identity.toLowerCase()) && u.password === d.password); if (!user) { $("#authMessage").textContent = "Login details not recognised in this browser demo."; return } currentUser = user; closeModals(); renderTenant(); openModal("tenantModal") });

function renderTenant() {
   const user = currentUser; if (!user) return;
   const myBookings = state.bookings.filter(b => b.userId === user.id), myPayments = state.payments.filter(p => p.userId === user.id), myComplaints = state.complaints.filter(c => c.userId === user.id);
   const room = state.rooms.find(r => r.code === user.house);
   $("#tenantDashboard").innerHTML = `<p class="muted">Welcome, <b>${esc(user.name)}</b> · ${esc(user.phone)}</p>
 <div class="dash-card"><h3>My accommodation</h3><p>${room ? `House <b>${esc(room.code)}</b> · Rent ${money(room.rent)} per month` : "No room assigned yet. You can request one below."}</p>${myBookings.map(b => `<div class="dash-row"><b>Request: ${esc(b.room)}</b><span>${esc(b.status)}</span></div>`).join("")}</div>
 <div class="dash-card"><h3>Request a room</h3><form id="bookingForm" class="dash-form"><select name="room" required><option value="">Select room</option>${state.rooms.filter(r => r.status !== "occupied").map(r => `<option>${esc(r.code)}</option>`).join("")}</select><input name="note" placeholder="Optional note"><button class="button span-two">Send booking request</button></form></div>
 <div class="dash-card"><h3>Payment record (demo only)</h3><p class="muted">This only saves a note in this browser. It does not send an M-PESA STK Push or verify a real payment.</p><form id="paymentForm" class="dash-form"><input name="amount" type="number" min="1" placeholder="Amount (Ksh)" required><select name="type"><option>Rent</option><option>Deposit</option><option>Other</option></select><input name="reference" class="span-two" placeholder="M-PESA reference (optional)"><button class="button span-two">Save demo payment record</button></form>${myPayments.map(p => `<div class="dash-row"><b>${money(p.amount)} · ${esc(p.type)}</b><span>${esc(p.status)}</span></div>`).join("")}</div>
 <div class="dash-card"><h3>Submit a complaint</h3><form id="complaintForm" class="dash-form"><select name="category"><option>No Water</option><option>No Power / Token</option><option>Wi-Fi Not Working</option><option>Toilet / Bathroom</option><option>Security Issue</option><option>Other</option></select><textarea name="message" class="span-two" placeholder="Describe the issue" required></textarea><button class="button span-two">Save complaint</button></form>${myComplaints.map(c => `<div class="dash-row"><b>${esc(c.category)}</b><span>${esc(c.status)}</span><p>${esc(c.message)}</p></div>`).join("")}</div><button class="button" id="tenantLogout">Sign out</button>`;
   $("#bookingForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); state.bookings.push({ id: Date.now(), userId: user.id, name: user.name, phone: user.phone, room: d.room, note: d.note, status: "Pending" }); saveState(); toast("Booking request saved in this browser."); renderTenant(); });
   $("#paymentForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); state.payments.push({ id: Date.now(), userId: user.id, name: user.name, amount: Number(d.amount), type: d.type, reference: d.reference, status: "Awaiting manager review (demo)" }); saveState(); toast("Demo payment record saved."); renderTenant() });
   $("#complaintForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); state.complaints.push({ id: Date.now(), userId: user.id, name: user.name, category: d.category, message: d.message, status: "Open" }); saveState(); toast("Complaint saved in this browser."); renderTenant() });
   $("#tenantLogout").addEventListener("click", () => { currentUser = null; closeModals(); toast("Signed out.") });
}
function renderManager() {
   const occupied = state.rooms.filter(r => r.status === "occupied").length, vacant = state.rooms.filter(r => r.status === "vacant").length;
   const income = state.payments.reduce((n, p) => n + (p.status === "Verified" ? p.amount : 0), 0);
   $("#managerDashboard").innerHTML = `<div class="dash-grid"><div class="stat"><b>${state.rooms.length}</b><span>Listed rooms</span></div><div class="stat"><b>${vacant}</b><span>Marked vacant</span></div><div class="stat"><b>${occupied}</b><span>Marked occupied</span></div></div>
 <div class="dash-card"><h3>Manage rooms</h3>${state.rooms.map(r => `<div class="dash-row"><b>${esc(r.code)} · ${esc(r.type)}</b><span>${money(r.rent)} / month</span><select data-room-status="${esc(r.code)}"><option value="unknown" ${r.status === "unknown" ? "selected" : ""}>Confirm status</option><option value="vacant" ${r.status === "vacant" ? "selected" : ""}>Vacant</option><option value="occupied" ${r.status === "occupied" ? "selected" : ""}>Occupied</option></select><button data-remove-room="${esc(r.code)}">Remove</button></div>`).join("")}<form id="addRoomForm" class="dash-form"><input name="code" placeholder="New room code e.g. B1" required><select name="type"><option>Single</option><option>Self</option><option>Bedroom</option></select><input name="rent" type="number" min="0" placeholder="Monthly rent" value="3500" required><input name="deposit" type="number" min="0" placeholder="Deposit" value="1500" required><button class="button span-two">Add room</button></form></div>
 <div class="dash-card"><h3>Booking requests</h3>${state.bookings.length ? state.bookings.map(b => `<div class="dash-row"><b>${esc(b.name)} · ${esc(b.room)}</b><span>${esc(b.status)}</span><p>${esc(b.phone)} · ${esc(b.note)}</p><button data-booking="${b.id}" data-status="Approved">Approve</button><button data-booking="${b.id}" data-status="Rejected">Reject</button></div>`).join("") : '<p class="muted">No requests yet.</p>'}</div>
 <div class="dash-card"><h3>Payment records</h3><p class="muted">Verified demo records total: ${money(income)}. This is not a real payment ledger.</p>${state.payments.length ? state.payments.map(p => `<div class="dash-row"><b>${esc(p.name)} · ${money(p.amount)}</b><span>${esc(p.status)}</span><p>${esc(p.type)} · ${esc(p.reference)}</p><button data-payment="${p.id}" data-payment-status="Verified">Mark reviewed / verified</button></div>`).join("") : '<p class="muted">No payment records.</p>'}</div>
 <div class="dash-card"><h3>Post announcement</h3><form id="announcementForm" class="dash-form"><input name="title" class="span-two" placeholder="Announcement title" required><textarea name="message" class="span-two" placeholder="Announcement message" required></textarea><button class="button span-two">Publish on this browser</button></form></div>
 <div class="dash-card"><h3>Post photo or video</h3><form id="mediaForm" class="dash-form"><input type="file" name="file" class="span-two" accept="image/*,video/mp4,video/webm" required><input name="caption" class="span-two" placeholder="Caption"><button class="button span-two">Post media</button></form><p class="muted">Large media may exceed browser storage. Use compressed photos for this demo.</p></div>
 <div class="dash-card"><h3>Tenant complaints</h3>${state.complaints.length ? state.complaints.map(c => `<div class="dash-row"><b>${esc(c.name)} · ${esc(c.category)}</b><span>${esc(c.status)}</span><p>${esc(c.message)}</p><button data-complaint="${c.id}">Mark resolved</button></div>`).join("") : '<p class="muted">No complaints.</p>'}</div>
 <div class="dash-card"><h3>Rent reminder settings</h3><p class="muted">Browser-only reminder settings. No automatic messages are sent when this page is closed.</p><form id="reminderForm" class="dash-form"><select name="dueDay"><option value="1">Due on 1st</option><option value="5">Due on 5th</option><option value="10">Due on 10th</option><option value="15">Due on 15th</option></select><select name="reminderBefore"><option value="1" ${state.settings.reminderBefore === "1" ? "selected" : ""}>1 day before</option><option value="3" ${state.settings.reminderBefore === "3" ? "selected" : ""}>3 days before</option><option value="7" ${state.settings.reminderBefore === "7" ? "selected" : ""}>7 days before</option></select><textarea name="message" class="span-two">${esc(state.settings.reminderMessage)}</textarea><label class="span-two"><input type="checkbox" name="enabled" ${state.settings.remindersOn ? "checked" : ""}> Enable local reminder notice</label><button class="button span-two">Save reminder settings</button></form></div><button class="button" id="managerLogout">Sign out</button>`;
   $$("[data-room-status]").forEach(sel => sel.addEventListener("change", () => { const r = state.rooms.find(x => x.code === sel.dataset.roomStatus); if (r) r.status = sel.value; saveState(); renderRooms(); renderManager() }));
   $$("[data-remove-room]").forEach(b => b.addEventListener("click", () => { state.rooms = state.rooms.filter(r => r.code !== b.dataset.removeRoom); saveState(); renderRooms(); renderManager(); toast("Room removed from this browser.") }));
   $("#addRoomForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); const code = d.code.trim().toUpperCase(); if (state.rooms.some(r => r.code === code)) { toast("That room code already exists."); return } state.rooms.push({ code, type: d.type, rent: Number(d.rent), deposit: Number(d.deposit), status: "unknown" }); saveState(); renderRooms(); renderManager(); toast("Room added.") });
   $$("[data-booking]").forEach(b => b.addEventListener("click", () => { const item = state.bookings.find(x => x.id === Number(b.dataset.booking)); if (item) { item.status = b.dataset.status; if (item.status === "Approved") { const user = state.users.find(u => u.id === item.userId); const room = state.rooms.find(r => r.code === item.room); if (room) room.status = "occupied"; if (user) user.house = item.room } saveState(); renderRooms(); renderManager() } }));
   $$("[data-payment]").forEach(b => b.addEventListener("click", () => { const p = state.payments.find(x => x.id === Number(b.dataset.payment)); if (p) { p.status = "Verified"; saveState(); renderManager() } }));
   $$("[data-complaint]").forEach(b => b.addEventListener("click", () => { const c = state.complaints.find(x => x.id === Number(b.dataset.complaint)); if (c) c.status = "Resolved"; saveState(); renderManager() }));
   $("#announcementForm").addEventListener("submit", e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); state.announcements.push({ title: d.title, message: d.message }); saveState(); renderPublic(); renderManager(); toast("Announcement published locally.") });
   $("#mediaForm").addEventListener("submit", e => {
      e.preventDefault();
      const form = e.currentTarget;
      const file = form.elements.file.files[0];
      if (!file) return;
      if (file.size > 1_500_000) {
         toast("Please choose media under 1.5 MB for browser storage.");
         return;
      }
      const caption = form.elements.caption.value;
      const reader = new FileReader();
      reader.onload = () => {
         state.media.push({
            kind: file.type.startsWith("video") ? "video" : "image",
            data: reader.result,
            caption
         });
         try {
            saveState();
            renderPublic();
            renderManager();
            toast("Media posted on this browser.");
         } catch {
            state.media.pop();
            toast("Browser storage is full. Remove some media and try again.");
         }
      };
      reader.readAsDataURL(file);
   });
   $("#reminderForm").addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      state.settings.dueDay = d.get("dueDay");
      state.settings.reminderBefore = d.get("reminderBefore");
      state.settings.reminderMessage = d.get("message");
      state.settings.remindersOn = d.get("enabled") === "on";
      saveState();
      toast("Reminder settings saved locally.");
   });
   $("#managerLogout").addEventListener("click", () => { currentUser = null; closeModals(); toast("Signed out.") });
}
function init() { renderRooms(); renderPublic() }
init();
