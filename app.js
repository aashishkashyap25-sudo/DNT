const translations = {
  en: {
    brand: "District Complaint Box",
    navHome: "Home",
    navAbout: "About",
    navContact: "Contact",
    navMap: "Map",
    navSignIn: "Sign In",
    navComplaint: "Complaint Box",
    navOfficer: "Officer Desk",
    footerLine: "Public grievance portal demo. HTML, CSS, JS only.",
    ctaComplaint: "File Complaint",
    ctaSignIn: "Sign In",
    homeTag: "District Public Service Portal",
    homeTitle: "Register civic complaints and route them instantly to department officers.",
    homeDesc:
      "Citizens can submit SOI and complaint details. Department-wise routing and instant alert simulation is enabled.",
    metric1Label: "Complaints today",
    metric2Label: "Avg. response",
    metric3Label: "Departments",
    metric4Label: "Resolved this week",
    feature1Title: "Immediate Registration",
    feature1Text: "Complaint number generated instantly with timestamp.",
    feature2Title: "Department Routing",
    feature2Text: "Every complaint mapped to concerned district department.",
    feature3Title: "Alert Workflow",
    feature3Text: "Email/SMS alert content generated instantly for officers.",
    aboutTitle: "About This Portal",
    aboutText:
      "This district complaint box helps residents submit service grievances. It supports bilingual usage, department routing, and officer-side tracking for faster action.",
    contactTitle: "Contact Desk",
    mapTitle: "District Service Map",
    signinTitle: "Citizen Sign In",
    complaintTitle: "Submit Complaint",
    officerTitle: "Concerned Officer Dashboard"
  },
  hi: {
    brand: "जिला शिकायत बॉक्स",
    navHome: "होम",
    navAbout: "अबाउट",
    navContact: "संपर्क",
    navMap: "मैप",
    navSignIn: "साइन इन",
    navComplaint: "कंप्लेंट बॉक्स",
    navOfficer: "अधिकारी डेस्क",
    footerLine: "जन शिकायत पोर्टल डेमो। केवल HTML, CSS, JS।",
    ctaComplaint: "शिकायत दर्ज करें",
    ctaSignIn: "साइन इन करें",
    homeTag: "जिला जन सेवा पोर्टल",
    homeTitle: "नागरिक शिकायतें दर्ज करें और उन्हें तुरंत संबंधित अधिकारी तक भेजें।",
    homeDesc:
      "नागरिक SOI और शिकायत विवरण जमा कर सकते हैं। विभाग अनुसार रूटिंग और तुरंत अलर्ट सिमुलेशन उपलब्ध है।",
    metric1Label: "आज की शिकायतें",
    metric2Label: "औसत प्रतिक्रिया",
    metric3Label: "विभाग",
    metric4Label: "इस सप्ताह निस्तारण",
    feature1Title: "तुरंत पंजीकरण",
    feature1Text: "शिकायत नंबर तुरंत टाइमस्टैम्प के साथ बनता है।",
    feature2Title: "विभाग रूटिंग",
    feature2Text: "हर शिकायत संबंधित जिला विभाग में जाती है।",
    feature3Title: "अलर्ट वर्कफ़्लो",
    feature3Text: "अधिकारी के लिए ईमेल/SMS अलर्ट संदेश तुरंत बनते हैं।",
    aboutTitle: "पोर्टल के बारे में",
    aboutText:
      "यह जिला शिकायत बॉक्स नागरिकों को सेवा संबंधी समस्याएं दर्ज करने में मदद करता है। इसमें हिंदी/अंग्रेजी, विभाग रूटिंग और अधिकारी ट्रैकिंग शामिल है।",
    contactTitle: "संपर्क डेस्क",
    mapTitle: "जिला सेवा मैप",
    signinTitle: "नागरिक साइन इन",
    complaintTitle: "शिकायत सबमिट करें",
    officerTitle: "संबंधित अधिकारी डैशबोर्ड"
  }
};

function getLang() {
  return localStorage.getItem("portalLang") || "hi";
}

function setLang(lang) {
  localStorage.setItem("portalLang", lang);
}

function t(key) {
  const lang = getLang();
  return (translations[lang] && translations[lang][key]) || translations.en[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = getLang();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
}

function updateActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === page);
  });
}

function updateLangButtons() {
  const lang = getLang();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function readComplaints() {
  const raw = localStorage.getItem("complaints");
  return raw ? JSON.parse(raw) : [];
}

function writeComplaints(list) {
  localStorage.setItem("complaints", JSON.stringify(list));
}

function complaintStats() {
  const list = readComplaints();
  const today = new Date().toDateString();
  const complaintsToday = list.filter((c) => new Date(c.createdAt).toDateString() === today).length;
  const resolvedWeek = list.filter((c) => c.status === "Resolved").length;
  return { complaintsToday, resolvedWeek, total: list.length };
}

function bootCommon() {
  applyTranslations();
  updateActiveNav();
  updateLangButtons();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.dataset.lang);
      applyTranslations();
      updateLangButtons();
      location.reload();
    });
  });

  const stats = complaintStats();
  const m1 = document.querySelector("[data-metric='today']");
  const m4 = document.querySelector("[data-metric='resolved']");
  if (m1) m1.textContent = String(stats.complaintsToday);
  if (m4) m4.textContent = String(stats.resolvedWeek);
}

document.addEventListener("DOMContentLoaded", bootCommon);
