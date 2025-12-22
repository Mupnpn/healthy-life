const translations = {
  en: {
    /* Navigation */
    nav_home: "Home",
    nav_health: "Health Check",
    nav_recipes: "Recipes",
    nav_about: "About",

    /* Hero */
    hero_title: "Eat Smart, Live Healthy.",
    hero_text: "A personalized recipe platform for everyone who are seeking balanced, quick, and nutritious meals based on their specific health goals.",
    start_btn: "Start Your Health Check",

    /* Health Check */
    health_title: "1. Health & Goal Check",
    analyze: "Analyze Health Data"
  },

  zh: {
    /* Navigation */
    nav_home: "首頁",
    nav_health: "健康檢測",
    nav_recipes: "食譜",
    nav_about: "關於我們",

    /* Hero */
    hero_title: "聰明飲食，健康生活。",
    hero_text: "為追求均衡、快速且營養飲食的人打造的個人化食譜平台。",
    start_btn: "開始健康檢測",

    /* Health Check */
    health_title: "1. 健康與目標檢查",
    analyze: "分析健康數據"
  }
};

function setLanguage(lang) {
  // 通常テキスト
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = translations[lang][key];
  });

  // placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = translations[lang][key];
  });
}


/* ボタン */
document.getElementById("btn-en").addEventListener("click", () => {
  setLanguage("en");
});

document.getElementById("btn-zh").addEventListener("click", () => {
  setLanguage("zh");
});

/* 初期表示（英語） */
setLanguage("en");
