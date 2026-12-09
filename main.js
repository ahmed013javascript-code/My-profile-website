const translations = {
    ar: {
        navHome: "الرئيسية",
        navStory: "قصتي",
        navResources: "المصادر",
        navTips: "نصائح OctuCode",
        aboutText: "أنا مطور ويب مبتدئ وشغوف بتعلم تقنيات جديدة وتحسين مهاراتي. أعرف أساسيات HTML و CSS و JavaScript. هدفي هو أن أصبح مطور Full-Stack والمساهمة في مشاريع مثيرة في المستقبل.",
        githubHeading: "قم بزيارة حسابي على GitHub",
        githubBtn: "حساب أحمد على GitHub",
        skillsTitle: "مهاراتي",
        storyTitle: "قصتي",
        storyText: 'مرحباً! أنا أحمد حسام، مطور ويب مبتدئ يبلغ من العمر 13 عاماً. بدأت رحلتي في البرمجة بشغف قوي للتكنولوجيا. بفضل الأساس التعليمي من كورس <strong>OctuCode</strong>، قمت ببناء HTML و JavaScript لهذا الموقع بنفسي. استخدمت الذكاء الاصطناعي للمساعدة في تنسيق CSS، لكني أتعلم كل يوم لأتطور وأصبح مطور Full-Stack. هذه هي البداية فقط!',
        resourcesTitle: "مصادر التعلم الموصى بها",
        resourcesIntro: "إذا كنت مبتدئاً تبدأ رحلتك في تطوير الويب مثلي، فإليك أفضل المصادر التي أود أن أنصحك بها:",
        res1Title: "قائمة تشغيل تطوير الويب من OctuCode",
        res1Desc: "قائمة تشغيل يوتيوب الرائعة التي منحتني أساساً قوياً ومتيناً في البرمجة.",
        res1Btn: "زيارة القائمة",
        res2Title: "مسار أساسيات الويب من OctuCode",
        res2Desc: "مسار أساسيات الويب المنظم على منصة OctuCode.",
        res2Btn: "زيارة الموقع",
        res3Title: "GitHub",
        res3Desc: "المكان الذي يمكنك فيه استضافة كودك، تتبع التغييرات، وبناء بورتفوليو المطور الخاص بك.",
        res3Btn: "زيارة GitHub",
        res4Title: "W3Schools",
        res4Desc: "الدليل المرجعي الأساسي والدروس لـ HTML و CSS و JavaScript.",
        res4Btn: "زيارة W3Schools",
        projectsTitle: "مشاريعي",
        projectsIntro: "يمكنك الاطلاع على أحدث مشاريع تطوير الويب، المستودعات، ومصدر الكود مباشرة على ملفي الشخصي في GitHub.",
        projectsBtn: "زيارة مشاريعي على GitHub",
        videosTitle: "نصائح OctuCode للمبتدئين",
        videosIntro: "مجموعة من أهم النصائح والدروس البرمجية للمبتدئين من قناة OctuCode:",
        v1: "1. استخدام getElementById",
        v2: "2. أساسيات JavaScript",
        v3: "3. أساسيات HTML",
        v4: "4. نصائح لملف Index",
        v5: "5. نصائح للمواقع العربية",
        v6: "6. تجنب خطأ Null في السكربتات",
        v7: "7. فهم نظام CSS الشلالي",
        v8: "8. الفرق بين href و src",
        footer: '&copy; 2026 أحمد حسام. بُني بشغف وأساسيات تعلم من <a href="https://octucode.com/web-foundations.html" target="_blank">OctuCode</a>⭐💻',
        dir: "rtl"
    },
    en: {
        navHome: "Home",
        navStory: "My Story",
        navResources: "Resources",
        navTips: "OctuCode Tips",
        aboutText: "I am a beginner web developer and I am passionate about learning new technologies and improving my skills. I know basics in HTML, CSS, and JavaScript. My goal is to become a full-stack developer and contribute to exciting projects in the future.",
        githubHeading: "Visit my GitHub account",
        githubBtn: "Ahmed's GitHub",
        skillsTitle: "My Skills",
        storyTitle: "My Story",
        storyText: 'Hi! I am Ahmed Hossam, a 13-year-old beginner web developer. My journey into programming started with a strong passion for technology. Thanks to the foundational learning from the <strong>OctuCode</strong> course, I built the HTML and JavaScript for this website myself. I used AI to help style the CSS, but I am learning every day to grow into a full-stack developer. This is just the beginning!',
        resourcesTitle: "Recommended Resources",
        resourcesIntro: "If you are a beginner starting your web development journey like me, here are the best resources I recommend:",
        res1Title: "OctuCode Web Development Playlist",
        res1Desc: "The amazing YouTube playlist that gave me my solid foundation in programming.",
        res1Btn: "Visit Playlist",
        res2Title: "OctuCode Web Foundations Track",
        res2Desc: "The structured web foundations path on the OctuCode platform.",
        res2Btn: "Visit Website",
        res3Title: "GitHub",
        res3Desc: "Where you can host your code, track changes, and build your developer portfolio.",
        res3Btn: "Visit GitHub",
        res4Title: "W3Schools",
        res4Desc: "The ultimate reference guide and tutorials for HTML, CSS, and JavaScript.",
        res4Btn: "Visit W3Schools",
        projectsTitle: "My Projects",
        projectsIntro: "You can check out all my latest web development projects, repositories, and source code directly on my GitHub profile.",
        projectsBtn: "Visit My GitHub Projects",
        videosTitle: "OctuCode Beginner Tips",
        videosIntro: "Here are some helpful programming tips and tricks for beginners from OctuCode:",
        v1: "1. Using getElementById",
        v2: "2. JavaScript Basics",
        v3: "3. HTML Basics",
        v4: "4. Index File Tips",
        v5: "5. Arabic Websites Tips",
        v6: "6. Avoiding Null in Scripts",
        v7: "7. Understanding CSS Cascading",
        v8: "8. Difference between href and src",
        footer: '&copy; 2026 Ahmed Hossam. Built with passion and learning foundations from <a href="https://octucode.com/web-foundations.html" target="_blank">OctuCode</a>⭐💻',
        dir: "ltr"
    }
};

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value !== null ? value : fallback;
    } catch (e) {
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        // تجاهل إذا كان التخزين مقيداً في المتصفح
    }
}

const darkModeToggle = document.getElementById("dark-mode-toggle");
const langToggleBtn = document.getElementById("langToggleBtn");

let currentLang = readStorage("siteLang", "ar");
let isDarkMode = readStorage("siteDarkMode", "false") === "true";

function updateDarkModeButton() {
    if (!darkModeToggle) return;
    if (isDarkMode) {
        darkModeToggle.textContent = currentLang === "ar" ? "الوضع الفاتح" : "Light Mode";
    } else {
        darkModeToggle.textContent = currentLang === "ar" ? "الوضع الليلي" : "Dark Mode";
    }
}

function applyLanguage(lang) {
    const dict = translations[lang] || translations.ar;
    document.documentElement.dir = dict.dir;
    document.documentElement.lang = lang;

    if (langToggleBtn) {
        langToggleBtn.textContent = lang === "ar" ? "English" : "العربية";
    }

    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.getAttribute("data-translate");
        if (dict[key] !== undefined) {
            element.innerHTML = dict[key];
        }
    });

    updateDarkModeButton();
}

document.body.classList.toggle("dark-mode", isDarkMode);
applyLanguage(currentLang);

if (darkModeToggle) {
    darkModeToggle.addEventListener("click", () => {
        isDarkMode = !isDarkMode;
        document.body.classList.toggle("dark-mode", isDarkMode);
        writeStorage("siteDarkMode", String(isDarkMode));
        updateDarkModeButton();
    });
}

if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
        currentLang = currentLang === "ar" ? "en" : "ar";
        writeStorage("siteLang", currentLang);
        applyLanguage(currentLang);
    });
}
