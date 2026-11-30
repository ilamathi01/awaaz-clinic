import "./style.css";

const clinics = [
  { id: 1, doctor: "Dr. Meera Raman", specialty: "General Physician", clinic: "Green Care Clinic", area: "Tambaram", address: "West Tambaram, Chennai", slots: ["09:30 AM", "10:15 AM", "11:00 AM"], fee: 300 },
  { id: 2, doctor: "Dr. Arjun Kumar", specialty: "General Physician", clinic: "People's Health Centre", area: "Chromepet", address: "Chromepet, Chennai", slots: ["10:00 AM", "11:30 AM", "05:00 PM"], fee: 250 },
  { id: 3, doctor: "Dr. Kavitha S", specialty: "Pediatrician", clinic: "Little Steps Clinic", area: "Tambaram", address: "Selaiyur, Chennai", slots: ["09:00 AM", "12:00 PM", "04:30 PM"], fee: 400 },
  { id: 4, doctor: "Dr. Nikhil Rao", specialty: "Dermatologist", clinic: "Skin & Wellness", area: "Velachery", address: "Velachery, Chennai", slots: ["10:30 AM", "01:00 PM", "06:00 PM"], fee: 500 },
  { id: 5, doctor: "Dr. Farah Ahmed", specialty: "General Physician", clinic: "City Family Clinic", area: "Pallavaram", address: "Pallavaram, Chennai", slots: ["09:45 AM", "12:15 PM", "03:30 PM"], fee: 350 },
  { id: 6, doctor: "Dr. Suresh Babu", specialty: "ENT", clinic: "Ear Nose Throat Care", area: "Guindy", address: "Guindy, Chennai", slots: ["10:00 AM", "02:00 PM", "05:30 PM"], fee: 450 }
];

const copy = {
  en: {
    title: "Awaaz Clinic", subtitle: "Book a doctor appointment by speaking",
    language: "Choose your language", greeting: "Hello! I can help you find and book a doctor.",
    prompt: "Tell me what kind of doctor you need and your area.",
    placeholder: "Example: General physician near Tambaram tomorrow morning",
    listen: "Speak", stop: "Stop listening", search: "Find appointments",
    results: "Available appointments", choose: "Choose a slot", confirm: "Confirm booking",
    confirmation: "Appointment confirmed", reset: "Start over",
    noise: "I couldn't hear that clearly. Please say it again or type your request.",
    noresults: "No matching doctors found. Try another specialty or nearby area.",
    fallback: "Voice input isn't supported in this browser. Please type your request.",
    date: "Requested date", area: "Area", doctor: "Doctor", clinic: "Clinic",
    fee: "Consultation fee", slot: "Time", select: "Select this doctor",
    selected: "You selected", confirmText: "Please confirm the doctor, clinic, date and time.",
    success: "Your demo appointment is confirmed. This is not a real clinic booking.",
    reference: "Booking reference", disclaimer: "Demo only · Sample clinics and availability",
    try: "Try saying", tryText: "I need a general physician near Tambaram tomorrow morning",
    back: "Back to results", cancel: "Cancel", change: "Change",
    dateTomorrow: "Tomorrow", today: "Today", morning: "Morning",
    privacy: "Please do not enter private medical details."
  },
  ta: {
    title: "ஆவாஸ் கிளினிக்", subtitle: "பேசுவதன் மூலம் மருத்துவரை முன்பதிவு செய்யுங்கள்",
    language: "மொழியைத் தேர்ந்தெடுக்கவும்", greeting: "வணக்கம்! மருத்துவரைக் கண்டுபிடித்து முன்பதிவு செய்ய உதவுகிறேன்.",
    prompt: "எந்த மருத்துவர் வேண்டும், எந்தப் பகுதியில் தேட வேண்டும் என்று சொல்லுங்கள்.",
    placeholder: "உதாரணம்: நாளை காலை தாம்பரத்தில் பொது மருத்துவர்",
    listen: "பேசுங்கள்", stop: "கேட்பதை நிறுத்து", search: "மருத்துவர்களைத் தேடு",
    results: "கிடைக்கும் நேரங்கள்", choose: "நேரத்தைத் தேர்ந்தெடுக்கவும்", confirm: "முன்பதிவை உறுதிசெய்",
    confirmation: "முன்பதிவு உறுதி செய்யப்பட்டது", reset: "மீண்டும் தொடங்கு",
    noise: "தெளிவாகக் கேட்கவில்லை. மீண்டும் சொல்லுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.",
    noresults: "பொருத்தமான மருத்துவர் கிடைக்கவில்லை. வேறு பகுதி அல்லது மருத்துவரை முயற்சிக்கவும்.",
    fallback: "இந்த உலாவியில் குரல் உள்ளீடு இல்லை. உங்கள் கோரிக்கையை தட்டச்சு செய்யுங்கள்.",
    date: "தேதி", area: "பகுதி", doctor: "மருத்துவர்", clinic: "கிளினிக்",
    fee: "கட்டணம்", slot: "நேரம்", select: "இந்த மருத்துவரைத் தேர்ந்தெடு",
    selected: "நீங்கள் தேர்ந்தெடுத்தது", confirmText: "மருத்துவர், கிளினிக், தேதி, நேரத்தை உறுதிப்படுத்தவும்.",
    success: "டெமோ முன்பதிவு உறுதி செய்யப்பட்டது. இது உண்மையான கிளினிக் முன்பதிவு அல்ல.",
    reference: "முன்பதிவு எண்", disclaimer: "டெமோ மட்டும் · மாதிரி கிளினிக்குகள்",
    try: "இவ்வாறு சொல்லலாம்", tryText: "நாளை காலை தாம்பரத்தில் பொது மருத்துவர் வேண்டும்",
    back: "மீண்டும் பட்டியலுக்கு", cancel: "ரத்து", change: "மாற்று",
    dateTomorrow: "நாளை", today: "இன்று", morning: "காலை",
    privacy: "தனிப்பட்ட மருத்துவ விவரங்களை உள்ளிட வேண்டாம்."
  },
  hi: {
    title: "आवाज़ क्लिनिक", subtitle: "बोलकर डॉक्टर का अपॉइंटमेंट बुक करें",
    language: "अपनी भाषा चुनें", greeting: "नमस्ते! मैं डॉक्टर खोजने और अपॉइंटमेंट बुक करने में मदद कर सकता हूँ।",
    prompt: "बताइए किस डॉक्टर की ज़रूरत है और किस इलाके में खोजें।",
    placeholder: "उदाहरण: कल सुबह तांबरम के पास जनरल फिज़िशियन",
    listen: "बोलें", stop: "सुनना बंद करें", search: "अपॉइंटमेंट खोजें",
    results: "उपलब्ध अपॉइंटमेंट", choose: "समय चुनें", confirm: "बुकिंग की पुष्टि करें",
    confirmation: "अपॉइंटमेंट की पुष्टि", reset: "फिर से शुरू करें",
    noise: "आवाज़ साफ़ नहीं सुनाई दी। फिर बोलें या टाइप करें।",
    noresults: "डॉक्टर नहीं मिले। दूसरी विशेषज्ञता या इलाके को आज़माएँ।",
    fallback: "इस ब्राउज़र में आवाज़ उपलब्ध नहीं है। कृपया टाइप करें।",
    date: "तारीख", area: "इलाका", doctor: "डॉक्टर", clinic: "क्लिनिक",
    fee: "परामर्श शुल्क", slot: "समय", select: "इस डॉक्टर को चुनें",
    selected: "आपने चुना", confirmText: "डॉक्टर, क्लिनिक, तारीख और समय की पुष्टि करें।",
    success: "डेमो अपॉइंटमेंट की पुष्टि हुई। यह वास्तविक बुकिंग नहीं है।",
    reference: "बुकिंग संदर्भ", disclaimer: "केवल डेमो · नमूना क्लिनिक",
    try: "ऐसे बोलें", tryText: "कल सुबह तांबरम के पास जनरल फिज़िशियन चाहिए",
    back: "वापस जाएँ", cancel: "रद्द करें", change: "बदलें",
    dateTomorrow: "कल", today: "आज", morning: "सुबह",
    privacy: "कृपया निजी चिकित्सा जानकारी न डालें।"
  }
};

const state = {
  language: "en",
  request: "",
  area: "",
  specialty: "General Physician",
  date: "",
  matches: [],
  selected: null,
  selectedSlot: "",
  booking: null,
  listening: false,
  step: "home"
};

const app = document.querySelector("#app");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

function t(key) {
  return copy[state.language][key] || copy.en[key] || key;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function languageCode() {
  return { en: "en-IN", ta: "ta-IN", hi: "hi-IN" }[state.language];
}

function speak(message) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = languageCode();
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function parseRequest(raw) {
  const normalized = raw.toLowerCase();
  const areaTerms = ["tambaram", "chromepet", "velachery", "pallavaram", "guindy", "சென்னை", "தாம்பரம்"];
  const area = areaTerms.find((term) => normalized.includes(term)) || "";
  let specialty = "General Physician";
  if (/child|pediatric|paediatric|குழந்தை|बच्चे/.test(normalized)) specialty = "Pediatrician";
  if (/skin|dermat|தோல்|त्वचा/.test(normalized)) specialty = "Dermatologist";
  if (/ear|nose|throat|ent|காது|नाक/.test(normalized)) specialty = "ENT";
  const date = /tomorrow|நாளை|कल/.test(normalized) ? "Tomorrow" :
    /today|இன்று|आज/.test(normalized) ? "Today" : "Next available";
  return { area, specialty, date };
}

function findClinics(raw) {
  const parsed = parseRequest(raw);
  state.area = parsed.area;
  state.specialty = parsed.specialty;
  state.date = parsed.date;
  state.matches = clinics.filter((clinic) => {
    const specialtyMatch = clinic.specialty === parsed.specialty;
    const areaMatch = !parsed.area || clinic.area.toLowerCase().includes(parsed.area.toLowerCase()) ||
      parsed.area.includes("தாம்பரம்") && clinic.area === "Tambaram";
    return specialtyMatch && areaMatch;
  });
  if (!state.matches.length && parsed.area) {
    state.matches = clinics.filter((clinic) => clinic.specialty === parsed.specialty);
  }
  state.step = "results";
  render();
  if (state.matches.length) {
    speak(`${t("results")}. ${state.matches.length} ${state.language === "en" ? "options found" : ""}`);
  } else {
    speak(t("noresults"));
  }
}

function renderHeader() {
  return `
    <header class="topbar">
      <div class="brand-mark" aria-hidden="true">A</div>
      <div class="brand-copy"><strong>${t("title")}</strong><span>${t("subtitle")}</span></div>
      <label class="language-picker">
        <span class="sr-only">${t("language")}</span>
        <select id="language">
          <option value="en" ${state.language === "en" ? "selected" : ""}>English</option>
          <option value="ta" ${state.language === "ta" ? "selected" : ""}>தமிழ்</option>
          <option value="hi" ${state.language === "hi" ? "selected" : ""}>हिन्दी</option>
        </select>
      </label>
    </header>`;
}

function renderHome() {
  return `
    <section class="hero">
      <div class="eyebrow">VOICE-FIRST HEALTHCARE ACCESS</div>
      <h1>${t("greeting")}</h1>
      <p>${t("prompt")}</p>
      <div class="voice-panel">
        <button class="mic-button ${state.listening ? "active" : ""}" id="mic" aria-label="${t("listen")}">
          <span class="mic-icon">🎙</span><span>${state.listening ? t("stop") : t("listen")}</span>
        </button>
        <div class="listening-status" aria-live="polite">${state.listening ? "Listening…" : "Ready to listen"}</div>
      </div>
      <label class="request-label" for="request">${t("prompt")}</label>
      <textarea id="request" rows="3" placeholder="${t("placeholder")}">${escapeHtml(state.request)}</textarea>
      <button class="primary-button" id="search">${t("search")} <span aria-hidden="true">→</span></button>
      <div class="example"><strong>${t("try")}:</strong> ${t("tryText")} <button id="example" class="text-button">Use example</button></div>
      <p class="privacy-note">${t("privacy")}</p>
    </section>`;
}

function renderClinic(clinic) {
  return `
    <article class="clinic-card">
      <div class="doctor-avatar">${escapeHtml(clinic.doctor.split(" ").slice(1).map((x) => x[0]).join("").slice(0,2))}</div>
      <div class="clinic-info">
        <h3>${escapeHtml(clinic.doctor)}</h3>
        <p class="specialty">${escapeHtml(clinic.specialty)}</p>
        <p><strong>${escapeHtml(clinic.clinic)}</strong></p>
        <p class="location">${escapeHtml(clinic.address)}</p>
        <p class="fee">₹${clinic.fee} · ${t("fee")}</p>
        <div class="slot-list">
          ${clinic.slots.map((slot) => `<button class="slot-button" data-clinic="${clinic.id}" data-slot="${escapeHtml(slot)}">${escapeHtml(slot)}</button>`).join("")}
        </div>
      </div>
    </article>`;
}

function renderResults() {
  return `
    <section class="results-section">
      <button class="back-button" id="back">← ${t("back")}</button>
      <div class="section-heading"><div><div class="eyebrow">${t("area")}: ${escapeHtml(state.area || "Chennai")}</div><h1>${t("results")}</h1></div><span class="result-count">${state.matches.length}</span></div>
      ${state.matches.length ? state.matches.map(renderClinic).join("") : `<div class="empty-state">${t("noresults")}</div>`}
      <div class="demo-label">${t("disclaimer")}</div>
    </section>`;
}

function renderConfirm() {
  const clinic = state.selected;
  if (!clinic) return renderResults();
  return `
    <section class="confirm-section">
      <button class="back-button" id="back">← ${t("back")}</button>
      <div class="confirm-icon">✓</div>
      <div class="eyebrow">${t("selected")}</div>
      <h1>${t("confirm")}</h1>
      <p>${t("confirmText")}</p>
      <div class="summary-card">
        <h3>${escapeHtml(clinic.doctor)}</h3>
        <p>${escapeHtml(clinic.specialty)}</p>
        <div class="summary-row"><span>${t("clinic")}</span><strong>${escapeHtml(clinic.clinic)}</strong></div>
        <div class="summary-row"><span>${t("area")}</span><strong>${escapeHtml(clinic.address)}</strong></div>
        <div class="summary-row"><span>${t("date")}</span><strong>${escapeHtml(state.date)}</strong></div>
        <div class="summary-row"><span>${t("slot")}</span><strong>${escapeHtml(state.selectedSlot)}</strong></div>
        <div class="summary-row"><span>${t("fee")}</span><strong>₹${clinic.fee}</strong></div>
      </div>
      <button class="primary-button" id="confirm">${t("confirm")} →</button>
      <button class="secondary-button" id="cancel">${t("cancel")}</button>
    </section>`;
}

function renderSuccess() {
  return `
    <section class="success-section">
      <div class="success-mark">✓</div>
      <h1>${t("confirmation")}</h1>
      <p>${t("success")}</p>
      <div class="reference-card"><span>${t("reference")}</span><strong>${escapeHtml(state.booking.reference)}</strong></div>
      <div class="summary-card">
        <h3>${escapeHtml(state.booking.doctor)}</h3>
        <p>${escapeHtml(state.booking.clinic)}</p>
        <div class="summary-row"><span>${t("date")}</span><strong>${escapeHtml(state.booking.date)}</strong></div>
        <div class="summary-row"><span>${t("slot")}</span><strong>${escapeHtml(state.booking.slot)}</strong></div>
      </div>
      <button class="primary-button" id="reset">${t("reset")}</button>
    </section>`;
}

function render() {
  const body = state.step === "home" ? renderHome() :
    state.step === "results" ? renderResults() :
    state.step === "confirm" ? renderConfirm() : renderSuccess();
  app.innerHTML = `<div class="app-shell">${renderHeader()}<main>${body}</main><footer>Accessible booking prototype · Not medical advice</footer></div>`;
  bindEvents();
}

function bindEvents() {
  document.querySelector("#language")?.addEventListener("change", (event) => {
    state.language = event.target.value;
    render();
  });
  document.querySelector("#request")?.addEventListener("input", (event) => {
    state.request = event.target.value;
  });
  document.querySelector("#search")?.addEventListener("click", () => {
    const request = document.querySelector("#request").value.trim();
    if (!request) {
      speak(t("noise"));
      document.querySelector("#request").focus();
      return;
    }
    state.request = request;
    findClinics(request);
  });
  document.querySelector("#example")?.addEventListener("click", () => {
    state.request = state.language === "ta" ? "நாளை காலை தாம்பரத்தில் பொது மருத்துவர் வேண்டும்" :
      state.language === "hi" ? "कल सुबह तांबरम के पास जनरल फिज़िशियन चाहिए" :
      "I need a general physician near Tambaram tomorrow morning";
    render();
    document.querySelector("#request")?.focus();
  });
  document.querySelector("#mic")?.addEventListener("click", toggleListening);
  document.querySelector("#back")?.addEventListener("click", () => {
    state.step = state.step === "confirm" ? "results" : "home";
    render();
  });
  document.querySelectorAll(".slot-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.selected = clinics.find((clinic) => clinic.id === Number(button.dataset.clinic));
      state.selectedSlot = button.dataset.slot;
      state.step = "confirm";
      render();
      speak(t("confirmText"));
    });
  });
  document.querySelector("#confirm")?.addEventListener("click", () => {
    if (!state.selected || !state.selectedSlot) return;
    state.booking = {
      reference: `AWZ-${Math.random().toString(36).slice(2,8).toUpperCase()}`,
      doctor: state.selected.doctor,
      clinic: state.selected.clinic,
      date: state.date,
      slot: state.selectedSlot
    };
    state.step = "success";
    render();
    speak(t("success"));
  });
  document.querySelector("#cancel")?.addEventListener("click", () => {
    state.selected = null;
    state.selectedSlot = "";
    state.step = "results";
    render();
  });
  document.querySelector("#reset")?.addEventListener("click", resetFlow);
}

function toggleListening() {
  if (!SpeechRecognition) {
    speak(t("fallback"));
    alert(t("fallback"));
    return;
  }
  if (state.listening && recognition) {
    recognition.stop();
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = languageCode();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  state.listening = true;
  render();
  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim();
    if (!transcript) {
      speak(t("noise"));
      return;
    }
    state.request = transcript;
    state.listening = false;
    render();
    speak(transcript);
  };
  recognition.onerror = () => {
    state.listening = false;
    render();
    speak(t("noise"));
  };
  recognition.onend = () => {
    state.listening = false;
    document.querySelector("#mic")?.classList.remove("active");
  };
  recognition.start();
}

function resetFlow() {
  state.request = "";
  state.area = "";
  state.specialty = "General Physician";
  state.date = "";
  state.matches = [];
  state.selected = null;
  state.selectedSlot = "";
  state.booking = null;
  state.step = "home";
  render();
  speak(t("greeting"));
}

render();
