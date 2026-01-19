// كائن الترجمة للغتين
const translations = {
  ar: {
    // القائمة الجانبية
    welcome_message: "مرحباً، أحمد",
    innovator_role: "مبتكر",
    english: "English",
    arabic: "العربية",
    project_stages: "مراحل المشروع",
    overview: "نظرة عامة",
    idea_submitted: "✅ تم تقديم الفكرة",
    evaluation_stage: "🕒 التقييم (3 أيام)",
    development_stage: "📚 التطوير والدورات",
    matching_stage: "🤝 الربط بالمستثمرين",
    categories: "التصنيفات",
    all: "الكل",
    technology: "التكنولوجيا",
    education: "التعليم",
    health: "الصحة",
    support: "الدعم",
    submit_new_idea: "تقديم فكرة جديدة",
    
    // المحتوى الرئيسي
    my_projects: "مشاريعي",
    project_name: "اسم المشروع",
    category: "التصنيف",
    submission_date: "تاريخ التقديم",
    current_stage: "المرحلة الحالية",
    status: "الحالة",
    smart_learning_platform: "منصة تعليمية ذكية",
    health_app: "تطبيق صحة رقمي",
    evaluation: "التقييم",
    development: "التطوير",
    under_review: "قيد المراجعة",
    active: "نشط",
    
    // مراحل المشروع
    current_project_stages: "مراحل المشروع الحالي",
    idea_submission: "تقديم الفكرة",
    idea_submission_desc: "تم تقديم فكرتك بنجاح وجاري مراجعتها.",
    evaluation_desc: "سيتم تقييم فكرتك باستخدام الذكاء الاصطناعي والفريق المتخصص.",
    development_desc: "ستحصل على دورات تسويقية ودراسة جدوى مخصصة.",
    investor_matching: "الربط بالمستثمرين",
    investor_matching_desc: "سيتم توصيلك بمستثمرين مناسبين لمشروعك.",
    
    // الإجراءات السريعة
    quick_actions: "الإجراءات السريعة",
    browse_courses: "استعراض الدورات",
    contact_support: "التواصل مع الدعم",
    
    // التذييل
    footer_text: "© Spark — حيث تلتقي الأفكار بالمستثمرين"
  },
  en: {
    // Sidebar
    welcome_message: "Welcome, Ahmed",
    innovator_role: "Innovator",
    english: "English",
    arabic: "العربية",
    project_stages: "Project Stages",
    overview: "Overview",
    idea_submitted: "✅ Idea Submitted",
    evaluation_stage: "🕒 Evaluation (3 days)",
    development_stage: "📚 Development & Courses",
    matching_stage: "🤝 Investor Matching",
    categories: "Categories",
    all: "All",
    technology: "Technology",
    education: "Education",
    health: "Health",
    support: "Support",
    submit_new_idea: "Submit New Idea",
    
    // Main Content
    my_projects: "My Projects",
    project_name: "Project Name",
    category: "Category",
    submission_date: "Submission Date",
    current_stage: "Current Stage",
    status: "Status",
    smart_learning_platform: "Smart Learning Platform",
    health_app: "Digital Health App",
    evaluation: "Evaluation",
    development: "Development",
    under_review: "Under Review",
    active: "Active",
    
    // Project Stages
    current_project_stages: "Current Project Stages",
    idea_submission: "Idea Submission",
    idea_submission_desc: "Your idea has been successfully submitted and is under review.",
    evaluation_desc: "Your idea will be evaluated using AI and our specialized team.",
    development_desc: "You will receive marketing courses and customized feasibility studies.",
    investor_matching: "Investor Matching",
    investor_matching_desc: "You will be connected with suitable investors for your project.",
    
    // Quick Actions
    quick_actions: "Quick Actions",
    browse_courses: "Browse Courses",
    contact_support: "Contact Support",
    
    // Footer
    footer_text: "© Spark — Where ideas meet investors"
  }
};

// حالة اللغة الحالية
let currentLanguage = 'ar';

// تهيئة Dashboard
document.addEventListener('DOMContentLoaded', function() {
  // تحميل اللغة المحفوظة
  const savedLanguage = localStorage.getItem('spark-language');
  if (savedLanguage) {
    currentLanguage = savedLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
  }
  
  // تحديث حالة التبديل
  const languageToggle = document.getElementById('languageToggle');
  if (languageToggle) {
    languageToggle.checked = currentLanguage === 'en';
    languageToggle.addEventListener('change', toggleLanguage);
  }
  
  // تطبيق الترجمة
  applyTranslations(currentLanguage);
  
  // تفعيل الأزرار في القائمة الجانبية
  const stageButtons = document.querySelectorAll('.filter-group button[data-stage]');
  stageButtons.forEach(button => {
    button.addEventListener('click', function() {
      const stage = this.getAttribute('data-stage');
      filterProjectsByStage(stage);
    });
  });

  // زر تقديم فكرة جديدة
  const newProjectBtn = document.getElementById('newProjectBtn');
  if (newProjectBtn) {
    newProjectBtn.addEventListener('click', function() {
      showNotification(currentLanguage === 'ar' ? 'سيتم فتح نموذج تقديم فكرة جديدة قريباً' : 'New idea submission form will open soon');
    });
  }

  // أزرار الإجراءات السريعة
  const quickActionBtns = document.querySelectorAll('.quick-actions .btn');
  quickActionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const text = this.textContent;
      handleQuickAction(text);
    });
  });
});

// تبديل اللغة
function toggleLanguage() {
  const languageToggle = document.getElementById('languageToggle');
  currentLanguage = languageToggle.checked ? 'en' : 'ar';
  
  // تغيير اتجاه الصفحة
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = currentLanguage;
  
  // تطبيق الترجمة
  applyTranslations(currentLanguage);
  
  // حفظ التفضيل
  localStorage.setItem('spark-language', currentLanguage);
}

// تطبيق الترجمة
function applyTranslations(language) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[language] && translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });
}

function filterProjectsByStage(stage) {
  console.log('Filtering projects by stage:', stage);
  // هنا يمكن إضافة منطق التصفية
}

function handleQuickAction(action) {
  const messages = {
    ar: {
      'تقديم فكرة جديدة': 'سيتم فتح نموذج تقديم فكرة جديدة',
      'استعراض الدورات': 'سيتم نقلک إلى صفحة الدورات',
      'التواصل مع الدعم': 'سيتم فتح نموذج التواصل مع الدعم'
    },
    en: {
      'Submit New Idea': 'New idea submission form will open soon',
      'Browse Courses': 'You will be redirected to the courses page',
      'Contact Support': 'Support contact form will open soon'
    }
  };
  
  const message = messages[currentLanguage]?.[action] || `Action: ${action}`;
  showNotification(message);
}

function showNotification(message) {
  // إنشاء عنصر الإشعار
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--accent);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 1000;
    font-weight: 600;
    transition: all 0.3s ease;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // إزالة الإشعار بعد 3 ثواني
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}