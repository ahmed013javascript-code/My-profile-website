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
        dir: "rtl",
        navServices: "الخدمات والأسعار",
        srvTitle: "باقات تطوير المواقع وظهورها في محركات البحث",
        srvIntro: 'خطط تصميم المواقع المخصصة وفهرستها في محركات البحث | إعداد: <strong>أحمد حسام</strong><br><br>فيما يلي نظرة عامة على باقات تطوير الويب والظهور في محركات البحث المتاحة. يُبنى كل موقع من الصفر باستخدام HTML5 و CSS3 و JavaScript ليعمل بسلاسة على أجهزة الكمبيوتر والهواتف.',
        pkg1Title: "موقع صفحة هبوط (Landing Page)",
        pkg1Desc: "موقع عصري من صفحة واحدة مثالي للملفات الشخصية، البورتفوليو، أو التعريف السريع. يشمل تصميماً متجاوباً وتنسيقاً مخصصاً.",
        pkg1Price: "50 درهم",
        pkg2Title: "موقع متعدد الصفحات (Multi-Page)",
        pkg2Desc: "موقع منظم يضم عدة صفحات مترابطة (مثل الرئيسية، قصتي، المصادر، المشاريع) مع شريط تنقل موحد.",
        pkg2Price: "65 درهم",
        pkg3Title: "الأرشفة والظهور على جوجل (Google Search & SEO)",
        pkg3Desc: "إعداد وتوثيق الموقع بالكامل في Google Search Console، وإضافة بيانات SEO الأساسية ليظهر الموقع في نتائج بحث جوجل.",
        pkg3Price: "75 درهم",
        pkg4Title: "الظهور على محركات بحث متعددة",
        pkg4Desc: "توسيع ظهور الموقع ليشمل محركات بحث متعددة مثل Google و Bing و Yahoo وغيرها من محركات البحث الرئيسية.",
        pkg4Price: "97 درهم",
        notesTitle: "ملاحظات مهمة وآلية العمل",
        notesText: '<strong>• ميزات إضافية:</strong> يمكن إضافة زر الوضع الليلي (Dark Mode) ودعم اللغتين (العربية / الإنجليزية) عند الطلب.<br><br><strong>• الفرق بين الأرشفة وتصدر النتائج:</strong> تغطي باقات محركات البحث التوثيق التقني والفهرسة وبيانات SEO ليصبح الموقع قابلاً للظهور في البحث، بينما يتحسن ترتيب النتائج تدريجياً حسب المحتوى.<br><br><strong>• متطلبات البدء:</strong> للبدء في البناء، يرجى مشاركة عنوان الموقع المطلوب، والنصوص، وأي صور أو روابط ترغب في إضافتها.',
        formTitle: "شارك فكرة موقعك واحسب التكلفة",
        formIntro: "أدخل تفاصيل موقعك واختر المميزات المطلوبة ليتم حساب السعر النهائي تلقائياً:",
        lblTitle: "عنوان الموقع المقترح:",
        phTitle: "مثال: موقع تعريفي لمشاريعي",
        lblDesc: "وصف الفكرة والمحتوى:",
        phDesc: "اكتب وصفاً مختصراً لفكرة الموقع والأقسام المطلوبة...",
        lblType: "نوع الموقع:",
        optLanding: "موقع صفحة هبوط (Landing Page)",
        optMulti: "موقع متعدد الصفحات (Multi-Page)",
        lblFeatures: "مميزات إضافية (اختياري):",
        chkDark: "إضافة الوضع الليلي (Dark Mode)",
        chkLang: "دعم التبديل بين اللغتين (العربية / الإنجليزية)",
        badgeOptional: "مجاني / عند الطلب",
        lblSeo: "الظهور في محركات البحث (SEO):",
        optNoSeo: "بدون خدمة محركات بحث حالياً",
        optGoogleSeo: "الظهور على محرك بحث جوجل فقط (Google Search & SEO)",
        optAllSeo: "الظهور على كل محركات البحث (Google, Bing, Yahoo)",
        lblTotal: "السعر النهائي التقديري:",
        btnSendOrder: "إرسال الطلب عبر البريد الإلكتروني",
        btnCopyOrder: "نسخ تفاصيل الطلب",
        ctaTitle: "هل أنت مستعد لبيع موقعك وبنائه؟",
        ctaIntro: "اختر الباقة المناسبة لك وشارك فكرة مشروعك للبدء!",
        ctaBtn: "العودة للرئيسية"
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
        dir: "ltr",
        navServices: "Services & Pricing",
        srvTitle: "Website Development and Search Engine Visibility Packages",
        srvIntro: 'Custom website design and search engine indexing plans | Prepared by <strong>Ahmed Hossam</strong><br><br>Below is an overview of the available website development and search visibility packages. Each website is built from scratch using HTML5, CSS3, and JavaScript for smooth performance on desktop and mobile devices.',
        pkg1Title: "Landing Page",
        pkg1Desc: "A modern one-page website ideal for profiles, portfolios, or a quick introduction. It includes a responsive design and custom styling.",
        pkg1Price: "50 AED",
        pkg2Title: "Multi-Page Website",
        pkg2Desc: "An organized website with several connected pages (such as Home, My Story, Resources, and Projects) using a consistent navigation bar.",
        pkg2Price: "65 AED",
        pkg3Title: "Google Search & SEO",
        pkg3Desc: "Complete setup and registration of the website in Google Search Console, with basic SEO data to help it appear in Google search results.",
        pkg3Price: "75 AED",
        pkg4Title: "Multiple Search Engines",
        pkg4Desc: "Expand the website's visibility across multiple search engines such as Google, Bing, Yahoo, and other major search engines.",
        pkg4Price: "97 AED",
        notesTitle: "Important Notes and Workflow",
        notesText: '<strong>• Extra features:</strong> Dark mode and Arabic/English support can be added upon request.<br><br><strong>• Indexing vs. ranking:</strong> Search engine packages cover technical setup, indexing, and SEO data to make the site eligible to appear in search results, while rankings improve gradually based on content.<br><br><strong>• Getting started:</strong> To begin, please provide the desired website address, text, and any images or links you want to add.',
        formTitle: "Share Your Website Idea & Calculate Cost",
        formIntro: "Enter your website details and select your desired options to calculate the final price automatically:",
        lblTitle: "Suggested Website Title:",
        phTitle: "Example: Portfolio website for my projects",
        lblDesc: "Idea & Content Description:",
        phDesc: "Write a brief description of your website idea and the sections you want...",
        lblType: "Website Type:",
        optLanding: "Landing Page",
        optMulti: "Multi-Page Website",
        lblFeatures: "Extra Features (Optional):",
        chkDark: "Add Dark Mode",
        chkLang: "Bilingual Support (Arabic / English)",
        badgeOptional: "Free / On Request",
        lblSeo: "Search Engine Visibility (SEO):",
        optNoSeo: "No search engine service for now",
        optGoogleSeo: "Google Search & SEO Only",
        optAllSeo: "All Search Engines (Google, Bing, Yahoo)",
        lblTotal: "Estimated Final Price:",
        btnSendOrder: "Send Order via Email",
        btnCopyOrder: "Copy Order Details",
        ctaTitle: "Ready to sell and build your website?",
        ctaIntro: "Choose the package that suits you and share your project idea to get started!",
        ctaBtn: "Back to Home"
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

    document.querySelectorAll("[data-translate-placeholder]").forEach(element => {
        const key = element.getAttribute("data-translate-placeholder");
        if (dict[key] !== undefined) {
            element.placeholder = dict[key];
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

// --- WEBSITE ORDER CALCULATOR & MAILTO SENDER ---
document.addEventListener("DOMContentLoaded", () => {
    const orderForm = document.getElementById("orderForm");
    if (!orderForm) return;

    const featDarkMode = document.getElementById("featDarkMode");
    const featBilingual = document.getElementById("featBilingual");
    const totalPriceEl = document.getElementById("totalPrice");
    const copyOrderBtn = document.getElementById("copyOrderBtn");
    const orderStatus = document.getElementById("orderStatus");
    const allInputs = orderForm.querySelectorAll('input[type="radio"], input[type="checkbox"]');

    function calculateTotal() {
        const selectedSiteEl = orderForm.querySelector('input[name="siteType"]:checked');
        const selectedSeoEl = orderForm.querySelector('input[name="seoOption"]:checked');

        const basePrice = selectedSiteEl ? parseInt(selectedSiteEl.value, 10) : 0;
        const seoPrice = selectedSeoEl ? parseInt(selectedSeoEl.value, 10) : 0;
        const darkPrice = featDarkMode && featDarkMode.checked ? (parseInt(featDarkMode.value, 10) || 0) : 0;
        const langPrice = featBilingual && featBilingual.checked ? (parseInt(featBilingual.value, 10) || 0) : 0;

        const total = basePrice + seoPrice + darkPrice + langPrice;
        if (totalPriceEl) {
            totalPriceEl.textContent = `${total} AED`;
        }
        return total;
    }

    function buildOrderSummary() {
        const titleInput = document.getElementById("projectTitle");
        const descInput = document.getElementById("projectDesc");

        const title = titleInput ? titleInput.value.trim() : "";
        const desc = descInput ? descInput.value.trim() : "";

        const selectedSiteEl = orderForm.querySelector('input[name="siteType"]:checked');
        const selectedSeoEl = orderForm.querySelector('input[name="seoOption"]:checked');

        const selectedSite = selectedSiteEl ? selectedSiteEl.getAttribute("data-name") : "";
        const selectedSeo = selectedSeoEl ? selectedSeoEl.getAttribute("data-name") : "";

        const features = [];
        if (featDarkMode && featDarkMode.checked) features.push("Dark Mode");
        if (featBilingual && featBilingual.checked) features.push("Bilingual (Arabic / English)");
        const featuresText = features.length > 0 ? features.join(", ") : "None";

        const finalPrice = calculateTotal();

        return {
            title,
            desc,
            selectedSite,
            selectedSeo,
            featuresText,
            finalPrice
        };
    }

    allInputs.forEach((input) => input.addEventListener("change", calculateTotal));
    calculateTotal();

    if (copyOrderBtn) {
        copyOrderBtn.addEventListener("click", async () => {
            const { title, desc, selectedSite, selectedSeo, featuresText, finalPrice } = buildOrderSummary();
            const summaryText =
                `To: ahmed013javascript@gmail.com\n` +
                `Subject: New Website Request: ${title || "Custom Project"}\n\n` +
                `Website Title: ${title || "-"}\n` +
                `Category: ${selectedSite}\n` +
                `Extra Features: ${featuresText}\n` +
                `Search Engine Option: ${selectedSeo}\n` +
                `Estimated Final Price: ${finalPrice} AED\n\n` +
                `Project Description:\n${desc || "-"}`;

            try {
                await navigator.clipboard.writeText(summaryText);
                if (orderStatus) {
                    orderStatus.textContent = currentLang === "ar"
                        ? "تم نسخ تفاصيل الطلب! يمكنك لصقها وإرسالها إلى ahmed013javascript@gmail.com"
                        : "Order details copied! You can paste and send them to ahmed013javascript@gmail.com";
                }
            } catch {
                if (orderStatus) {
                    orderStatus.textContent = currentLang === "ar"
                        ? "تعذر النسخ التلقائي؛ جرّب الضغط على زر الإرسال."
                        : "Could not copy automatically; try clicking the send button.";
                }
            }
        });
    }

    orderForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const { title, desc, selectedSite, selectedSeo, featuresText, finalPrice } = buildOrderSummary();
        const recipient = "ahmed013javascript@gmail.com";
        const subject = `New Website Request: ${title || "Custom Project"}`;
        const body =
            `Website Title: ${title || "-"}\n` +
            `Category: ${selectedSite}\n` +
            `Extra Features: ${featuresText}\n` +
            `Search Engine Option: ${selectedSeo}\n` +
            `Estimated Final Price: ${finalPrice} AED\n\n` +
            `Project Description:\n${desc || "-"}`;

        const mailtoUrl =
            `mailto:${encodeURIComponent(recipient)}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoUrl;

        if (orderStatus) {
            orderStatus.textContent = currentLang === "ar"
                ? "تم فتح تطبيق البريد الإلكتروني لتجهيز رسالتك إلى ahmed013javascript@gmail.com."
                : "Your email client has been opened to send your request to ahmed013javascript@gmail.com.";
        }
    });
});