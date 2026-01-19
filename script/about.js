const translations = {
  en: {
    brand: "Spark",
    home: "Home",
    about: "About Spark",
    send: "Send Projects",
    contact: "Contact",
    projects: "Projects",
    aboutTitle: "About <span>Spark</span>",
    aboutText:
      "We believe in the power of creativity to change the world. <strong>Spark</strong> is a platform dedicated to supporting creators and turning their ideas into reality.",
    visionMission: "Our Vision and Mission",
    ourVision: "Our Vision",
    visionText:
      "Building a thriving community of creatives who can make a positive and sustainable impact on the world through their innovative projects.",
    ourMission: "Our Mission",
    missionText:
      "Providing creatives with the tools, knowledge, and support they need to transform their ideas into successful projects.",
    ourValues: "Our Values",
    creativity: "Creativity",
    creativityText: "Encouraging new and innovative ideas that make a real difference in the world.",
    quality: "Quality",
    qualityText: "Committed to providing the best services and support to ensure the success of our clients' projects.",
    partnership: "Partnership",
    partnershipText: "Building strong and fruitful relationships with creatives to achieve mutual success.",
    transparency: "Transparency",
    transparencyText: "Clear and honest communication at all stages of working with our clients.",
    impact: "Impact",
    impactText: "Striving to make a positive and sustainable impact in the community through projects.",
    innovation: "Innovation",
    innovationText: "Using the latest technologies and methods to develop innovative and effective solutions.",
    meetTeam: "Meet Our Team",
    teamDesc: "Our team is composed of experienced professionals dedicated to helping you succeed.",
    resourcesTitle: "Important Resources:",
    servicesTitle: "Our Services:",
    contactTitle: "Contact Us:",
    service1: "Project Development",
    service2: "Technical Consulting",
    service3: "Feasibility Studies",
    service4: "Project Management",
    emailSupport: "Email Support",
    phoneSupport: "Phone Support",
    discord: "Discord Community",
    join: "Join",
    footer: "Copy Right © 2025 by Spark. ALL rights reserved"
  },
  ar: {
    brand: "سبارك",
    home: "الرئيسية",
    about: "عن سبارك",
    send: "أرسل المشاريع",
    contact: "اتصل بنا",
    projects: "المشاريع",
    aboutTitle: "عن <span>سبارك</span>",
    aboutText:
      "نؤمن بقوة الإبداع في تغيير العالم. <strong>سبارك</strong> هي منصة مخصصة لدعم المبدعين وتحويل أفكارهم إلى واقع.",
    visionMission: "رؤيتنا ورسالتنا",
    ourVision: "رؤيتنا",
    visionText:
      "بناء مجتمع مزدهر من المبدعين يمكنه إحداث تأثير إيجابي ومستدام في العالم من خلال مشاريعهم المبتكرة.",
    ourMission: "رسالتنا",
    missionText:
      "تزويد المبدعين بالأدوات والمعرفة والدعم اللازم لتحويل أفكارهم إلى مشاريع ناجحة.",
    ourValues: "قيمنا",
    creativity: "الإبداع",
    creativityText: "تشجيع الأفكار الجديدة والمبتكرة التي تُحدث فرقًا حقيقيًا في العالم.",
    quality: "الجودة",
    qualityText: "الالتزام بتقديم أفضل الخدمات والدعم لضمان نجاح مشاريع عملائنا.",
    partnership: "الشراكة",
    partnershipText: "بناء علاقات قوية ومثمرة مع المبدعين لتحقيق النجاح المشترك.",
    transparency: "الشفافية",
    transparencyText: "تواصل واضح وصادق في جميع مراحل العمل مع عملائنا.",
    impact: "الأثر",
    impactText: "السعي لتحقيق تأثير إيجابي ومستدام في المجتمع من خلال المشاريع.",
    innovation: "الابتكار",
    innovationText: "استخدام أحدث التقنيات والأساليب لتطوير حلول مبتكرة وفعالة.",
    meetTeam: "تعرف على فريقنا",
    teamDesc: "فريقنا مكوّن من محترفين ذوي خبرة ملتزمين بمساعدتك على النجاح.",
    resourcesTitle: "الموارد المهمة:",
    servicesTitle: "خدماتنا:",
    contactTitle: "تواصل معنا:",
    service1: "تطوير المشاريع",
    service2: "الاستشارات التقنية",
    service3: "دراسات الجدوى",
    service4: "إدارة المشاريع",
    emailSupport: "دعم البريد الإلكتروني",
    phoneSupport: "دعم الهاتف",
    discord: "مجتمع ديسكورد",
    join: "انضم",
    footer: "حقوق النشر © 2025 سبارك. جميع الحقوق محفوظة"
  }
};

// 🌐 Functions
function applyLanguage(lang) {
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });

  const langBtn = document.getElementById("langSwitcher");
  if (langBtn) langBtn.textContent = lang === "ar" ? "🌐 العربية" : "🌐 English";
}

function setLanguage(lang) {
  localStorage.setItem("lang", lang);
  applyLanguage(lang);
}

// Load saved language
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("lang") || "en";
  applyLanguage(saved);

  document.querySelectorAll(".lang-option").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
});
