// All user-facing copy, in English and Simplified Chinese.
// Edit text here; both languages must keep the same shape.

export type Lang = "en" | "zh";

const en = {
  nav: {
    links: [
      { href: "#results", label: "Results" },
      { href: "#programs", label: "Programs" },
      { href: "#process", label: "How It Works" },
      { href: "#coaches", label: "Coaches" },
      { href: "#faq", label: "FAQ" },
    ],
    book: "Book a Session",
    home: "Hu & Swain Partners home",
    menu: "Toggle menu",
    switchTo: "中文",
    switchLabel: "切换到中文",
  },
  hero: {
    badge: "Now booking for the 2026–2027 DECA season",
    title1: "TRAIN TO",
    title2: "WIN AT",
    title3: "ICDC",
    subBefore: "One-on-one DECA training from coaches who've been on the ",
    subStrong: "international stage",
    subAfter: ".",
    cta: "Book a Session",
    results: "See Our Results",
    mini: [
      { b: "2nd", text: "ICDC 2025 · Personal Financial Literacy" },
      { b: "3rd", text: "ICDC 2025 · Hospitality Services TDM" },
      { b: "2.2×", text: "ICDC qualifiers at A.Y. Jackson DECA" },
    ],
    scroll: "Scroll to results",
  },
  ticker: ["ROLEPLAY", "CASE STUDIES", "CLUSTER EXAMS", "TEAM DECISION MAKING", "JUDGE Q&A", "ICDC READY"],
  results: {
    eyebrow: "Proven on the international stage",
    titleBefore: "Our coaches ",
    titleGold: "medal",
    titleAfter: " at ICDC.",
    third: {
      alt: "Hu & Swain coaches receiving 3rd place at ICDC 2025",
      badge: "3RD",
      title: "ICDC 2025 — 3rd Place",
      event: "Hospitality Services Team Decision Making",
    },
    second: {
      alt: "Hu & Swain coach receiving 2nd place at ICDC 2025",
      badge: "2ND",
      title: "ICDC 2025 — 2nd Place",
      event: "Personal Financial Literacy",
    },
    subhead: "Our results at A.Y. Jackson DECA (2025–2026)",
    stats: [
      "ICDC qualification rate in the Hospitality cluster",
      "average exam score",
      "average case score",
      "ICDC qualifiers at A.Y. Jackson DECA",
    ],
  },
  programs: {
    eyebrow: "What we train",
    titleBefore: "Every point counts. ",
    titleGold: "We find them all.",
    lead: "Personalized, one-on-one coaching built around your event, your strengths and the exact way DECA judges score.",
    items: [
      {
        icon: "🎤",
        title: "Roleplay Mastery",
        text: "Live mock roleplays with judge-style scoring. Learn to structure, hit every performance indicator and close with confidence.",
      },
      {
        icon: "📊",
        title: "Case & Team Decision Making",
        text: "Frameworks for analysing cases fast, dividing work with your partner and presenting a polished, unified solution.",
      },
      {
        icon: "📝",
        title: "Cluster Exam Prep",
        text: "Targeted drills on the instructional areas that matter most, with tracked progress toward a 90%+ exam score.",
      },
      {
        icon: "🏆",
        title: "ICDC Stage Readiness",
        text: "Pressure-tested practice for the international stage — timing, poise, Q&A handling and judge psychology.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    titleBefore: "From first session to ",
    titleGold: "the stage.",
    steps: [
      { n: "01", title: "Diagnostic", text: "A mock exam and roleplay pinpoint exactly where your points are hiding." },
      { n: "02", title: "One-on-one coaching", text: "Weekly sessions with a coach who has competed on the international stage." },
      { n: "03", title: "Compete & win", text: "Final simulations before every round — Districts, Provincials/States and ICDC." },
    ],
  },
  coaches: {
    eyebrow: "Our coaches were accepted to",
    titleBefore: "Coached by students headed to ",
    titleGold: "top programs.",
    highlights: [
      { logo: "/logos/umich.png", name: "University of Michigan", program: "Ross School of Business" },
      { logo: "/logos/queensu.png", name: "Queen's University", program: "Health Sciences" },
    ],
    logoAlt: "logo",
    schoolsLabel: "Universities our coaches were accepted to",
    schools: [
      // US
      { name: "University of Michigan · Ross", logo: "/logos/umich.png" },
      { name: "Carnegie Mellon · Tepper", logo: "/logos/cmu.png" },
      { name: "UT Austin · McCombs Honors", logo: "/logos/utexas.png" },
      { name: "UNC Chapel Hill · Kenan-Flagler Honors", logo: "/logos/unc.png" },
      { name: "UCLA · Mathematics/Economics", logo: "/logos/ucla.png" },
      { name: "UC Davis · Honors", logo: "/logos/ucdavis.png" },
      { name: "UC San Diego", logo: "/logos/ucsd.png" },
      { name: "Northeastern University", logo: "/logos/northeastern.png" },
      { name: "Wellesley College", logo: "/logos/wellesley.png" },
      // Canada
      { name: "Western University · Ivey", logo: "/logos/western.png" },
      { name: "University of Waterloo", logo: "/logos/uwaterloo.png" },
      { name: "McGill University", logo: "/logos/mcgill.png" },
      { name: "University of Toronto", logo: "/logos/utoronto.png" },
      { name: "Queen's University", logo: "/logos/queensu.png" },
      { name: "McMaster University", logo: "/logos/mcmaster.png" },
      { name: "University of Ottawa", logo: "/logos/uottawa.png" },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    items: [
      {
        q: "Who are the coaches?",
        a: "Our coaches are former DECA competitors who placed at the International Career Development Conference (ICDC), including 2nd place in Personal Financial Literacy and 3rd place in Hospitality Services Team Decision Making at ICDC 2025.",
      },
      {
        q: "Which DECA events do you coach?",
        a: "We coach roleplay, team decision making and cluster exams across all major career clusters — Hospitality & Tourism, Finance, Marketing, Business Management & Administration, Entrepreneurship and more.",
      },
      {
        q: "Are sessions online or in person?",
        a: "Sessions are one-on-one and primarily online, so you can train with us from anywhere. In-person sessions may be available depending on location.",
      },
      {
        q: "When should I start training?",
        a: "The earlier the better — ideally before your district/regional competition. That said, we've helped students make major jumps in just a few weeks before Provincials/States.",
      },
      {
        q: "Are you affiliated with DECA Inc.?",
        a: "No. Hu & Swain Partners is an independent tutoring service and is not affiliated with or endorsed by DECA Inc.",
      },
    ],
  },
  book: {
    eyebrow: "Ready to qualify for ICDC?",
    titleBefore: "Your path to the ",
    titleGold: "international stage",
    titleAfter: " starts here.",
    lead: "Tell us about your event and goals. We'll match you with a coach and get your training started.",
    checks: ["One-on-one sessions tailored to your event", "Coaches who placed at ICDC 2025", "Flexible online scheduling"],
  },
  form: {
    name: "Full name *",
    namePh: "Jordan Lee",
    email: "Email *",
    emailPh: "you@example.com",
    role: "I am a…",
    roles: [
      { value: "Student", label: "Student" },
      { value: "Parent", label: "Parent" },
      { value: "DECA Advisor", label: "DECA Advisor" },
    ],
    school: "School",
    schoolPh: "Your high school",
    event: "DECA event / cluster",
    eventPh: "e.g. Hospitality Services Team Decision Making",
    message: "What are your goals? *",
    messagePh: "Tell us where you are now and where you want to go (Provincials, States, ICDC…)",
    submit: "Book My Session",
    success: "Thanks! We'll reach out within 24 hours to schedule your first session.",
    error: "Something went wrong. Please try again.",
    fixFields: "Please fix the highlighted fields.",
    network: "Network error — please try again in a moment.",
    fieldErrors: {
      name: "Please enter your name.",
      email: "Please enter a valid email.",
      message: "Tell us a little more (10+ characters).",
    } as Record<string, string>,
  },
  footer: {
    disclaimer: "Hu & Swain Partners is an independent tutoring service, not affiliated with DECA Inc.",
    rights: "All rights reserved.",
  },
};

export type Dict = typeof en;

const zh: Dict = {
  nav: {
    links: [
      { href: "#results", label: "成绩" },
      { href: "#programs", label: "课程" },
      { href: "#process", label: "流程" },
      { href: "#coaches", label: "教练" },
      { href: "#faq", label: "常见问题" },
    ],
    book: "预约课程",
    home: "Hu & Swain Partners 首页",
    menu: "打开或关闭菜单",
    switchTo: "EN",
    switchLabel: "Switch to English",
  },
  hero: {
    badge: "2026–2027 DECA 赛季课程火热预约中",
    title1: "专业训练",
    title2: "决胜",
    title3: "ICDC",
    subBefore: "由登上过",
    subStrong: "国际赛场",
    subAfter: "的教练提供一对一 DECA 辅导。",
    cta: "预约课程",
    results: "查看我们的成绩",
    mini: [
      { b: "第二名", text: "ICDC 2025 · 个人理财素养" },
      { b: "第三名", text: "ICDC 2025 · 酒店服务团队决策" },
      { b: "2.2×", text: "A.Y. Jackson DECA 晋级 ICDC 人数" },
    ],
    scroll: "滚动至成绩",
  },
  ticker: ["角色扮演", "案例分析", "专业笔试", "团队决策", "评委问答", "备战 ICDC"],
  results: {
    eyebrow: "国际赛场上的实力证明",
    titleBefore: "我们的教练在 ICDC ",
    titleGold: "摘得奖牌",
    titleAfter: "。",
    third: {
      alt: "Hu & Swain 教练在 ICDC 2025 获得第三名",
      badge: "第三名",
      title: "ICDC 2025 — 第三名",
      event: "酒店服务团队决策",
    },
    second: {
      alt: "Hu & Swain 教练在 ICDC 2025 获得第二名",
      badge: "第二名",
      title: "ICDC 2025 — 第二名",
      event: "个人理财素养",
    },
    subhead: "我们在 A.Y. Jackson DECA 的成绩（2025–2026）",
    stats: [
      "酒店与旅游类别 ICDC 晋级率",
      "笔试平均分",
      "案例平均分",
      "A.Y. Jackson DECA 晋级 ICDC 人数",
    ],
  },
  programs: {
    eyebrow: "训练内容",
    titleBefore: "分分必争，",
    titleGold: "一分不漏。",
    lead: "围绕你的比赛项目、个人优势以及 DECA 评委的评分标准，量身定制一对一辅导。",
    items: [
      {
        icon: "🎤",
        title: "角色扮演精通",
        text: "按评委标准打分的实战模拟。学会搭建答题框架、覆盖每一项表现指标，并自信收尾。",
      },
      {
        icon: "📊",
        title: "案例与团队决策",
        text: "快速分析案例的思维框架，与搭档高效分工，呈现完整统一的解决方案。",
      },
      {
        icon: "📝",
        title: "专业笔试备考",
        text: "针对最关键的知识领域进行专项训练，持续追踪进度，冲刺 90% 以上的笔试成绩。",
      },
      {
        icon: "🏆",
        title: "ICDC 赛场实战",
        text: "为国际赛场进行高压实战演练——时间把控、台风仪态、问答应对与评委心理。",
      },
    ],
  },
  process: {
    eyebrow: "辅导流程",
    titleBefore: "从第一节课，",
    titleGold: "到国际赛场。",
    steps: [
      { n: "01", title: "能力诊断", text: "通过模拟笔试和角色扮演，精准找出你的失分点。" },
      { n: "02", title: "一对一辅导", text: "每周与参加过国际赛的教练进行专属训练。" },
      { n: "03", title: "参赛夺冠", text: "每轮比赛前进行最终模拟——地区赛、省/州赛直至 ICDC。" },
    ],
  },
  coaches: {
    eyebrow: "我们的教练被以下院校录取",
    titleBefore: "由即将就读",
    titleGold: "顶尖名校的学长学姐执教。",
    highlights: [
      { logo: "/logos/umich.png", name: "密歇根大学", program: "罗斯商学院" },
      { logo: "/logos/queensu.png", name: "女王大学", program: "健康科学" },
    ],
    logoAlt: "校徽",
    schoolsLabel: "我们的教练被录取的大学",
    schools: [
      // 美国
      { name: "密歇根大学 · 罗斯商学院", logo: "/logos/umich.png" },
      { name: "卡内基梅隆大学 · 泰珀商学院", logo: "/logos/cmu.png" },
      { name: "德州大学奥斯汀分校 · 麦康姆斯商学院精英班", logo: "/logos/utexas.png" },
      { name: "北卡罗来纳大学教堂山分校 · 凯南-弗拉格勒商学院精英班", logo: "/logos/unc.png" },
      { name: "加州大学洛杉矶分校 · 数学经济", logo: "/logos/ucla.png" },
      { name: "加州大学戴维斯分校 · 精英班", logo: "/logos/ucdavis.png" },
      { name: "加州大学圣地亚哥分校", logo: "/logos/ucsd.png" },
      { name: "东北大学", logo: "/logos/northeastern.png" },
      { name: "韦尔斯利学院", logo: "/logos/wellesley.png" },
      // 加拿大
      { name: "西安大略大学 · 毅伟商学院", logo: "/logos/western.png" },
      { name: "滑铁卢大学", logo: "/logos/uwaterloo.png" },
      { name: "麦吉尔大学", logo: "/logos/mcgill.png" },
      { name: "多伦多大学", logo: "/logos/utoronto.png" },
      { name: "女王大学", logo: "/logos/queensu.png" },
      { name: "麦克马斯特大学", logo: "/logos/mcmaster.png" },
      { name: "渥太华大学", logo: "/logos/uottawa.png" },
    ],
  },
  faq: {
    eyebrow: "常见问题",
    title: "你的疑问，我们来解答。",
    items: [
      {
        q: "教练都是谁？",
        a: "我们的教练都是曾在 DECA 国际职业发展大会（ICDC）上获奖的前 DECA 选手，包括 ICDC 2025 个人理财素养第二名，以及酒店服务团队决策第三名。",
      },
      {
        q: "你们辅导哪些 DECA 项目？",
        a: "我们辅导所有主要职业类别的角色扮演、团队决策和专业笔试——包括酒店与旅游、金融、市场营销、商业管理与行政、创业等。",
      },
      {
        q: "课程是线上还是线下？",
        a: "所有课程均为一对一，以线上为主，你在任何地方都可以参加训练。视所在地区而定，也可能提供线下课程。",
      },
      {
        q: "什么时候开始训练比较好？",
        a: "越早越好——最好在地区赛之前开始。不过，我们也曾帮助学生在省/州赛前短短几周内实现大幅提升。",
      },
      {
        q: "你们与 DECA Inc. 有关联吗？",
        a: "没有。Hu & Swain Partners 是独立的辅导机构，与 DECA Inc. 无任何关联，也未获其认可或背书。",
      },
    ],
  },
  book: {
    eyebrow: "准备好晋级 ICDC 了吗？",
    titleBefore: "通往",
    titleGold: "国际赛场",
    titleAfter: "的道路，从这里开始。",
    lead: "告诉我们你的比赛项目和目标，我们会为你匹配合适的教练，开启你的训练。",
    checks: ["针对你的项目量身定制一对一课程", "教练曾在 ICDC 2025 获奖", "线上灵活排课"],
  },
  form: {
    name: "姓名 *",
    namePh: "张同学",
    email: "邮箱 *",
    emailPh: "you@example.com",
    role: "我是…",
    roles: [
      { value: "Student", label: "学生" },
      { value: "Parent", label: "家长" },
      { value: "DECA Advisor", label: "DECA 指导老师" },
    ],
    school: "学校",
    schoolPh: "你的高中",
    event: "DECA 项目 / 类别",
    eventPh: "例如：酒店服务团队决策",
    message: "你的目标是什么？ *",
    messagePh: "告诉我们你目前的水平和目标（省赛、州赛、ICDC…）",
    submit: "预约课程",
    success: "谢谢！我们会在 24 小时内与你联系，安排第一节课。",
    error: "出了点问题，请重试。",
    fixFields: "请修改标红的字段。",
    network: "网络错误——请稍后再试。",
    fieldErrors: {
      name: "请输入你的姓名。",
      email: "请输入有效的邮箱地址。",
      message: "请再多写一些（至少 10 个字符）。",
    },
  },
  footer: {
    disclaimer: "Hu & Swain Partners 是独立的辅导机构，与 DECA Inc. 无任何关联。",
    rights: "版权所有。",
  },
};

export const translations: Record<Lang, Dict> = { en, zh };
