(() => {
  const supported = ["en", "zh", "zh-Hant", "ja"];

  const translations = {
    en: {
      "nav.features": "Features",
      "nav.vision": "Vision",
      "nav.getStarted": "Get Started",
      "nav.privacy": "Privacy",
      "nav.terms": "Terms",
      "nav.home": "Home",
      "hero.title": "Minimal Desktop, Maximum Focus",
      "hero.subtitle":
        "minimalist delivers cohesive icons, widgets, and wallpapers that remove noise and keep only what matters.",
      "hero.primaryCta": "Get the App",
      "hero.secondaryCta": "Explore Features",
      "section.features.title": "Core Features",
      "section.features.subtitle":
        "Designed for clarity and efficiency, so your desktop stays calm and intentional.",
      "feature.icons.title": "Themed Icons",
      "feature.icons.body":
        "Consistent icon packs that unify every app into one visual language.",
      "feature.widgets.title": "Themed Widgets",
      "feature.widgets.body":
        "Widgets that match your theme for clean, readable information.",
      "feature.wallpapers.title": "Themed Wallpapers",
      "feature.wallpapers.body":
        "Curated wallpapers that align with icons and widgets for cohesion.",
      "feature.refresh.title": "Desktop Refresh",
      "feature.refresh.body":
        "Reshape your layout with minimal structure and fewer distractions.",
      "feature.flow.title": "Less Feed, More Flow",
      "feature.flow.body":
        "Step away from noisy streams and return to focused work.",
      "section.vision.title": "Our Vision",
      "section.vision.body":
        "We believe your desktop should feel quiet, balanced, and purpose-built every time you unlock the screen.",
      "section.tutorials.title": "Get Started",
      "section.tutorials.subtitle":
        "Choose a tutorial to learn how to customize your minimalist setup.",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Use",
      "footer.back": "Back to guides",
      "page.home.title": "minimalist | Minimal Desktop",
      "page.home.description":
        "minimalist is a minimal desktop app offering themed icons, widgets, and wallpapers to restore clarity and focus.",
      "page.privacy.title": "Privacy Policy | Minimalist",
      "page.privacy.description":
        "Privacy Policy for minimalist. Learn how we collect, use, and protect information.",
      "page.privacy.heading": "Privacy Policy",
      "page.privacy.updated": "Last Updated: Jan 20, 2026",
      "privacy.intro":
        "This Privacy Policy explains how minimalist (\"we,\" \"us,\" or \"our\") collects, uses, and protects information when you use the minimalist app, website, and related services (collectively, the \"Service\").",
      "privacy.collect.title": "Information We Collect",
      "privacy.collect.body":
        "We collect information in the following ways:",
      "privacy.collect.item1":
        "Information you provide: If you contact us or request support, we may collect your email address and the content of your message.",
      "privacy.collect.item2":
        "Device and usage data: The app may collect basic device information (such as device model, operating system version, language, and app version) and usage analytics (such as feature usage and performance metrics).",
      "privacy.collect.item3":
        "Diagnostics and crash data: We may receive crash logs and diagnostic data to improve stability and fix issues.",
      "privacy.collect.item4":
        "Content delivery logs: When downloading themes, widgets, or wallpapers, our hosting providers may process standard log data such as IP address, request time, and file requested.",
      "privacy.use.title": "How We Use Information",
      "privacy.use.item1":
        "Provide and improve themed icons, widgets, and wallpaper content.",
      "privacy.use.item2":
        "Maintain performance, reliability, and security of the Service.",
      "privacy.use.item3":
        "Respond to inquiries and provide customer support.",
      "privacy.use.item4":
        "Analyze usage trends to improve user experience.",
      "privacy.share.title": "How We Share Information",
      "privacy.share.body":
        "We do not sell your personal information. We may share data with:",
      "privacy.share.item1":
        "Service providers: Hosting, analytics, and support tools that help us operate the Service.",
      "privacy.share.item2":
        "Legal requirements: When required by law, regulation, or legal process.",
      "privacy.share.item3":
        "Business transfers: If we undergo a merger, acquisition, or asset sale, information may be transferred.",
      "privacy.retention.title": "Data Retention",
      "privacy.retention.body":
        "We retain personal information only as long as needed to provide the Service, comply with legal obligations, resolve disputes, and enforce agreements. Diagnostic data may be retained for a shorter period.",
      "privacy.security.title": "Security",
      "privacy.security.body":
        "We use reasonable administrative, technical, and physical safeguards to protect information. No method of transmission or storage is 100% secure, and we cannot guarantee absolute security.",
      "privacy.rights.title": "Your Choices and Rights",
      "privacy.rights.item1":
        "You may opt out of analytics where the platform provides controls.",
      "privacy.rights.item2":
        "You can request access, correction, or deletion of your information.",
      "privacy.rights.item3":
        "You can contact us to withdraw consent where consent is the legal basis for processing.",
      "privacy.children.title": "Children's Privacy",
      "privacy.children.body":
        "The Service is not directed to children under 13, and we do not knowingly collect personal information from children. If you believe a child has provided information, please contact us.",
      "privacy.transfer.title": "International Transfers",
      "privacy.transfer.body":
        "Your information may be processed in countries other than your own. We take steps to ensure appropriate protections for international transfers.",
      "privacy.changes.title": "Changes to This Policy",
      "privacy.changes.body":
        "We may update this Privacy Policy from time to time. The updated version will be posted on this page, with the revision date updated above.",
      "privacy.contact.title": "Contact Us",
      "privacy.contact.body":
        "If you have questions about this Privacy Policy, please email <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a>.",
      "page.terms.title": "Terms of Use | Minimalist",
      "page.terms.description":
        "Terms of Use for minimalist. Read the conditions for using the service.",
      "page.terms.heading": "Terms of Use",
      "page.terms.updated": "Last Updated: Jan 20, 2026",
      "terms.intro":
        "Welcome to minimalist. By accessing or using the Service, you agree to these Terms of Use (\"Terms\"). If you do not agree, do not use the Service.",
      "terms.service.title": "About the Service",
      "terms.service.body":
        "minimalist provides themed icons, widgets, and wallpapers to help you create a calm, minimal desktop experience. Features may change over time.",
      "terms.eligibility.title": "Eligibility",
      "terms.eligibility.body":
        "You must be at least 13 years old to use the Service. If you are under 18, you must have permission from a parent or legal guardian.",
      "terms.license.title": "License",
      "terms.license.body":
        "We grant you a limited, non-exclusive, non-transferable, revocable license to use the Service for personal, non-commercial purposes, subject to these Terms.",
      "terms.restrictions.title": "Restrictions",
      "terms.restrictions.item1":
        "Do not copy, resell, or distribute assets without permission.",
      "terms.restrictions.item2":
        "Do not reverse engineer, decompile, or attempt to bypass security.",
      "terms.restrictions.item3":
        "Do not use the Service for unlawful or harmful activities.",
      "terms.thirdparty.title": "Third-Party Services",
      "terms.thirdparty.body":
        "The Service may rely on third-party tools for hosting, analytics, or support. Your use of those services is subject to their terms and privacy policies.",
      "terms.payments.title": "Payments and Subscriptions",
      "terms.payments.body":
        "If paid features are offered, prices and billing terms will be disclosed at purchase. Subscriptions, if any, are managed through the app store and are subject to the store's payment policies.",
      "terms.ip.title": "Intellectual Property",
      "terms.ip.body":
        "The Service and all related content are owned by minimalist or its licensors and protected by intellectual property laws. All rights not expressly granted are reserved.",
      "terms.disclaimer.title": "Disclaimer",
      "terms.disclaimer.body":
        "The Service is provided \"as is\" and \"as available\" without warranties of any kind. We do not guarantee that the Service will be uninterrupted or error-free.",
      "terms.liability.title": "Limitation of Liability",
      "terms.liability.body":
        "To the maximum extent permitted by law, minimalist will not be liable for indirect, incidental, special, consequential, or punitive damages arising out of your use of the Service.",
      "terms.termination.title": "Termination",
      "terms.termination.body":
        "We may suspend or terminate access to the Service if you violate these Terms or if required to do so by law.",
      "terms.changes.title": "Changes to These Terms",
      "terms.changes.body":
        "We may update these Terms from time to time. The updated version will be posted on this page with the revised date.",
      "terms.contact.title": "Contact Us",
      "terms.contact.body":
        "If you have questions about these Terms, please email <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a>."
    },
    zh: {
      "nav.features": "功能",
      "nav.vision": "理念",
      "nav.getStarted": "开始使用",
      "nav.privacy": "隐私政策",
      "nav.terms": "用户协议",
      "nav.home": "首页",
      "hero.title": "极简桌面，从此更专注",
      "hero.subtitle":
        "minimalist 为你的桌面提供统一风格的图标、组件与壁纸，去除噪音，留下真正重要的信息。",
      "hero.primaryCta": "获取应用",
      "hero.secondaryCta": "查看功能",
      "section.features.title": "核心功能",
      "section.features.subtitle": "围绕极简与效率设计，让桌面更清晰有序。",
      "feature.icons.title": "主题图标",
      "feature.icons.body": "统一风格的图标素材，让每个应用都融入整体设计。",
      "feature.widgets.title": "主题组件",
      "feature.widgets.body": "与主题匹配的组件，信息展示更清爽。",
      "feature.wallpapers.title": "主题壁纸",
      "feature.wallpapers.body": "精选壁纸与图标、组件相呼应，保持视觉一致性。",
      "feature.refresh.title": "桌面重塑",
      "feature.refresh.body": "用极简风格重塑桌面层级，减少干扰，提升专注。",
      "feature.flow.title": "远离信息流",
      "feature.flow.body": "屏蔽杂乱信息流，帮助你更快进入高效状态。",
      "section.vision.title": "我们的理念",
      "section.vision.body":
        "我们希望你的桌面回归本质：安静、清晰、每次点亮都舒适。",
      "section.tutorials.title": "开始使用",
      "section.tutorials.subtitle": "选择一个教程，快速完成极简桌面设置。",
      "footer.privacy": "隐私政策",
      "footer.terms": "用户协议",
      "footer.back": "返回使用教程",
      "page.home.title": "minimalist | 极简桌面",
      "page.home.description":
        "minimalist 是一款极简桌面应用，提供主题图标、组件与壁纸，重塑桌面秩序与专注。",
      "page.privacy.title": "隐私政策 | 极简桌面",
      "page.privacy.description": "minimalist 隐私政策，说明我们如何处理你的数据。",
      "page.privacy.heading": "隐私政策",
      "page.privacy.updated": "最后更新：2026 年 1 月 20 日",
      "privacy.intro":
        "本隐私政策说明 minimalist（“我们”）在你使用应用、网站及相关服务（统称“服务”）时如何收集、使用与保护信息。",
      "privacy.collect.title": "我们收集的信息",
      "privacy.collect.body": "我们可能通过以下方式收集信息：",
      "privacy.collect.item1":
        "你提供的信息：当你联系我们或寻求支持时，我们可能收集你的邮箱及消息内容。",
      "privacy.collect.item2":
        "设备与使用数据：应用可能收集设备信息（如设备型号、系统版本、语言、应用版本）以及使用分析（如功能使用与性能指标）。",
      "privacy.collect.item3":
        "诊断与崩溃数据：我们可能收到崩溃日志和诊断数据以提升稳定性。",
      "privacy.collect.item4":
        "内容分发日志：下载主题、组件或壁纸时，托管服务可能处理 IP、请求时间和文件等日志。",
      "privacy.use.title": "信息的使用方式",
      "privacy.use.item1": "提供并改进主题图标、组件与壁纸内容。",
      "privacy.use.item2": "维护服务的性能、稳定性与安全性。",
      "privacy.use.item3": "回应咨询并提供客户支持。",
      "privacy.use.item4": "分析使用趋势以优化体验。",
      "privacy.share.title": "信息的共享",
      "privacy.share.body": "我们不会出售你的个人信息。我们可能与以下对象共享数据：",
      "privacy.share.item1":
        "服务提供商：用于托管、分析与支持的第三方工具。",
      "privacy.share.item2": "法律要求：因法律、法规或司法程序要求而披露。",
      "privacy.share.item3":
        "业务转移：如发生合并、收购或资产转移，信息可能随业务转移。",
      "privacy.retention.title": "数据保留",
      "privacy.retention.body":
        "我们仅在提供服务、履行法律义务、解决争议及执行协议所需的期限内保留信息。诊断数据可能保留更短时间。",
      "privacy.security.title": "安全",
      "privacy.security.body":
        "我们采取合理的管理、技术与物理措施保护信息安全，但任何传输或存储方式都无法保证 100% 安全。",
      "privacy.rights.title": "你的选择与权利",
      "privacy.rights.item1": "你可以在平台提供的设置中选择退出分析。",
      "privacy.rights.item2": "你可以请求访问、更正或删除你的信息。",
      "privacy.rights.item3": "在以同意为依据的处理场景下，你可以撤回同意。",
      "privacy.children.title": "未成年人隐私",
      "privacy.children.body":
        "本服务不面向 13 岁以下儿童，我们不会有意收集其个人信息。如你认为有儿童提供了信息，请联系我们。",
      "privacy.transfer.title": "国际数据传输",
      "privacy.transfer.body":
        "你的信息可能在你所在国家/地区之外处理，我们会采取适当措施确保跨境传输保护。",
      "privacy.changes.title": "政策变更",
      "privacy.changes.body":
        "我们可能不时更新本政策，更新版本会发布在本页面并更新日期。",
      "privacy.contact.title": "联系我们",
      "privacy.contact.body":
        "如有任何问题，请发送邮件至 <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a>。",
      "page.terms.title": "用户协议 | 极简桌面",
      "page.terms.description": "minimalist 用户协议，说明使用产品的基本条款。",
      "page.terms.heading": "用户协议",
      "page.terms.updated": "最后更新：2026 年 1 月 20 日",
      "terms.intro":
        "欢迎使用 minimalist。访问或使用本服务即表示你同意本协议。如不同意，请勿使用。",
      "terms.service.title": "服务内容",
      "terms.service.body":
        "minimalist 提供主题图标、组件与壁纸，帮助你构建极简桌面体验。功能可能会调整或更新。",
      "terms.eligibility.title": "使用资格",
      "terms.eligibility.body":
        "你需年满 13 周岁方可使用本服务；未满 18 周岁需征得监护人同意。",
      "terms.license.title": "许可",
      "terms.license.body":
        "我们授予你有限的、非独占、不可转让、可撤销的许可，用于个人非商业用途。",
      "terms.restrictions.title": "使用限制",
      "terms.restrictions.item1": "未经许可不得复制、转售或分发素材。",
      "terms.restrictions.item2": "不得反向工程、反编译或绕过安全措施。",
      "terms.restrictions.item3": "不得用于任何违法或有害活动。",
      "terms.thirdparty.title": "第三方服务",
      "terms.thirdparty.body":
        "服务可能依赖第三方的托管、分析或支持工具，你的使用受其条款与隐私政策约束。",
      "terms.payments.title": "付费与订阅",
      "terms.payments.body":
        "如提供付费功能，将在购买时说明价格与计费条款。订阅（如有）由应用商店管理并遵循其规则。",
      "terms.ip.title": "知识产权",
      "terms.ip.body":
        "服务及相关内容归 minimalist 或其许可方所有，受知识产权法保护。未明确授予的权利均保留。",
      "terms.disclaimer.title": "免责声明",
      "terms.disclaimer.body":
        "服务按“现状”与“可用”提供，我们不保证服务始终可用或无错误。",
      "terms.liability.title": "责任限制",
      "terms.liability.body":
        "在法律允许范围内，minimalist 不对因使用服务产生的间接、附带、特殊或惩罚性损失负责。",
      "terms.termination.title": "终止",
      "terms.termination.body":
        "如你违反本协议或法律要求，我们可暂停或终止服务。",
      "terms.changes.title": "协议变更",
      "terms.changes.body":
        "我们可能不时更新本协议，更新版本将发布于本页面并注明日期。",
      "terms.contact.title": "联系我们",
      "terms.contact.body":
        "如有任何问题，请发送邮件至 <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a>。"
    },
    "zh-Hant": {
      "nav.features": "功能",
      "nav.vision": "理念",
      "nav.getStarted": "開始使用",
      "nav.privacy": "隱私權政策",
      "nav.terms": "使用條款",
      "nav.home": "首頁",
      "hero.title": "極簡桌面，從此更專注",
      "hero.subtitle": "minimalist 為你的桌面提供統一風格的圖像、小工具與背景圖片，去除噪音，留下真正重要的資訊。",
      "hero.primaryCta": "取得 App",
      "hero.secondaryCta": "檢視功能",
      "section.features.title": "核心功能",
      "section.features.subtitle": "圍繞極簡與效率設計，讓桌面更清晰有序。",
      "feature.icons.title": "主題圖像",
      "feature.icons.body": "統一風格的圖像素材，讓每個 App 都融入整體設計。",
      "feature.widgets.title": "主題小工具",
      "feature.widgets.body": "小工具與主題相互呼應，資訊一目了然。",
      "feature.wallpapers.title": "主題背景圖片",
      "feature.wallpapers.body": "精選背景圖片與圖像、小工具相呼應，保持視覺一致性。",
      "feature.refresh.title": "桌面重塑",
      "feature.refresh.body": "用極簡風格重塑桌面層級，減少干擾，提升專注。",
      "feature.flow.title": "遠離資訊流",
      "feature.flow.body": "屏蔽雜亂資訊流，幫助你更快進入高效狀態。",
      "section.vision.title": "我們的理念",
      "section.vision.body": "讓桌面回歸簡單，每次點亮螢幕，都能看清重要的事。",
      "section.tutorials.title": "開始使用",
      "section.tutorials.subtitle": "選擇一個教學，快速完成極簡桌面設定。",
      "footer.privacy": "隱私權政策",
      "footer.terms": "使用條款",
      "footer.back": "返回使用教學",
      "page.home.title": "minimalist | 極簡桌面",
      "page.home.description": "minimalist 是一款極簡桌面 App，提供主題圖像、小工具與背景圖片，重塑桌面秩序與專注。",
      "page.privacy.title": "隱私權政策 | 極簡桌面",
      "page.privacy.description": "minimalist 隱私權政策，說明我們如何處理你的資料。",
      "page.privacy.heading": "隱私權政策",
      "page.privacy.updated": "最後更新：2026 年 1 月 20 日",
      "privacy.intro": "本隱私權政策說明 minimalist（「我們」）在你使用 App、網站及相關服務（統稱「服務」）時如何收集、使用與保護資訊。",
      "privacy.collect.title": "我們收集的資訊",
      "privacy.collect.body": "我們可能透過以下方式收集資訊：",
      "privacy.collect.item1": "你提供的資訊：當你聯絡我們或尋求支援時，我們可能收集你的電子郵件及訊息內容。",
      "privacy.collect.item2": "裝置與使用資料：App 可能收集裝置資訊（如裝置型號、系統版本、語言、App 版本）以及使用分析（如功能使用與效能指標）。",
      "privacy.collect.item3": "診斷與崩潰資料：我們可能收到崩潰記錄和診斷資料以提升穩定性。",
      "privacy.collect.item4": "內容分發記錄：下載主題、小工具或背景圖片時，託管服務可能處理 IP、請求時間和檔案等記錄。",
      "privacy.use.title": "資訊的使用方式",
      "privacy.use.item1": "提供並改進主題圖像、小工具與背景圖片內容。",
      "privacy.use.item2": "維護服務的效能、穩定性與安全性。",
      "privacy.use.item3": "回應諮詢並提供客戶支援。",
      "privacy.use.item4": "分析使用趨勢以改善使用體驗。",
      "privacy.share.title": "資訊的共享",
      "privacy.share.body": "我們不會出售你的個人資料。我們可能與以下對象共享資料：",
      "privacy.share.item1": "服務供應商：用於託管、分析與支援的第三方工具。",
      "privacy.share.item2": "法律要求：因法律、法規或司法程序要求而揭露。",
      "privacy.share.item3": "業務轉移：如發生合併、收購或資產轉移，資訊可能隨業務轉移。",
      "privacy.retention.title": "資料保留",
      "privacy.retention.body": "我們僅在提供服務、履行法律義務、解決爭議及執行協議所需的期限內保留資訊。診斷資料可能保留更短時間。",
      "privacy.security.title": "安全",
      "privacy.security.body": "我們採取合理的管理、技術與實體措施保護資訊安全，但任何傳輸或儲存方式都無法保證 100% 安全。",
      "privacy.rights.title": "你的選擇與權利",
      "privacy.rights.item1": "你可以在平台提供的設定中選擇退出分析。",
      "privacy.rights.item2": "你可以請求取用、更正或刪除你的資訊。",
      "privacy.rights.item3": "若我們根據你的同意處理資料，你可以撤回同意。",
      "privacy.children.title": "未成年人隱私權",
      "privacy.children.body": "本服務不面向 13 歲以下兒童，我們不會有意收集其個人資料。如你認為有兒童提供了資訊，請聯絡我們。",
      "privacy.transfer.title": "國際資料傳輸",
      "privacy.transfer.body": "你的資訊可能在你所在國家/地區之外處理，我們會採取適當措施確保跨境傳輸保護。",
      "privacy.changes.title": "政策變更",
      "privacy.changes.body": "我們可能不時更新本政策，更新版本會發布在本頁面並更新日期。",
      "privacy.contact.title": "聯絡我們",
      "privacy.contact.body": "如有任何問題，請傳送郵件至 <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a>。",
      "page.terms.title": "使用條款 | 極簡桌面",
      "page.terms.description": "minimalist 使用條款，說明使用產品的基本條款。",
      "page.terms.heading": "使用條款",
      "page.terms.updated": "最後更新：2026 年 1 月 20 日",
      "terms.intro": "歡迎使用 minimalist。取用或使用本服務即表示你同意本協議。如不同意，請勿使用。",
      "terms.service.title": "服務內容",
      "terms.service.body": "minimalist 提供主題圖像、小工具與背景圖片，幫助你打造極簡桌面體驗。功能可能會調整或更新。",
      "terms.eligibility.title": "使用資格",
      "terms.eligibility.body": "你需年滿 13 歲方可使用本服務；未滿 18 歲需徵得監護人同意。",
      "terms.license.title": "授權",
      "terms.license.body": "我們授予你有限的、非獨佔、不可轉讓、可撤銷的授權，用於個人非商業用途。",
      "terms.restrictions.title": "使用限制",
      "terms.restrictions.item1": "未經授權不得拷貝、轉售或分發素材。",
      "terms.restrictions.item2": "不得反向工程、反編譯或繞過安全措施。",
      "terms.restrictions.item3": "不得用於任何違法或有害活動。",
      "terms.thirdparty.title": "第三方服務",
      "terms.thirdparty.body": "服務可能依賴第三方的託管、分析或支援工具，你的使用受其條款與隱私權政策約束。",
      "terms.payments.title": "付費與訂閱",
      "terms.payments.body": "如提供付費功能，將在購買時說明價格與計費條款。訂閱（如有）由 App Store 管理並遵循其規則。",
      "terms.ip.title": "智慧財產權",
      "terms.ip.body": "服務及相關內容歸 minimalist 或其授權人所有，受智慧財產權法保護。未明確授予的權利均保留。",
      "terms.disclaimer.title": "免責聲明",
      "terms.disclaimer.body": "服務依現況及可用狀態提供，我們不保證服務始終可用或無錯誤。",
      "terms.liability.title": "責任限制",
      "terms.liability.body": "在法律允許範圍內，minimalist 不對因使用服務產生的間接、附帶、特殊或懲罰性損失負責。",
      "terms.termination.title": "終止",
      "terms.termination.body": "如你違反本協議或法律要求，我們可暫停或終止服務。",
      "terms.changes.title": "協議變更",
      "terms.changes.body": "我們可能不時更新本協議，更新版本將發布於本頁面並註明日期。",
      "terms.contact.title": "聯絡我們",
      "terms.contact.body": "如有任何問題，請傳送郵件至 <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a>。"
    },
    ja: {
      "nav.features": "機能",
      "nav.vision": "理念",
      "nav.getStarted": "はじめに",
      "nav.privacy": "プライバシー",
      "nav.terms": "利用規約",
      "nav.home": "ホーム",
      "hero.title": "最小のデスクトップ、最大の集中力",
      "hero.subtitle":
        "minimalist は統一されたアイコン・ウィジェット・壁紙でノイズを減らし、本当に必要な情報だけを残します。",
      "hero.primaryCta": "アプリを入手",
      "hero.secondaryCta": "機能を見る",
      "section.features.title": "主な機能",
      "section.features.subtitle": "シンプルで効率的なデスクトップを実現します。",
      "feature.icons.title": "テーマアイコン",
      "feature.icons.body": "統一感あるアイコンでアプリを一つの世界観に。",
      "feature.widgets.title": "テーマウィジェット",
      "feature.widgets.body": "テーマに合わせたウィジェットで情報をすっきり表示。",
      "feature.wallpapers.title": "テーマ壁紙",
      "feature.wallpapers.body": "アイコンやウィジェットと調和する壁紙を提供。",
      "feature.refresh.title": "デスクトップの再構成",
      "feature.refresh.body": "ミニマルな構成で階層を整理し集中力を向上。",
      "feature.flow.title": "情報のノイズを減らす",
      "feature.flow.body": "雑多な情報から距離を置き、作業に集中できます。",
      "section.vision.title": "私たちの理念",
      "section.vision.body":
        "毎回画面を開くたびに、静かで整った心地よさを感じられるデスクトップを目指します。",
      "section.tutorials.title": "はじめに",
      "section.tutorials.subtitle": "チュートリアルを選んでセットアップを始めましょう。",
      "footer.privacy": "プライバシーポリシー",
      "footer.terms": "利用規約",
      "footer.back": "使い方に戻る",
      "page.home.title": "minimalist | ミニマルデスクトップ",
      "page.home.description":
        "minimalist はテーマアイコン、ウィジェット、壁紙で集中できるデスクトップ体験を提供します。",
      "page.privacy.title": "プライバシーポリシー | Minimalist",
      "page.privacy.description":
        "minimalist のプライバシーポリシー。情報の収集・利用・保護について説明します。",
      "page.privacy.heading": "プライバシーポリシー",
      "page.privacy.updated": "最終更新日：2026年1月20日",
      "privacy.intro":
        "本プライバシーポリシーは、minimalist（「当社」）がアプリ、ウェブサイトおよび関連サービス（総称「サービス」）の提供において、情報をどのように収集・使用・保護するかを説明します。",
      "privacy.collect.title": "収集する情報",
      "privacy.collect.body": "当社は以下の方法で情報を収集します。",
      "privacy.collect.item1":
        "提供情報：お問い合わせやサポート依頼時に、メールアドレスやメッセージ内容を収集する場合があります。",
      "privacy.collect.item2":
        "端末・利用データ：端末情報（端末モデル、OS、言語、アプリ版本）および使用分析（機能利用、性能指標）を収集する場合があります。",
      "privacy.collect.item3":
        "診断・クラッシュデータ：安定性向上のためクラッシュログ等を受け取る場合があります。",
      "privacy.collect.item4":
        "配信ログ：テーマ・ウィジェット・壁紙のダウンロード時に、IP、リクエスト時間、ファイルなどのログが処理される場合があります。",
      "privacy.use.title": "情報の利用目的",
      "privacy.use.item1": "テーマアイコン、ウィジェット、壁紙の提供と改善。",
      "privacy.use.item2": "サービスの性能・信頼性・安全性の維持。",
      "privacy.use.item3": "お問い合わせへの対応とサポート提供。",
      "privacy.use.item4": "利用傾向の分析による体験の改善。",
      "privacy.share.title": "情報の共有",
      "privacy.share.body":
        "当社は個人情報を販売しません。以下の相手と共有する場合があります。",
      "privacy.share.item1":
        "サービス提供者：ホスティング、分析、サポートのためのツール。",
      "privacy.share.item2": "法的要件：法律や規制、法的手続きによる要求。",
      "privacy.share.item3":
        "事業移転：合併、買収、資産譲渡などに伴う情報移転。",
      "privacy.retention.title": "データ保存",
      "privacy.retention.body":
        "サービス提供、法令遵守、紛争解決、契約履行に必要な期間のみ保存します。診断データはより短期間保存される場合があります。",
      "privacy.security.title": "セキュリティ",
      "privacy.security.body":
        "合理的な管理・技術・物理的対策を講じますが、100%の安全性は保証できません。",
      "privacy.rights.title": "ユーザーの選択と権利",
      "privacy.rights.item1": "プラットフォームが提供する場合、分析のオプトアウトが可能です。",
      "privacy.rights.item2": "情報へのアクセス、訂正、削除を請求できます。",
      "privacy.rights.item3": "同意を法的根拠とする処理では、同意の撤回が可能です。",
      "privacy.children.title": "子どものプライバシー",
      "privacy.children.body":
        "本サービスは13歳未満を対象としておらず、意図的に個人情報を収集しません。該当する情報がある場合はご連絡ください。",
      "privacy.transfer.title": "国際移転",
      "privacy.transfer.body":
        "情報は居住国以外で処理される場合があります。適切な保護措置を講じます。",
      "privacy.changes.title": "ポリシーの変更",
      "privacy.changes.body":
        "本ポリシーは随時更新され、更新版は本ページに掲載されます。",
      "privacy.contact.title": "お問い合わせ",
      "privacy.contact.body":
        "本ポリシーに関するお問い合わせは <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a> までご連絡ください。",
      "page.terms.title": "利用規約 | Minimalist",
      "page.terms.description":
        "minimalist の利用規約。サービスの利用条件を説明します。",
      "page.terms.heading": "利用規約",
      "page.terms.updated": "最終更新日：2026年1月20日",
      "terms.intro":
        "minimalist をご利用いただきありがとうございます。本サービスを利用することで本規約に同意したものとみなされます。同意しない場合は利用しないでください。",
      "terms.service.title": "サービス内容",
      "terms.service.body":
        "minimalist はテーマアイコン、ウィジェット、壁紙を提供し、ミニマルなデスクトップ体験を支援します。機能は随時変更される場合があります。",
      "terms.eligibility.title": "利用資格",
      "terms.eligibility.body":
        "13歳以上であることが必要です。18歳未満の場合は保護者の同意が必要です。",
      "terms.license.title": "ライセンス",
      "terms.license.body":
        "個人の非商用目的に限り、限定的・非独占・譲渡不可・取消可能なライセンスを付与します。",
      "terms.restrictions.title": "禁止事項",
      "terms.restrictions.item1": "許可なく素材をコピー、再販、配布しないこと。",
      "terms.restrictions.item2": "リバースエンジニアリングやセキュリティ回避をしないこと。",
      "terms.restrictions.item3": "違法または有害な目的で使用しないこと。",
      "terms.thirdparty.title": "第三者サービス",
      "terms.thirdparty.body":
        "サービスは第三者のホスティングや分析ツールに依存する場合があります。利用は各社の規約に従います。",
      "terms.payments.title": "支払いとサブスクリプション",
      "terms.payments.body":
        "有料機能が提供される場合、価格と請求条件は購入時に提示されます。サブスクリプションはアプリストアの規約に従います。",
      "terms.ip.title": "知的財産",
      "terms.ip.body":
        "サービスおよび関連コンテンツの権利は minimalist またはライセンサーに帰属します。",
      "terms.disclaimer.title": "免責事項",
      "terms.disclaimer.body":
        "サービスは現状有姿で提供され、継続性や無障害性を保証しません。",
      "terms.liability.title": "責任の制限",
      "terms.liability.body":
        "法律が許す範囲で、間接的・付随的・特別・結果的損害について当社は責任を負いません。",
      "terms.termination.title": "終了",
      "terms.termination.body":
        "本規約違反や法的要請がある場合、サービスを停止または終了することがあります。",
      "terms.changes.title": "規約の変更",
      "terms.changes.body":
        "本規約は随時更新され、更新版は本ページに掲載されます。",
      "terms.contact.title": "お問い合わせ",
      "terms.contact.body":
        "本規約に関するお問い合わせは <a href=\"mailto:hello@minimalist.app\">hello@minimalist.app</a> までご連絡ください。"
    }
  };

  const home = {
    "en": {
        "brand": "Minimalist",
        "switch.en": "Switch to English",
        "switch.zh": "Switch to Simplified Chinese",
        "switch.zh-Hant": "Switch to Traditional Chinese",
        "switch.ja": "Switch to Japanese",
        "icon.Maps": "Maps",
        "icon.Photos": "Photos",
        "icon.Reminders": "Reminders",
        "icon.Files": "Files",
        "icon.Messages": "Messages",
        "guide.icons": "Customize app icons",
        "guide.widgets": "Add a widget and choose a design",
        "guide.launch": "Open an app from a widget",
        "guide.wallpaper": "Automate wallpaper changes",
        "guide.todo": "Update a to-do wallpaper automatically",
        "new.guides": "Guides",
        "new.download": "Get it on the App Store",
        "page.landing.title": "Minimalist — Your Home Screen, back to basics",
        "page.landing.description": "Build a quieter iPhone Home Screen with matching icons, wallpaper and widgets you can read at a glance.",
        "new.first": "Your Home Screen,",
        "new.last": "back to basics.",
        "new.tag": "Just what you need, right where you need it.",
        "new.open": "Unfolded",
        "new.fold": "Folded",
        "new.match": "Matching wallpaper",
        "new.white": "White wallpaper",
        "new.layout": "Four apps for a shoot.",
        "new.shoot": "Maps to find the entrance. Reminders to check my gear. Files for the storyboard. Photos to review each take. Safari and Messages stay in the Dock so I can reach them from any page.",
        "new.paper": "Match the wallpaper to the icons and their edges disappear.",
        "new.save": "Save wallpaper",
        "new.life": "Room for a little life.",
        "new.moon": "The moon behind the cat follows the lunar cycle. Hide the text and see tonight’s moon at a glance."
    },
    "zh": {
        "brand": "极简桌面",
        "switch.en": "切换到英文",
        "switch.zh": "切换到简体中文",
        "switch.zh-Hant": "切换到繁体中文",
        "switch.ja": "切换到日文",
        "icon.Maps": "地图",
        "icon.Photos": "照片",
        "icon.Reminders": "提醒事项",
        "icon.Files": "文件",
        "icon.Messages": "信息",
        "guide.icons": "用快捷指令自定义 App 图标",
        "guide.widgets": "添加小组件并选择款式",
        "guide.launch": "轻点小组件打开 App",
        "guide.wallpaper": "自动更换壁纸",
        "guide.todo": "自动更新待办壁纸",
        "new.guides": "使用教程",
        "new.download": "在 App Store 下载",
        "page.landing.title": "极简桌面 · 让桌面返璞归真",
        "page.landing.description": "用同色壁纸、细描边图标和会动的小组件，给常用的 App 留个顺手的位置。",
        "new.first": "让桌面",
        "new.last": "返璞归真。",
        "new.tag": "简约而不简单。",
        "new.open": "展开",
        "new.fold": "合上",
        "new.match": "同色壁纸",
        "new.white": "白色壁纸",
        "new.layout": "首页，只留今天要用的。",
        "new.shoot": "拍摄日，用地图找路，用提醒事项核对器材。文件里有分镜，照片里能回看刚拍的片段。查资料、回消息，在哪一页都要用，Safari 和信息就留在 Dock。",
        "new.paper": "壁纸和图标选同一个底色，图标的边界就淡了。",
        "new.save": "保存同色壁纸",
        "new.life": "留一点空，也留一点生动。",
        "new.moon": "黑猫身后的月亮，随月相盈亏。藏起文字，也能一眼看懂今晚的月色。"
    },
    "zh-Hant": {
        "brand": "極簡桌面",
        "switch.en": "切換至英文",
        "switch.zh": "切換至簡體中文",
        "switch.ja": "切換至日文",
        "icon.Maps": "地圖",
        "icon.Photos": "照片",
        "icon.Reminders": "提醒事項",
        "icon.Files": "檔案",
        "icon.Messages": "訊息",
        "guide.icons": "用捷徑自訂 App 圖像",
        "guide.widgets": "加入小工具並選擇款式",
        "guide.launch": "點一下小工具來開啟 App",
        "guide.wallpaper": "自動更換背景圖片",
        "guide.todo": "自動更新待辦事項背景圖片",
        "new.guides": "使用教學",
        "new.download": "在 App Store 下載",
        "page.landing.title": "極簡桌面 · 讓桌面返璞歸真",
        "page.landing.description": "搭配同色背景圖片、細線條圖像和動態小工具，讓常用的 App 觸手可及。",
        "new.first": "讓桌面",
        "new.last": "返璞歸真。",
        "new.tag": "簡約而不簡單。",
        "new.open": "展開",
        "new.fold": "合上",
        "new.match": "同色背景",
        "new.white": "白色背景",
        "new.layout": "第一頁，只留今天會用到的。",
        "new.shoot": "拍攝當天，用「地圖」找路，用「提醒事項」核對器材。打開「檔案」看分鏡，再到「照片」回看剛拍的片段。查資料、回訊息，哪一頁都用得到，就讓 Safari 和「訊息」留在 Dock。",
        "new.paper": "讓背景圖片和 App 圖像用上同一種底色，邊界就自然淡去。",
        "new.save": "儲存同色背景圖片",
        "new.life": "留一點空白，添一點生動。",
        "new.moon": "黑貓身後的月亮，跟著月相盈虧。隱藏文字，今晚的月色依然一目了然。",
        "switch.zh-Hant": "切換至繁體中文"
    },
    "ja": {
        "brand": "Minimalist",
        "switch.en": "英語に切り替える",
        "switch.zh": "簡体字中国語に切り替える",
        "switch.zh-Hant": "繁体字中国語に切り替える",
        "switch.ja": "日本語に切り替える",
        "icon.Maps": "マップ",
        "icon.Photos": "写真",
        "icon.Reminders": "リマインダー",
        "icon.Files": "ファイル",
        "icon.Messages": "メッセージ",
        "guide.icons": "アプリアイコンを変更する",
        "guide.widgets": "ウィジェットを追加してデザインを選ぶ",
        "guide.launch": "ウィジェットからアプリを開く",
        "guide.wallpaper": "壁紙を自動で変更する",
        "guide.todo": "ToDo 壁紙を自動で更新する",
        "new.guides": "使い方",
        "new.download": "App Store でダウンロード",
        "page.landing.title": "Minimalist · ホーム画面をシンプルに",
        "page.landing.description": "アイコンと壁紙の色を揃え、よく使うアプリと小さな動きをホーム画面に。",
        "new.first": "ホーム画面を、",
        "new.last": "もっとシンプルに。",
        "new.tag": "必要なものが、自然と手に届く。",
        "new.open": "開いたとき",
        "new.fold": "閉じたとき",
        "new.match": "同じ色の壁紙",
        "new.white": "白い壁紙",
        "new.layout": "撮影の日は、4つだけ。",
        "new.shoot": "マップで入口を探し、リマインダーで機材を確認。ファイルで絵コンテを見て、写真で撮影した映像を見返します。どのページでも使う Safari とメッセージは Dock に。",
        "new.paper": "壁紙とアイコンの背景色を揃えると、四角い枠が消えます。",
        "new.save": "壁紙を保存",
        "new.life": "余白に、小さな動きを。",
        "new.moon": "黒猫の後ろの月は、実際の月に合わせて満ち欠けします。文字を隠しても、今夜の月の形がひと目でわかります。"
    }
};
  for (const lang of supported) Object.assign(translations[lang], home[lang]);

  const guides = {
    "guide.icons": {"en": "customicon_en.html", "zh": "customicon_cn.html", "zh-Hant": "customicon_tw.html", "ja": "customicon_jp.html"},
    "guide.widgets": {"en": "how_to_add_widgets.html", "zh": "add_widgets_cn.html", "zh-Hant": "add_widgets_tw.html", "ja": "add_widgets_jp.html"},
    "guide.launch": {"en": "widget_tap_open_app_en.html", "zh": "widget_tap_open_app_cn.html", "zh-Hant": "widget_tap_open_app_tw.html", "ja": "widget_tap_open_app_jp.html"},
    "guide.wallpaper": {"en": "configure_wallpaper_shortcuts_en.html", "zh": "configure_wallpaper_shortcuts_cn.html", "zh-Hant": "configure_wallpaper_shortcuts_tw.html", "ja": "configure_wallpaper_shortcuts_jp.html"},
    "guide.todo": {"en": "todo_wallpaper_en.html", "zh": "todo_wallpaper_cn.html", "zh-Hant": "todo_wallpaper_tw.html", "ja": "todo_wallpaper_jp.html"},
  };
  const filename = location.pathname.split("/").pop();
  const guide = Object.values(guides).find(pages => Object.values(pages).includes(filename));
  const params = new URLSearchParams(location.search);
  const languageFor = (tag) => {
    if (!tag) return;
    try {
      const locale = new Intl.Locale(tag.replace(/_/g, "-"));
      if (locale.language === "zh") {
        return locale.maximize().script === "Hant" ? "zh-Hant" : "zh";
      }
      if (supported.includes(locale.language)) return locale.language;
    } catch { /* Ignore malformed language tags. */ }
  };

  const getPreferredLanguage = () => {
    // A direct link from the app already identifies the language of the article.
    if (guide) return supported.find(lang => guide[lang] === filename);
    const requested = languageFor(params.get("lang"));
    if (requested) return requested;
    try {
      const saved = localStorage.getItem("minimalist-lang");
      if (supported.includes(saved)) return saved;
    } catch { /* Private browsing can disable storage. */ }
    for (const code of navigator.languages || [navigator.language]) {
      const language = languageFor(code);
      if (language) return language;
    }
    return "en";
  };

  const applyTranslations = (lang) => {
    const dictionary = translations[lang] || translations.en;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;

    const pageKey = document.body?.dataset?.page;
    if (pageKey && dictionary[`page.${pageKey}.title`]) {
      document.title = dictionary[`page.${pageKey}.title`];
    }
    const description = document.querySelector("meta[name=\"description\"]");
    if (description && pageKey && dictionary[`page.${pageKey}.description`]) {
      description.setAttribute(
        "content",
        dictionary[`page.${pageKey}.description`]
      );
    }

    document.querySelectorAll("[data-i18n]:not([data-i18n-attr])").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dictionary[key]) {
        el.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dictionary[key]) {
        el.innerHTML = dictionary[key];
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const attr = el.getAttribute("data-i18n-attr");
      if (key && attr && dictionary[key]) {
        el.setAttribute(attr, dictionary[key]);
      }
    });

    document.querySelectorAll(".language-option").forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.setAttribute("aria-label", dictionary["switch." + btn.dataset.lang]);
    });
    document.querySelectorAll(".tutorial-item").forEach(item => {
      item.href = guides[item.dataset.i18n][lang];
    });
    document.querySelectorAll('a[href]:not([href^="#"])').forEach(link => {
      const url = new URL(link.href);
      if (url.origin !== location.origin ||
          !["/", "/index.html", "/terms.html", "/privacy.html"].includes(url.pathname)) return;
      url.searchParams.set("lang", lang);
      link.href = url.href;
    });
  };

  const setLanguage = (lang) => {
    if (!supported.includes(lang)) return;
    try { localStorage.setItem("minimalist-lang", lang); } catch {}
    if (guide && guide[lang] !== filename) {
      location.assign(guide[lang] + location.hash);
      return;
    }
    if (!guide) {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    applyTranslations(lang);
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations(getPreferredLanguage());
    document.querySelectorAll(".language-option").forEach(btn => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });
  });
})();
