document.getElementById("learn").addEventListener("click", function() {
    location.href = "about.html";
});

document.getElementById("send-project").addEventListener("click", function() {
    location.href = "sendproject.html";
});

document.getElementById("upload-project").addEventListener("click", function() {
    location.href = "sendproject.html";
});

document.getElementById("app-btn").addEventListener("click", function() {
    location.href = "sendproject.html";
});

const translations = {
  en: {
    navHome: "Home",
    navAbout: "About spark",
    navSend: "Send projects",
    navContact: "Contact",
    navproject: "projects",
    heroTitle: "Welcome <span>innovators</span>",
    heroSubtitle: "From people who have projects, by <strong>Spark</strong> to, People who need projects",
    learnMore: "Learn more",
    startJourney: "Start your journey",
    motto: "Our Motto says",
    mottoNote: "<code>Note:</code> you must collect all texts marked with yellow to be positive point/wisdom",
    mottosay: "Spark innovators:",
    mottot1:"<mark>Hard work</mark>",
    mottot2:"<mark>Requires diligence</mark>",
    mottot1_1:"<mark>Our journey with <br> your ideas</mark>",
    mottot2_2:"<mark>Leads to your innovation</mark>",
    sectionHow: "How we help you",
    sectionHow_1: "Resources and tools",
    sectionHow_2: "Support and guidance",
    sectionHow_3: "Ubload the project",
    sectionHow_t1: "We provide you with everything you need from worksheets, guides, and educational resources to simplify your journey",
    sectionHow_t2: "Our team will contact you to provide the necessary expertise and guide you step by step towards achieving your goals.",
    sectionHow_t3: "Share your ideas, files, and studies with us. We're here to make your voice heard.",
    how_i_w:"How it works",
    how_i_w_t:"To start marketing your product and newsletter, you must prepare everything related to the product (description, images, files, videos) to explain the product and how it works. Then, you need to upload the information to the site to communicate it to us. After that, we will contact you if the information is clear and actionable.",
    contact:"Note:If you have any questions, you can contact us through the contact page or through our Discord community.",
    start: "Start now",
    ready: "Are you ready to start your journey?",
    uploadNow: "Upload your project now",
    i_r:"Important resources",
    o_s:"Our services",
    c_u:"Contact US",
    e_s:"Email-support ",
    p_s:"Phone-support ",
    d_c:"Discord community",
    copy:"Copy Right © 2025 by Spark. ALL rights reserved | 2025",  
  },

  ar: {
    navHome: "الرئيسية",
    navAbout: "عن سبارك",
    navSend: "أرسل مشروعك",
    navContact: "تواصل معنا",
    navproject: "مشاريعي",
    heroTitle: "مرحباً <span>بالمبدعين</span>",
    heroSubtitle: "من أشخاص لديهم أفكار، عبر <strong>سبارك</strong>، إلى من يحتاجونها ",
    learnMore: "اعرف المزيد",
    startJourney: "ابدأ رحلتك",
    motto: "شعارنا يقول",
    mottoNote: "<code>ملاحظة: </code>اجمع كل النصوص المحددة باللون الأصفر لتكتسب الحكمة الإيجابية",
    mottosay: "شرارة المبدع :",
    mottot1:"<mark>العمل الجاد</mark>",
    mottot2:"<mark>يتطلب الاجتهاد</mark>",
    mottot1_1:"<mark>رحلتنا بافكارك</mark>",
    mottot2_2:"<mark>توصل ابتكارك</mark>",
    sectionHow: "كيف نساعدك",
    sectionHow_1:"الموارد والأدوات",
    sectionHow_2:"الدعم والإرشاد",
    sectionHow_3:"تحميل المشروع",
    sectionHow_t1: "نوفر لك كل ما تحتاجه من أوراق عمل، وأدلة، وموارد تعليمية لتبسيط رحلتك",
    sectionHow_t2: "سيتواصل معك فريقنا لتقديم الخبرة اللازمة وإرشادك خطوة بخطوة نحو تحقيق أهدافك.",
    sectionHow_t3: "شاركنا أفكارك وملفاتك ودراساتك. نحن هنا لجعل صوتك مسموعاً.",
    how_i_w:"كيف نعمل",
    how_i_w_t:" لبدء تسويق منتجك ونشرة الى المجتمع والوصول الى المستثمرين القادرين على تمويلة، يجب عليك إعداد كل ما يتعلق بالمنتج (الوصف، الصور، الملفات، الفيديوهات) لشرح المنتج وكيفية عمله. بعد ذلك، سنتواصل معك إذا كانت المعلومات واضحة وقابلة للتنفيذ.",
    contact:"ملاحظة: إذا كان لديك أي أسئلة، يمكنك الاتصال بنا من خلال صفحة الاتصال أو من خلال مجتمعنا على Discord.",
    start: "ابدأ الأن !",
    ready: "هل أنت مستعد لبدء رحلتك؟",
    uploadNow: "قم بتحميل مشروعك الآن",
    i_r:" المصادر المهمة:",
    o_s:"خدماتنا:",
    c_u:"تواصل معنا :",
    e_s:"ايميل الدعم ",
    p_s:"تليفون الدعم ",
    d_c:"مجتمع ديسكورد",
    copy:"حقوق النشر © 2025 بواسطة Spark. جميع الحقوق محفوظة | 2025",
  }
};

function setLanguage(lang) {
  const t = translations[lang];
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("langSwitcher").innerText = lang === "ar" ? "🌐 العربية" : "🌐 English";

  // Navbar
  document.querySelector(".navHome").innerText = t.navHome;
  document.querySelector(".navAbout").innerText = t.navAbout;
  document.querySelector(".navSend").innerText = t.navSend;
  document.querySelector(".navContact").innerText = t.navContact;
  document.getElementById("dashboard_btn").innerText = t.navproject;

  // Hero Section
  document.querySelector("main h1").innerHTML = t.heroTitle;
  document.querySelector("main p").innerHTML = t.heroSubtitle;
  document.getElementById("learn").innerText = t.learnMore;
  document.getElementById("send-project").innerText = t.startJourney;

  // Motto sections
  document.querySelectorAll(".display-5").forEach(el => el.innerText = t.motto);
  document.querySelectorAll("p code").forEach(el => el.parentElement.innerHTML = t.mottoNote);
  document.querySelector("#part1 h2").innerHTML = t.mottosay;
  document.querySelector("#part1 span").innerHTML = t.mottot1;
  document.querySelector("#part3 h2").innerHTML = t.mottosay;
  document.querySelector("#part3 span").innerHTML = t.mottot2;
  document.querySelector(".main2 #part1 h2").innerHTML = t.mottosay;
  document.querySelector(".main2 #part3 h2").innerHTML = t.mottosay;
  document.querySelector(".main2 #part1 span").innerHTML = t.mottot1_1;
  document.querySelector(".main2 #part3 span").innerHTML = t.mottot2_2;

  // Section titles
  document.querySelector(".section-2 h2").innerText = t.sectionHow;
  document.querySelector(".p_3 h5").innerText = t.sectionHow_1;
  document.querySelector(".p_3 p").innerText = t.sectionHow_t1;
  document.querySelector(".p_2 h5").innerText = t.sectionHow_2;
  document.querySelector(".p_2 p").innerText = t.sectionHow_t2;
  document.querySelector(".p_1 h5").innerText = t.sectionHow_3;
  document.querySelector(".p_1 p").innerText = t.sectionHow_t3;
  // 
  document.querySelector(".how h2").innerText = t.how_i_w;
  document.querySelector(".how p").innerText = t.how_i_w_t;
  let ol = document.querySelector(".how ol");
  ol.style.direction="ltr"
  document.querySelector(".how #app-btn span").innerText = t.start;
  document.querySelector(".how .note").innerText = t.contact;
  
  // Last CTA
  document.querySelector(".section-4 h3").innerText = t.ready;
  document.getElementById("upload-project").innerText = t.uploadNow;

  // Footer
  document.querySelector(".sources").innerText = t.i_r;
  document.querySelector("footer #navHome").innerText = t.navHome;
  document.querySelector("footer #navAbout").innerText = t.navAbout;
  document.querySelector("footer #navSend").innerText = t.navSend;
  document.querySelector("footer #navContact").innerText = t.navContact;
  document.querySelector(".service").innerText = t.o_s;
  document.querySelector(".contact").innerText = t.c_u;

  // contact
  document.querySelector(".e_s").innerText = t.e_s;
  document.querySelector(".p_s").innerText = t.p_s;
  document.querySelector(".d_c").innerText = t.d_c;

  // Copyright
  document.querySelector(".copy").innerText = t.copy;
}

// Event listener for language switch
document.querySelectorAll(".lang-option").forEach(btn => {
  btn.addEventListener("click", e => {
    const lang = e.target.dataset.lang;
    localStorage.setItem("sparkLang", lang);
    setLanguage(lang);
  });
});

// Load saved language
const savedLang = localStorage.getItem("sparkLang") || "en";
setLanguage(savedLang);
   


// 🌐 Spark Language Switcher - Unified for All Pages

// const translations = {
//   en: {
//     // Navbar
//     nav_home: "Home",
//     nav_about: "About Spark",
//     nav_send: "Send Projects",
//     nav_contact: "Contact",
//     nav_projects: "Projects",

//     // Home Page
//     navHome: "Home",
//     navAbout: "About spark",
//     navSend: "Send projects",
//     navContact: "Contact",
//     navproject: "projects",
//     heroTitle: "Welcome <span>innovators</span>",
//     heroSubtitle: "From people who have projects, by <strong>Spark</strong> to, People who need projects",
//     learnMore: "Learn more",
//     startJourney: "Start your journey",
//     motto: "Our Motto says",
//     mottoNote: "<code>Note:</code> you must collect all texts marked with yellow to be positive point/wisdom",
//     mottosay: "Spark innovators:",
//     mottot1:"<mark>Hard work</mark>",
//     mottot2:"<mark>Requires diligence</mark>",
//     mottot1_1:"<mark>Our journey with <br> your ideas</mark>",
//     mottot2_2:"<mark>Leads to your innovation</mark>",
//     sectionHow: "How we help you",
//     sectionHow_1: "Resources and tools",
//     sectionHow_2: "Support and guidance",
//     sectionHow_3: "Ubload the project",
//     sectionHow_t1: "We provide you with everything you need from worksheets, guides, and educational resources to simplify your journey",
//     sectionHow_t2: "Our team will contact you to provide the necessary expertise and guide you step by step towards achieving your goals.",
//     sectionHow_t3: "Share your ideas, files, and studies with us. We're here to make your voice heard.",
//     how_i_w:"How it works",
//     how_i_w_t:"To start marketing your product and newsletter, you must prepare everything related to the product (description, images, files, videos) to explain the product and how it works. Then, you need to upload the information to the site to communicate it to us. After that, we will contact you if the information is clear and actionable.",
//     contact:"Note:If you have any questions, you can contact us through the contact page or through our Discord community.",
//     start: "Start now",
//     ready: "Are you ready to start your journey?",
//     uploadNow: "Upload your project now",

//     // About Page
//     about_title: "About <span>Spark</span>",
//     about_intro:
//       "We believe in the power of creativity to change the world. <strong>Spark</strong> is a platform dedicated to supporting creators and turning their ideas into reality.",
//     vision_title: "Our vision and mission",
//     vision_ourvision: "Our vision",
//     vision_text:
//       "Building a thriving community of creatives who can make a positive and sustainable impact on the world through their innovative projects.",
//     vision_ourmission: "Our mission",
//     mission_text:
//       "Providing creatives with the tools, knowledge, and support they need to transform their ideas into successful projects, while ensuring they receive the right guidance and resources every step of the way.",
//     values_title: "Our values",
//     value_creativity: "Creativity",
//     value_creativity_text: "Encouraging new and innovative ideas that make a real difference in the world.",
//     value_quality: "Quality",
//     value_quality_text: "Committed to providing the best services and support to ensure the success of our clients' projects.",
//     value_partnership: "Partnership",
//     value_partnership_text: "Building strong and fruitful relationships with creatives to achieve mutual success.",

//     // Footer
//     footer_resources_title: "Important resources :",
//     footer_services_title: "Our services :",
//     footer_contact_title: "Contact us :",
//     footer_email: "Email-support",
//     footer_copy: "Copy Right © 2025 by Spark. ALL rights reserved",
//   },

//   ar: {
//     // Navbar
//     nav_home: "الرئيسية",
//     nav_about: "عن سبارك",
//     nav_send: "أرسل مشروعك",
//     nav_contact: "اتصل بنا",
//     nav_projects: "المشاريع",

//     // Home Page
//     navHome: "الرئيسية",
//     navAbout: "عن سبارك",
//     navSend: "أرسل مشروعك",
//     navContact: "تواصل معنا",
//     navproject: "مشاريعي",
//     heroTitle: "مرحباً <span>بالمبدعين</span>",
//     heroSubtitle: "من أشخاص لديهم أفكار، عبر <strong>سبارك</strong>، إلى من يحتاجونها ",
//     learnMore: "اعرف المزيد",
//     startJourney: "ابدأ رحلتك",
//     motto: "شعارنا يقول",
//     mottoNote: "<code>ملاحظة: </code>اجمع كل النصوص المحددة باللون الأصفر لتكتسب الحكمة الإيجابية",
//     mottosay: "شرارة المبدع :",
//     mottot1:"<mark>العمل الجاد</mark>",
//     mottot2:"<mark>يتطلب الاجتهاد</mark>",
//     mottot1_1:"<mark>رحلتنا بافكارك</mark>",
//     mottot2_2:"<mark>توصل ابتكارك</mark>",
//     sectionHow: "كيف نساعدك",
//     sectionHow_1:"الموارد والأدوات",
//     sectionHow_2:"الدعم والإرشاد",
//     sectionHow_3:"تحميل المشروع",
//     sectionHow_t1: "نوفر لك كل ما تحتاجه من أوراق عمل، وأدلة، وموارد تعليمية لتبسيط رحلتك",
//     sectionHow_t2: "سيتواصل معك فريقنا لتقديم الخبرة اللازمة وإرشادك خطوة بخطوة نحو تحقيق أهدافك.",
//     sectionHow_t3: "شاركنا أفكارك وملفاتك ودراساتك. نحن هنا لجعل صوتك مسموعاً.",
//     how_i_w:"كيف نعمل",
//     how_i_w_t:" لبدء تسويق منتجك ونشرة الى المجتمع والوصول الى المستثمرين القادرين على تمويلة، يجب عليك إعداد كل ما يتعلق بالمنتج (الوصف، الصور، الملفات، الفيديوهات) لشرح المنتج وكيفية عمله. بعد ذلك، سنتواصل معك إذا كانت المعلومات واضحة وقابلة للتنفيذ.",
//     contact:"ملاحظة: إذا كان لديك أي أسئلة، يمكنك الاتصال بنا من خلال صفحة الاتصال أو من خلال مجتمعنا على Discord.",
//     start: "ايدأ الأن !",
//     ready: "هل أنت مستعد لبدء رحلتك؟",
//     uploadNow: "قم بتحميل مشروعك الآن",

//     // About Page
//     about_title: "عن <span>سبارك</span>",
//     about_intro:
//       "نؤمن بقوة الإبداع في تغيير العالم. <strong>سبارك</strong> هي منصة مخصصة لدعم المبدعين وتحويل أفكارهم إلى واقع.",
//     vision_title: "رؤيتنا ورسالتنا",
//     vision_ourvision: "رؤيتنا",
//     vision_text:
//       "بناء مجتمع مزدهر من المبدعين قادرين على إحداث تأثير إيجابي ومستدام في العالم من خلال مشاريعهم المبتكرة.",
//     vision_ourmission: "رسالتنا",
//     mission_text:
//       "تزويد المبدعين بالأدوات والمعرفة والدعم اللازم لتحويل أفكارهم إلى مشاريع ناجحة مع تقديم التوجيه المناسب في كل خطوة.",
//     values_title: "قيمنا",
//     value_creativity: "الإبداع",
//     value_creativity_text: "تشجيع الأفكار الجديدة والمبتكرة التي تحدث فرقًا حقيقيًا في العالم.",
//     value_quality: "الجودة",
//     value_quality_text: "نلتزم بتقديم أفضل الخدمات والدعم لضمان نجاح مشاريع عملائنا.",
//     value_partnership: "الشراكة",
//     value_partnership_text: "بناء علاقات قوية ومثمرة مع المبدعين لتحقيق النجاح المشترك.",

//     // Footer
//     footer_resources_title: "روابط مهمة:",
//     footer_services_title: "خدماتنا:",
//     footer_contact_title: "تواصل معنا:",
//     footer_email: "الدعم عبر البريد الإلكتروني",
//     footer_copy: "حقوق النشر © 2025 بواسطة سبارك. جميع الحقوق محفوظة.",
//   },
// };

// // استعادة اللغة المحفوظة أو افتراضيًا الإنجليزية
// const currentLang = localStorage.getItem("lang") || "en";
// setLanguage(currentLang);

// // تبديل اللغة عند الاختيار من القائمة
// document.querySelectorAll(".lang-option").forEach((option) => {
//   option.addEventListener("click", () => {
//     const lang = option.dataset.lang;
//     localStorage.setItem("lang", lang);
//     setLanguage(lang);
//   });
// });

// // دالة تغيير اللغة
// function setLanguage(lang) {
//   document.querySelectorAll("[data-key]").forEach((el) => {
//     if (translations[lang][el.dataset.key]) {
//       el.innerHTML = translations[lang][el.dataset.key]; 
//     }
//       // Navbar
//   document.querySelector(".navHome").innerText = translations[lang].navHome;
//   document.querySelector(".navAbout").innerText = translations[lang].navAbout;
//   document.querySelector(".navSend").innerText = translations[lang].navSend;
//   document.querySelector(".navContact").innerText = translations[lang].navContact;
//   document.getElementById("dashboard_btn").innerText = translations[lang].navproject;

//   // Hero Section
//   document.querySelector("main h1").innerHTML = translations[lang].heroTitle;
//   document.querySelector("main p").innerHTML = translations[lang].heroSubtitle;
//   document.getElementById("learn").innerText = translations[lang].learnMore;
//   document.getElementById("send-project").innerText = translations[lang].startJourney;

//   // Motto sections
//   document.querySelectorAll(".display-5").forEach(el => el.innerText = translations[lang].motto);
//   document.querySelectorAll("p code").forEach(el => el.parentElement.innerHTML = translations[lang].mottoNote);
//   document.querySelector("#part1 h2").innerHTML = translations[lang].mottosay;
//   document.querySelector("#part1 span").innerHTML = translations[lang].mottot1;
//   document.querySelector("#part3 h2").innerHTML = translations[lang].mottosay;
//   document.querySelector("#part3 span").innerHTML = translations[lang].mottot2;
//   document.querySelector(".main2 #part1 h2").innerHTML = translations[lang].mottosay;
//   document.querySelector(".main2 #part3 h2").innerHTML = translations[lang].mottosay;
//   document.querySelector(".main2 #part1 span").innerHTML = translations[lang].mottot1_1;
//   document.querySelector(".main2 #part3 span").innerHTML = translations[lang].mottot2_2;

//   // Section titles
//   document.querySelector(".section-2 h2").innerText = translations[lang].sectionHow;
//   document.querySelector(".p_3 h5").innerText = translations[lang].sectionHow_1;
//   document.querySelector(".p_3 p").innerText = translations[lang].sectionHow_t1;
//   document.querySelector(".p_2 h5").innerText = translations[lang].sectionHow_2;
//   document.querySelector(".p_2 p").innerText = translations[lang].sectionHow_t2;
//   document.querySelector(".p_1 h5").innerText = translations[lang].sectionHow_3;
//   document.querySelector(".p_1 p").innerText = translations[lang].sectionHow_t3;
//   // 
//   document.querySelector(".how h2").innerText = translations[lang].how_i_w;
//   document.querySelector(".how p").innerText = translations[lang].how_i_w_t;
//   let ol = document.querySelector(".how ol");
//   ol.style.direction="ltr"
//   document.querySelector(".how #app-btn span").innerText = translations[lang].start;
//   document.querySelector(".how .note").innerText = translations[lang].contact;

//   // Last CTA
//   document.querySelector(".section-4 h3").innerText = translations[lang].ready;
//   document.getElementById("upload-project").innerText = translations[lang].uploadNow;

//   // Footer
//   document.querySelector(".sources").innerText = translations[lang].i_r;
//   document.querySelector("footer #navHome").innerText = translations[lang].navHome;
//   document.querySelector("footer #navAbout").innerText = translations[lang].navAbout;
//   document.querySelector("footer #navSend").innerText = translations[lang].navSend;
//   document.querySelector("footer #navContact").innerText = translations[lang].navContact;
//   document.querySelector(".service").innerText = translations[lang].o_s;
//   document.querySelector(".contact").innerText = translations[lang].c_u;

//   // contact
//   document.querySelector(".e_s").innerText = translations[lang].e_s;
//   document.querySelector(".p_s").innerText = translations[lang].p_s;
//   document.querySelector(".d_c").innerText = translations[lang].d_c;

//   // Copyright
//   document.querySelector(".copy").innerText = translations[lang].copy;
//   });

//   // تحديث زر اللغة
//   const switcher = document.getElementById("langSwitcher");
//   if (switcher) switcher.textContent = lang === "ar" ? "🌐 العربية" : "🌐 English";

//   // تغيير اتجاه النص
//   document.body.dir = lang === "ar" ? "rtl" : "ltr";
//   document.body.style.textAlign = lang === "ar" ? "right" : "left";
// }

