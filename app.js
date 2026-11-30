const STORAGE_KEY = "voice_khata_state_v14";

const STRINGS = {
  "hi-IN": {
    badgeReady: "● तैयार",
    badgeSpeaking: "● बोल रहा है",
    badgeLive: "● सुन रहा है",
    handsFreeOn: "हैंड्स-फ़्री: चालू",
    handsFreeOff: "हैंड्स-फ़्री: बंद",
    undoBtn: "Undo",
    deleteBtn: "हटाएं",
    totalCredit: "कुल उधार",
    totalPayment: "कुल भुगतान",
    netPending: "शुद्ध हिसाब",
    customers: "ग्राहक",
    statusReady: "माइक दबाएं और बोलें",
    statusSpeaking: "जवाब बोल रहा है...",
    statusListening: "बोलना शुरू करें...",
    statusProcessing: "समझ रहा है...",
    statusNoMatch: "आवाज़ साफ़ नहीं आई, दोबारा बोलें",
    transcriptDefault: "नाम, उधार या भुगतान, और रकम बोलकर बताएं।",
    heardPrefix: "सुना गया: ",
    micTap: "बोलने के लिए दबाएं",
    micStop: "सुन रहा है... रोकने के लिए दबाएं",
    replyHeader: "वॉइस खाता जवाब",
    replayBtn: "🔊 Replay",
    defaultReply: "वॉइस खाता तैयार है। नाम, उधार या भुगतान, और रकम बोलें।",
    customerListTitle: "ग्राहक खाता बकाया",
    entryListTitle: "हाल की एंट्री",
    noCustomers: "अभी कोई खाता नहीं बना है।",
    noEntries: "अभी कोई एंट्री दर्ज नहीं हुई है।",
    tagCredit: "उधार",
    tagPayment: "भुगतान",
    savedKhata: "खाता दर्ज",
    askSamePerson: (existing, type, amt) => {
      const detail = type && amt ? ` कि ${existing} ने ${amt} रुपये ${type === "credit" ? "उधार लिए हैं" : "भुगतान किए हैं"}?` : "";
      return `${existing} नाम का खाता पहले से है। क्या यह वही पुराना व्यक्ति है या नया व्यक्ति?${detail}`;
    },
    askBoth: (name) => `${name} के लिए बताएं: उधार लिया है या भुगतान किया है, और कितने रुपये?`,
    askTypeOnly: (name, amt) => `${name} के ${amt} रुपये उधार हैं या भुगतान आया है?`,
    askAmountOnly: (name, type) => `${name} के लिए कितने रुपये ${type === "credit" ? "उधार" : "भुगतान"} लिखना है?`,
    askItems: (name) => `${name} ने क्या सामान लिया है?`,
    savedMsg: (name, type, amt, note, bal, dateStr, timeStr) => {
      const itemPart = note ? ` (${note})` : "";
      const absBal = Math.abs(bal);
      const balLabel = bal >= 0 ? `बकाया ${absBal} रुपये हैं` : `अग्रिम जमा ${absBal} रुपये हैं`;
      return `${name} के खाते में ${amt} रुपये${itemPart} ${type === "credit" ? "उधार" : "भुगतान"} ${dateStr} को ${timeStr} पर दर्ज किया गया है। अब ${balLabel}।`;
    },
    splitSavedMsg: (name, creditAmt, payAmt, note, bal, dateStr, timeStr) => {
      const itemPart = note ? ` (${note})` : "";
      const absBal = Math.abs(bal);
      const balLabel = bal >= 0 ? `बकाया ${absBal} रुपये हैं` : `अग्रिम जमा ${absBal} रुपये हैं`;
      return `${name} के लिए${itemPart} ${payAmt} रुपये भुगतान और ${creditAmt} रुपये उधार ${dateStr} को ${timeStr} पर दर्ज किया गया है। अब ${balLabel}।`;
    },
    pausedMsg: "हैंड्स-फ़्री मोड रोक दिया गया है।",
    nothingUndo: "Undo करने के लिए कोई एंट्री नहीं है।",
    undidMsg: (name, amt) => `${name} की ${amt} रुपये की आख़िरी एंट्री हटा दी गई है।`,
    deletedEntryMsg: (name, amt) => `${name} की ${amt} रुपये की एंट्री हटा दी गई है।`,
    deletedCustomerMsg: (name) => `${name} का खाता हटा दिया गया है।`
  },
  "en-IN": {
    badgeReady: "● READY",
    badgeSpeaking: "● SPEAKING",
    badgeLive: "● LISTENING",
    handsFreeOn: "Hands-Free: ON",
    handsFreeOff: "Hands-Free: OFF",
    undoBtn: "Undo",
    deleteBtn: "Delete",
    totalCredit: "Total Credit",
    totalPayment: "Total Paid",
    netPending: "Net Balance",
    customers: "Customers",
    statusReady: "Tap Mic & Speak",
    statusSpeaking: "Speaking reply...",
    statusListening: "Listening now...",
    statusProcessing: "Understanding...",
    statusNoMatch: "Could not hear clearly, try again",
    transcriptDefault: "Say who it is, credit or payment, and the amount.",
    heardPrefix: "Heard: ",
    micTap: "TAP TO SPEAK",
    micStop: "LISTENING... TAP TO STOP",
    replyHeader: "VOICE KHATA REPLY",
    replayBtn: "🔊 Replay",
    defaultReply: "Voice Khata ready. Speak customer name, credit or payment, and amount.",
    customerListTitle: "Customer Balances",
    entryListTitle: "Recent Entries",
    noCustomers: "No customers added yet.",
    noEntries: "No entries recorded yet.",
    tagCredit: "CREDIT",
    tagPayment: "PAYMENT",
    savedKhata: "Saved Khata",
    askSamePerson: (existing, type, amt) => {
      const detail = type && amt ? ` that ${existing} had ${amt} rupees ${type === "credit" ? "credit" : "payment"}?` : "";
      return `A khata for ${existing} already exists. Is this the same old person or a new person?${detail}`;
    },
    askBoth: (name) => `For ${name}, is this credit or payment, and how much?`,
    askTypeOnly: (name, amt) => `For ${name}, is ${amt} rupees credit or payment?`,
    askAmountOnly: (name, type) => `How much ${type === "credit" ? "credit" : "payment"} for ${name}?`,
    askItems: (name) => `What items did ${name} take?`,
    savedMsg: (name, type, amt, note, bal, dateStr, timeStr) => {
      const itemPart = note ? ` for ${note}` : "";
      const absBal = Math.abs(bal);
      const balLabel = bal >= 0 ? `due is ${absBal} rupees` : `advance credit is ${absBal} rupees`;
      return `Recorded ${amt} rupees ${type === "credit" ? "credit" : "payment"}${itemPart} for ${name} on ${dateStr} at ${timeStr}. Current ${balLabel}.`;
    },
    splitSavedMsg: (name, creditAmt, payAmt, note, bal, dateStr, timeStr) => {
      const itemPart = note ? ` for ${note}` : "";
      const absBal = Math.abs(bal);
      const balLabel = bal >= 0 ? `due is ${absBal} rupees` : `advance credit is ${absBal} rupees`;
      return `Recorded ${payAmt} rupees payment and ${creditAmt} rupees credit${itemPart} for ${name} on ${dateStr} at ${timeStr}. Current ${balLabel}.`;
    },
    pausedMsg: "Hands-free mode paused.",
    nothingUndo: "Nothing to undo.",
    undidMsg: (name, amt) => `Undid last entry of ${amt} rupees for ${name}.`,
    deletedEntryMsg: (name, amt) => `Deleted entry of ${amt} rupees for ${name}.`,
    deletedCustomerMsg: (name) => `Deleted khata for ${name}.`
  }
};

const defaultState = {
  lang: "hi-IN",
  customers: {},
  entries: [],
  lastCustomer: "",
  lastReply: ""
};

let state = loadState();
let recognition = null;
let isListening = false;
let isSpeaking = false;
let handsFreeEnabled = true;
let restartTimer = null;

let dialogState = {
  step: "IDLE",
  candidateName: "",
  existingKey: "",
  type: "",
  amount: null,
  splitCredit: null,
  splitPayment: null,
  note: ""
};

const soundboxDevice = document.querySelector(".soundbox-device");
const statusBadge = document.getElementById("statusBadge");
const langBadge = document.getElementById("langBadge");
const langSelect = document.getElementById("langSelect");
const handsFreeBtn = document.getElementById("handsFreeBtn");
const undoBtn = document.getElementById("undoBtn");
const micBtn = document.getElementById("micBtn");
const micLabel = document.getElementById("micLabel");
const statusText = document.getElementById("statusText");
const transcriptText = document.getElementById("transcriptText");
const replyText = document.getElementById("replyText");
const replayBtn = document.getElementById("replayBtn");
const customerListEl = document.getElementById("customerList");
const entryListEl = document.getElementById("entryList");

function dict() {
  return STRINGS[langSelect.value] || STRINGS["hi-IN"];
}

function getDateTimeParts() {
  const now = new Date();
  const locale = langSelect.value || "hi-IN";
  const dateStr = now.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  const timeStr = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  return { dateStr, timeStr };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  state.lang = langSelect.value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function recalculateCustomers() {
  const rebuilt = {};
  for (const existingName of Object.keys(state.customers)) {
    rebuilt[existingName] = 0;
  }
  for (let i = state.entries.length - 1; i >= 0; i--) {
    const e = state.entries[i];
    if (!(e.customer in rebuilt)) rebuilt[e.customer] = 0;
    rebuilt[e.customer] += e.type === "credit" ? e.amount : -e.amount;
  }
  for (const name of Object.keys(rebuilt)) {
    if (rebuilt[name] === 0 && !state.entries.some(e => e.customer === name)) {
      delete rebuilt[name];
    }
  }
  state.customers = rebuilt;
}

function deleteEntryById(entryId) {
  const d = dict();
  const idx = state.entries.findIndex(e => String(e.id) === String(entryId));
  if (idx === -1) return;
  const [removed] = state.entries.splice(idx, 1);
  recalculateCustomers();
  if (state.lastCustomer === removed.customer && !(removed.customer in state.customers)) {
    state.lastCustomer = state.entries[0]?.customer || "";
  }
  saveState();
  render();
  speak(d.deletedEntryMsg(removed.customer, removed.amount), false);
}

function deleteCustomerByName(customerName) {
  const d = dict();
  if (!(customerName in state.customers) && !state.entries.some(e => e.customer === customerName)) return;
  delete state.customers[customerName];
  state.entries = state.entries.filter(e => e.customer !== customerName);
  if (state.lastCustomer === customerName) {
    state.lastCustomer = state.entries[0]?.customer || "";
  }
  saveState();
  render();
  speak(d.deletedCustomerMsg(customerName), false);
}

customerListEl.addEventListener("click", event => {
  const btn = event.target.closest("[data-delete-customer]");
  if (!btn) return;
  const name = decodeURIComponent(btn.getAttribute("data-delete-customer") || "");
  if (name) deleteCustomerByName(name);
});

entryListEl.addEventListener("click", event => {
  const btn = event.target.closest("[data-delete-entry]");
  if (!btn) return;
  const entryId = btn.getAttribute("data-delete-entry");
  if (entryId) deleteEntryById(entryId);
});

function clearRestartTimer() {
  if (restartTimer) {
    clearTimeout(restartTimer);
    restartTimer = null;
  }
}

function setSpeakingState(speaking) {
  isSpeaking = speaking;
  soundboxDevice.classList.toggle("active", speaking || isListening);
  const d = dict();

  if (speaking) {
    clearRestartTimer();
    if (isListening && recognition) {
      try { recognition.stop(); } catch {}
    }
    statusBadge.textContent = d.badgeSpeaking;
    statusBadge.classList.add("live");
    statusText.textContent = d.statusSpeaking;
  } else if (!isListening) {
    statusBadge.textContent = d.badgeReady;
    statusBadge.classList.remove("live");
    if (statusText.textContent === d.statusSpeaking) {
      statusText.textContent = d.statusReady;
    }
  }
}

function startMicWhenIdle() {
  clearRestartTimer();
  if (!handsFreeEnabled || isListening || isSpeaking) return;
  if (!recognition) setupSpeechRecognition();
  if (!recognition) return;

  restartTimer = setTimeout(() => {
    if (!handsFreeEnabled || isListening || isSpeaking) return;
    try {
      recognition.lang = langSelect.value;
      recognition.start();
    } catch {}
  }, 450);
}

function speak(message, autoListenAfter = true) {
  state.lastReply = message;
  replyText.textContent = message;
  saveState();

  if (!("speechSynthesis" in window)) {
    setSpeakingState(false);
    if (autoListenAfter && handsFreeEnabled) startMicWhenIdle();
    return;
  }

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(message);
  utter.lang = langSelect.value;
  setSpeakingState(true);

  utter.onstart = () => setSpeakingState(true);
  utter.onend = () => {
    setSpeakingState(false);
    if (autoListenAfter && handsFreeEnabled) startMicWhenIdle();
  };
  utter.onerror = () => {
    setSpeakingState(false);
    if (autoListenAfter && handsFreeEnabled) startMicWhenIdle();
  };

  window.speechSynthesis.speak(utter);
}

function syncUI(resetPromptTexts = false) {
  const d = dict();
  document.documentElement.lang = langSelect.value.startsWith("hi") ? "hi" : "en";
  langBadge.textContent = langSelect.value.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (d[key]) el.textContent = d[key];
  });

  handsFreeBtn.textContent = handsFreeEnabled ? d.handsFreeOn : d.handsFreeOff;
  handsFreeBtn.classList.toggle("active-pill", handsFreeEnabled);
  undoBtn.textContent = d.undoBtn;
  replayBtn.textContent = d.replayBtn;

  micLabel.textContent = isListening ? d.micStop : d.micTap;
  if (isSpeaking) {
    statusBadge.textContent = d.badgeSpeaking;
    statusBadge.classList.add("live");
  } else if (isListening) {
    statusBadge.textContent = d.badgeLive;
    statusBadge.classList.add("live");
  } else {
    statusBadge.textContent = d.badgeReady;
    statusBadge.classList.remove("live");
  }

  if (resetPromptTexts) {
    statusText.textContent = d.statusReady;
    transcriptText.textContent = d.transcriptDefault;
    replyText.textContent = d.defaultReply;
    state.lastReply = d.defaultReply;
  } else {
    if (!statusText.textContent) statusText.textContent = d.statusReady;
    if (!transcriptText.textContent) transcriptText.textContent = d.transcriptDefault;
    if (!replyText.textContent) replyText.textContent = state.lastReply || d.defaultReply;
  }

  render();
  saveState();
}

function normalizeDigits(text) {
  const hindiDigits = "०१२३४५६७८९";
  return text.replace(/[०-९]/g, ch => String(hindiDigits.indexOf(ch)));
}

function extractAllNumbers(raw) {
  const text = normalizeDigits(raw.toLowerCase());
  const nums = [];
  const regex = /\b(\d+(?:\.\d{1,2})?)\b/g;
  let m;
  while ((m = regex.exec(text)) !== null) {
    nums.push(Number(m[1]));
  }
  if (nums.length) return nums;

  const wordMap = [
    ["पांच सौ", 500], ["पाँच सौ", 500], ["चार सौ", 400], ["तीन सौ", 300], ["दो सौ", 200],
    ["हजार", 1000], ["हज़ार", 1000], ["thousand", 1000],
    ["सौ", 100], ["hundred", 100],
    ["पचास", 50], ["fifty", 50],
    ["बीस", 20], ["twenty", 20],
    ["दस", 10], ["ten", 10]
  ];
  for (const [k, val] of wordMap) {
    if (text.includes(k)) return [val];
  }
  return [];
}

function extractAmount(raw) {
  const nums = extractAllNumbers(raw);
  return nums.length ? nums[0] : null;
}

function detectType(raw) {
  const lower = raw.toLowerCase();
  if (
    lower.includes("payment") ||
    lower.includes("paid") ||
    lower.includes("jama") ||
    lower.includes("जमा") ||
    lower.includes("वापस") ||
    lower.includes("दे दिए") ||
    lower.includes("दे दिया") ||
    lower.includes("भुगतान") ||
    lower.includes("received")
  ) {
    return "payment";
  }
  if (
    lower.includes("udhar") ||
    lower.includes("उधार") ||
    lower.includes("credit") ||
    lower.includes("liya") ||
    lower.includes("लिया") ||
    lower.includes("baaki") ||
    lower.includes("बकाया") ||
    lower.includes("khata") ||
    lower.includes("खाता")
  ) {
    return "credit";
  }
  return "";
}

function parseSplitTransaction(raw) {
  const lower = normalizeDigits(raw.toLowerCase());
  const hasCredit = lower.includes("उधार") || lower.includes("udhar") || lower.includes("credit") || lower.includes("बकाया");
  const hasPayment = lower.includes("भुगतान") || lower.includes("payment") || lower.includes("paid") || lower.includes("जमा") || lower.includes("दिया") || lower.includes("दिए");
  const nums = extractAllNumbers(raw);

  if (!hasCredit || !hasPayment) return null;

  if (nums.length >= 2) {
    const payMatch = lower.match(/(\d+(?:\.\d{1,2})?)\s*(?:रुपये|रुपया|rs|rupees?)?\s*(?:भुगतान|payment|paid|जमा|दिया|दिए)/i);
    const credMatch = lower.match(/(\d+(?:\.\d{1,2})?)\s*(?:रुपये|रुपया|rs|rupees?)?\s*(?:उधार|udhar|credit|बकाया)/i);

    if (payMatch && credMatch) {
      return { payment: Number(payMatch[1]), credit: Number(credMatch[1]) };
    }

    if (nums.length === 2) {
      const first = nums[0];
      const second = nums[1];
      if (lower.includes("दिया") || lower.includes("दिए") || lower.includes("भुगतान") || lower.includes("paid")) {
        return first > second ? { payment: second, credit: first - second } : { payment: first, credit: second };
      }
      if (lower.includes("उधार") || lower.includes("udhar") || lower.includes("credit")) {
        return first > second ? { credit: second, payment: first - second } : { credit: first, payment: second };
      }
    }
  }

  const isHalf = lower.includes("आधा") || lower.includes("half");
  if (isHalf && nums.length === 1 && nums[0] > 0) {
    const half = nums[0] / 2;
    return { credit: half, payment: half };
  }

  return null;
}

function cleanItemText(raw) {
  const lower = raw.trim().toLowerCase();
  if (["कुछ नहीं", "नहीं", "no", "nothing", "none", "kuch nahi", "nahi"].includes(lower)) {
    return "";
  }
  return raw
    .replace(/(?:लिया\s+है|ली\s+है|सामान\s+लिया|लिए\s+हैं|का\s+सामान)/gi, " ")
    .replace(/[^\p{L}\p{M}\p{N}\s,]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Grammar-structure & pronoun person resolver (no static non-person word list)
function resolvePersonMention(raw) {
  const normalized = normalizeDigits(raw).replace(/[^\p{L}\p{M}\s']/gu, " ").trim();
  const tokens = normalized.split(/\s+/).filter(Boolean).map(t => t.replace(/'s$/i, ""));
  if (!tokens.length) return { name: "", isPronoun: false };

  const lowerTokens = tokens.map(t => t.toLowerCase());

  // 1) Syntactic pattern: <Noun> + (के खाते / के / का / की / को / ने / for / to)
  const caseMarkers = new Set(["के", "का", "की", "को", "ने", "for", "to"]);
  const referentialPronouns = new Set([
    "उसने", "उसका", "उसके", "उसकी", "उसे", "वह", "वो", "उनका", "उनके", "उनकी", "उन्होंने", "उन्हें",
    "इन्होंने", "इनका", "इनके", "इनकी", "इन्हें", "यह", "ये", "दोनों", "सब", "सभी",
    "he", "him", "his", "she", "her", "hers", "they", "them", "their", "theirs", "both", "all", "this", "that"
  ]);

  for (let i = 1; i < tokens.length; i++) {
    if (caseMarkers.has(lowerTokens[i])) {
      const candidate = tokens[i - 1];
      const lowCandidate = lowerTokens[i - 1];
      if (!referentialPronouns.has(lowCandidate) && lowCandidate.length >= 2) {
        const formatted = /[a-zA-Z]/.test(candidate)
          ? candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase()
          : candidate;
        return { name: formatted, isPronoun: false };
      }
    }
  }

  // 2) If sentence uses referential pronouns and has an existing active customer, resolve pronoun to lastCustomer
  const hasPronoun = lowerTokens.some(t => referentialPronouns.has(t));
  if (hasPronoun && state.lastCustomer) {
    return { name: state.lastCustomer, isPronoun: true };
  }

  // 3) Fallback: first capitalized word in English or first non-pronoun word before action/ledger verb
  const englishCap = tokens.find((t, idx) => idx > 0 && /^[A-Z][a-z]+$/.test(t));
  if (englishCap) {
    return { name: englishCap, isPronoun: false };
  }

  const firstWord = tokens[0];
  if (!referentialPronouns.has(lowerTokens[0]) && lowerTokens[0].length >= 2) {
    return { name: firstWord, isPronoun: false };
  }

  return { name: "", isPronoun: hasPronoun };
}

function findMatchingCustomers(spokenName) {
  const needle = spokenName.toLowerCase().trim();
  if (!needle) return [];
  return Object.keys(state.customers).filter(existing => {
    const exLower = existing.toLowerCase().replace(/\s*\(\d+\)$/, "");
    return exLower === needle || exLower.startsWith(needle + " ") || needle.startsWith(exLower + " ");
  });
}

function addSingleRecord(customerName, type, amount, note, dateStr, timeStr) {
  if (!(customerName in state.customers)) state.customers[customerName] = 0;
  state.customers[customerName] += type === "credit" ? amount : -amount;
  state.lastCustomer = customerName;

  state.entries.unshift({
    id: Date.now() + Math.random(),
    customer: customerName,
    type,
    amount,
    note: note || "",
    balanceAfter: state.customers[customerName],
    dateStr,
    timeStr
  });
}

function commitEntry({ customerName, type, amount, splitCredit, splitPayment, note }) {
  const d = dict();
  const { dateStr, timeStr } = getDateTimeParts();

  if (splitCredit != null && splitPayment != null) {
    if (splitPayment > 0) addSingleRecord(customerName, "payment", splitPayment, note, dateStr, timeStr);
    if (splitCredit > 0) addSingleRecord(customerName, "credit", splitCredit, note, dateStr, timeStr);
    saveState();
    render();
    statusText.textContent = `${customerName} · ₹${splitPayment} + ₹${splitCredit}`;
    dialogState = { step: "IDLE", candidateName: "", existingKey: "", type: "", amount: null, splitCredit: null, splitPayment: null, note: "" };
    speak(d.splitSavedMsg(customerName, splitCredit, splitPayment, note, state.customers[customerName], dateStr, timeStr), handsFreeEnabled);
    return;
  }

  addSingleRecord(customerName, type, amount, note, dateStr, timeStr);
  saveState();
  render();

  statusText.textContent = `${customerName} · ${type === "credit" ? d.tagCredit : d.tagPayment} ₹${amount}`;
  dialogState = { step: "IDLE", candidateName: "", existingKey: "", type: "", amount: null, splitCredit: null, splitPayment: null, note: "" };
  speak(d.savedMsg(customerName, type, amount, note, state.customers[customerName], dateStr, timeStr), handsFreeEnabled);
}

function proceedAfterTypeAndAmount() {
  const d = dict();
  const hasCreditPart = dialogState.type === "credit" || (dialogState.splitCredit != null && dialogState.splitCredit > 0);
  if (hasCreditPart && !dialogState.note) {
    dialogState.step = "ASK_ITEMS";
    statusText.textContent = d.askItems(dialogState.candidateName);
    speak(d.askItems(dialogState.candidateName), handsFreeEnabled);
    return;
  }
  commitEntry({
    customerName: dialogState.candidateName,
    type: dialogState.type,
    amount: dialogState.amount,
    splitCredit: dialogState.splitCredit,
    splitPayment: dialogState.splitPayment,
    note: dialogState.note
  });
}

function isSamePersonAnswer(str) {
  return ["purana", "पुराना", "wahi", "वही", "old", "same", "haan", "हाँ", "yes"].some(k => str.includes(k));
}

function isNewPersonAnswer(str) {
  return ["naya", "नया", "new", "alag", "अलग", "dusra", "दूसरा"].some(k => str.includes(k));
}

function handleCommand(rawText) {
  const spoken = (rawText || "").trim();
  if (!spoken) return;

  const d = dict();
  transcriptText.textContent = `${d.heardPrefix}"${spoken}"`;
  const lower = spoken.toLowerCase();

  if (["stop", "ruko", "रुको", "बंद करो", "cancel"].includes(lower)) {
    handsFreeEnabled = false;
    dialogState = { step: "IDLE", candidateName: "", existingKey: "", type: "", amount: null, splitCredit: null, splitPayment: null, note: "" };
    syncUI(false);
    window.speechSynthesis?.cancel();
    setSpeakingState(false);
    statusText.textContent = d.statusReady;
    speak(d.pausedMsg, false);
    return;
  }

  if (dialogState.step === "ASK_ITEMS") {
    const mention = resolvePersonMention(spoken);
    const looksLikeNewCommand = Boolean(detectType(spoken) && extractAmount(spoken) && mention.name && !mention.isPronoun);
    if (looksLikeNewCommand) {
      dialogState = { step: "IDLE", candidateName: "", existingKey: "", type: "", amount: null, splitCredit: null, splitPayment: null, note: "" };
    } else {
      dialogState.note = cleanItemText(spoken);
      commitEntry({
        customerName: dialogState.candidateName,
        type: dialogState.type,
        amount: dialogState.amount,
        splitCredit: dialogState.splitCredit,
        splitPayment: dialogState.splitPayment,
        note: dialogState.note
      });
      return;
    }
  }

  if (dialogState.step === "ASK_SAME_PERSON") {
    let targetName = dialogState.candidateName;
    if (isSamePersonAnswer(lower)) {
      targetName = dialogState.existingKey;
    } else if (isNewPersonAnswer(lower)) {
      const base = dialogState.candidateName.replace(/\s*\(\d+\)$/, "");
      let idx = 2;
      while (`${base} (${idx})` in state.customers) idx++;
      targetName = `${base} (${idx})`;
    } else {
      speak(d.askSamePerson(dialogState.existingKey, dialogState.type, dialogState.amount), handsFreeEnabled);
      return;
    }

    dialogState.candidateName = targetName;
    if ((dialogState.splitCredit != null && dialogState.splitPayment != null) || (dialogState.type && dialogState.amount && dialogState.amount > 0)) {
      proceedAfterTypeAndAmount();
      return;
    }

    dialogState.step = "ASK_TYPE_AND_AMOUNT";
    speak(d.askBoth(targetName), handsFreeEnabled);
    return;
  }

  if (dialogState.step === "ASK_TYPE_AND_AMOUNT" || dialogState.step === "ASK_AMOUNT") {
    const split = parseSplitTransaction(spoken);
    if (split) {
      dialogState.splitCredit = split.credit;
      dialogState.splitPayment = split.payment;
      proceedAfterTypeAndAmount();
      return;
    }

    const parsedType = detectType(spoken) || dialogState.type;
    const parsedAmount = extractAmount(spoken) ?? dialogState.amount;

    if (parsedType) dialogState.type = parsedType;
    if (parsedAmount && parsedAmount > 0) dialogState.amount = parsedAmount;

    if (!dialogState.type && (!dialogState.amount || dialogState.amount <= 0)) {
      speak(d.askBoth(dialogState.candidateName), handsFreeEnabled);
      return;
    }
    if (!dialogState.type) {
      dialogState.step = "ASK_TYPE_AND_AMOUNT";
      speak(d.askTypeOnly(dialogState.candidateName, dialogState.amount), handsFreeEnabled);
      return;
    }
    if (!dialogState.amount || dialogState.amount <= 0) {
      dialogState.step = "ASK_AMOUNT";
      speak(d.askAmountOnly(dialogState.candidateName, dialogState.type), handsFreeEnabled);
      return;
    }

    proceedAfterTypeAndAmount();
    return;
  }

  const split = parseSplitTransaction(spoken);
  const detectedType = split ? "credit" : detectType(spoken);
  const detectedAmount = split ? split.credit : extractAmount(spoken);
  const mention = resolvePersonMention(spoken);
  const personName = mention.name;

  // Require a transaction type or amount so conversational chatter does not start a fake khata entry
  if (!personName || (!split && !detectedType && (!detectedAmount || detectedAmount <= 0))) {
    statusText.textContent = d.statusNoMatch;
    speak(d.defaultReply, handsFreeEnabled);
    return;
  }

  const matches = mention.isPronoun ? [] : findMatchingCustomers(personName);
  if (matches.length > 0) {
    dialogState = {
      step: "ASK_SAME_PERSON",
      candidateName: personName,
      existingKey: matches[0],
      type: detectedType,
      amount: detectedAmount,
      splitCredit: split ? split.credit : null,
      splitPayment: split ? split.payment : null,
      note: ""
    };
    speak(d.askSamePerson(matches[0], detectedType, detectedAmount), handsFreeEnabled);
    return;
  }

  if (!split && (!detectedType || !detectedAmount || detectedAmount <= 0)) {
    dialogState = {
      step: "ASK_TYPE_AND_AMOUNT",
      candidateName: personName,
      existingKey: "",
      type: detectedType,
      amount: detectedAmount,
      splitCredit: null,
      splitPayment: null,
      note: ""
    };
    if (!detectedType && (!detectedAmount || detectedAmount <= 0)) {
      speak(d.askBoth(personName), handsFreeEnabled);
    } else if (!detectedType) {
      speak(d.askTypeOnly(personName, detectedAmount), handsFreeEnabled);
    } else {
      speak(d.askAmountOnly(personName, detectedType), handsFreeEnabled);
    }
    return;
  }

  dialogState = {
    step: "IDLE",
    candidateName: personName,
    existingKey: "",
    type: detectedType,
    amount: detectedAmount,
    splitCredit: split ? split.credit : null,
    splitPayment: split ? split.payment : null,
    note: ""
  };
  proceedAfterTypeAndAmount();
}

function render() {
  const d = dict();
  const customers = Object.entries(state.customers);
  const totalCredit = state.entries.filter(e => e.type === "credit").reduce((s, e) => s + e.amount, 0);
  const totalPayment = state.entries.filter(e => e.type === "payment").reduce((s, e) => s + e.amount, 0);
  const netPending = totalCredit - totalPayment;

  document.getElementById("totalCreditStat").textContent = `₹${totalCredit}`;
  document.getElementById("totalPaymentStat").textContent = `₹${totalPayment}`;
  const netEl = document.getElementById("netPendingStat");
  netEl.textContent = `₹${Math.abs(netPending)}`;
  netEl.className = netPending >= 0 ? "val-red" : "val-green";
  document.getElementById("customerCountStat").textContent = String(customers.length);

  customerListEl.innerHTML = customers.length
    ? customers
        .map(
          ([name, bal]) => `
        <div class="item-row">
          <div>
            <strong>${name}</strong>
            <div class="item-meta">${d.savedKhata}</div>
          </div>
          <div class="item-right">
            <span class="${bal > 0 ? "tag-credit" : "tag-payment"}">₹${Math.abs(bal)}</span>
            <button class="del-btn" type="button" data-delete-customer="${encodeURIComponent(name)}">${d.deleteBtn}</button>
          </div>
        </div>`
        )
        .join("")
    : `<p class="empty-msg">${d.noCustomers}</p>`;

  entryListEl.innerHTML = state.entries.length
    ? state.entries
        .slice(0, 10)
        .map(e => {
          const when = [e.dateStr, e.timeStr || e.time].filter(Boolean).join(" · ");
          const details = [e.note, when].filter(Boolean).join(" · ");
          return `
        <div class="item-row">
          <div>
            <strong>${e.customer}</strong> · <span class="${e.type === "credit" ? "tag-credit" : "tag-payment"}">${e.type === "credit" ? d.tagCredit : d.tagPayment}</span>
            <div class="item-meta">${details}</div>
          </div>
          <div class="item-right">
            <strong class="${e.type === "credit" ? "tag-credit" : "tag-payment"}">₹${e.amount}</strong>
            <button class="del-btn" type="button" data-delete-entry="${e.id}">${d.deleteBtn}</button>
          </div>
        </div>`;
        })
        .join("")
    : `<p class="empty-msg">${d.noEntries}</p>`;
}

function setupSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    statusText.textContent = dict().statusNoMatch;
    return;
  }
  recognition = new SR();
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    clearRestartTimer();
    if (isSpeaking) {
      try { recognition.stop(); } catch {}
      return;
    }
    isListening = true;
    micBtn.classList.add("listening");
    soundboxDevice.classList.add("active");
    const d = dict();
    statusBadge.textContent = d.badgeLive;
    statusBadge.classList.add("live");
    micLabel.textContent = d.micStop;
    statusText.textContent = d.statusListening;
  };

  recognition.onresult = event => {
    const spoken = event.results[0][0].transcript;
    statusText.textContent = dict().statusProcessing;
    handleCommand(spoken);
  };

  recognition.onerror = () => {
    isListening = false;
    statusText.textContent = dict().statusNoMatch;
  };

  recognition.onend = () => {
    isListening = false;
    micBtn.classList.remove("listening");
    if (!isSpeaking) soundboxDevice.classList.remove("active");
    const d = dict();
    if (!isSpeaking) {
      statusBadge.textContent = d.badgeReady;
      statusBadge.classList.remove("live");
      if (statusText.textContent === d.statusListening || statusText.textContent === d.statusProcessing) {
        statusText.textContent = d.statusReady;
      }
    }
    micLabel.textContent = d.micTap;
    if (handsFreeEnabled && !isSpeaking) startMicWhenIdle();
  };
}

langSelect.addEventListener("change", () => syncUI(true));

handsFreeBtn.addEventListener("click", () => {
  handsFreeEnabled = !handsFreeEnabled;
  clearRestartTimer();
  if (!handsFreeEnabled) {
    window.speechSynthesis?.cancel();
    setSpeakingState(false);
    try { recognition?.stop(); } catch {}
  }
  syncUI(false);
  if (handsFreeEnabled && !isSpeaking) startMicWhenIdle();
});

micBtn.addEventListener("click", () => {
  clearRestartTimer();
  if (!recognition) setupSpeechRecognition();
  if (!recognition) return;
  window.speechSynthesis?.cancel();
  setSpeakingState(false);
  if (isListening) {
    handsFreeEnabled = false;
    syncUI(false);
    try { recognition.stop(); } catch {}
  } else {
    recognition.lang = langSelect.value;
    try { recognition.start(); } catch {}
  }
});

replayBtn.addEventListener("click", () => speak(replyText.textContent, false));

undoBtn.addEventListener("click", () => {
  const d = dict();
  dialogState = { step: "IDLE", candidateName: "", existingKey: "", type: "", amount: null, splitCredit: null, splitPayment: null, note: "" };
  const last = state.entries.shift();
  if (!last) {
    speak(d.nothingUndo, false);
    return;
  }
  recalculateCustomers();
  state.lastCustomer = state.entries[0]?.customer || "";
  saveState();
  render();
  speak(d.undidMsg(last.customer, last.amount), false);
});

langSelect.value = state.lang || "hi-IN";
setupSpeechRecognition();
syncUI(true);