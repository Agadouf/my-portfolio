import { useState } from "react";
import "./App.css";
import profileImage from "./assets/profile.jpg";

const content = {
  en: {
    nav: [
      "Home",
      "About",
      "Skills",
      "Projects",
      "Research",
      "Certifications",
      "Education",
      "CV",
      "Contact",
    ],
    greeting: "Hello, I'm",
    role: "Informatics Engineering Student | Web Developer | Cybersecurity Enthusiast",
    description:
      "I build modern, responsive web applications and enjoy turning ideas into practical digital solutions.",
    viewProjects: "View My Projects",
    contactMe: "Contact Me",
    aboutTitle: "About Me",
    about: [
      "I am an Informatics Engineering student at Universitas Muhammadiyah Purwokerto, currently focused on developing my skills in web development and software engineering.",
      "I enjoy building practical applications and learning by working on real projects. My experience includes frontend development, backend development, databases, and full-stack web applications.",
      "I am also developing my knowledge of cybersecurity, information security awareness, networking, and digital forensics while continuing to strengthen my software development skills.",
    ],
    skillsTitle: "Technical Skills",
    skills: [
      {
        title: "Frontend Development",
        text: "HTML · CSS · JavaScript · React",
      },
      {
        title: "Backend Development",
        text: "PHP · Node.js · REST APIs · Bash / Shell Scripting",
      },
      {
        title: "Databases",
        text: "MySQL · PostgreSQL · Prisma",
      },
      {
        title: "Development & OS Tools",
        text: "Linux CLI · Git · GitHub · VS Code · Vite",
      },
      {
        title: "Cybersecurity Foundations",
        text: "Security Awareness · Networking Fundamentals · Digital Forensics (Learning)",
      },
    ],
    projectsTitle: "Featured Projects",
    projects: [
      {
        title: "English Learning Platform",
        description:
          "An educational platform featuring learning videos, quizzes, categories, and interactive content for young learners.",
        tech: "React · Node.js · PostgreSQL · Prisma",
        github: "https://github.com/Agadouf/guru-siap-ngajar",
        demo: "https://guru-siap-ngajar-front.vercel.app/",
      },
      {
        title: "Quran Website",
        description:
          "A Quran web application for browsing surahs, searching content, and listening to Quran recitations.",
        tech: "React · TypeScript · Vite · Supabase",
        github: "https://github.com/Agadouf/quran_app",
        demo: "https://quran-app-alzain.vercel.app/",
      },
      {
        title: "Agadouf Shop",
        description:
          "An e-commerce application featuring product browsing, authentication, shopping cart functionality, and product management.",
        tech: "HTML · CSS · JavaScript · PHP · MySQL",
        github: "https://github.com/Agadouf/Agadouf-Shop",
        demo: "https://iphone-shop.infinityfreeapp.com",
      },
      {
        title: "Alawlama Training Center",
        description:
          "A web-based management system designed to organize training center operations and manage information.",
        tech: "PHP · MySQL · HTML · CSS · JavaScript",
        github:
          "https://github.com/Agadouf/alawlama-training-center-management-system",
        demo: "https://alawlama.ifree.page/login.php",
      },
    ],
    github: "GitHub",
    liveDemo: "Live Demo",
    researchTitle: "Research Experience",
    researchStatus: "Research in Progress",
    researchRole: "Undergraduate Researcher & First Author",
    researchName:
      "Information Security Knowledge, Risk Perception, and Secure Behaviour among University Students: Associations with Scenario-Based Performance",
    researchDescription:
      "An undergraduate research project examining information security knowledge, risk perception, self-reported secure behaviour, and scenario-based performance among university students.",
    researchDetails: [
      "Quantitative cross-sectional study involving 53 eligible university students.",
      "Examines associations among information security knowledge, risk perception, secure behaviour, and scenario-based performance.",
      "Uses Spearman correlation, Cronbach’s Alpha, and bootstrap confidence intervals.",
    ],
    certificationsTitle: "Certifications",
    certifications: [
      {
        name: "Hands-on Introduction to Linux Commands and Shell Scripting",
        provider: "IBM · Coursera",
        date: "Completed December 9, 2026",
        credentialId: "CBO4W2F7EQRM",
        link: "https://coursera.org/share/8eeff6d73be6ca58a497b6e978a4ed35",
      },
      {
        name: "Cybersecurity Awareness Essentials for Employees",
        provider: "Knowledge Accelerators · Coursera",
        date: "Completed November 19, 2026",
        credentialId: "PZQIT0J2P727",
        link: "https://coursera.org/share/499d32be348a84c86728f6834ae2cf0b",
      },
    ],
    educationTitle: "Education",
    university: "Universitas Muhammadiyah Purwokerto",
    major: "Informatics Engineering",
    educationDescription:
      "Currently pursuing a degree in Informatics Engineering, developing practical skills in programming, web development, databases, and software engineering.",
    cvTitle: "My CV",
    cvDescription:
      "Download my CV to learn more about my education, skills, projects, and experience.",
    downloadCv: "Download CV",
    contactTitle: "Let's build something together.",
    contactDescription:
      "I'm open to internships, collaborations, freelance opportunities, and interesting web development projects.",
    emailMe: "Email Me",
    footer: "All rights reserved.",
    languageButton: "العربية",
  },

  ar: {
    nav: [
      "الرئيسية",
      "من أنا",
      "المهارات",
      "المشاريع",
      "البحث العلمي",
      "الشهادات",
      "التعليم",
      "السيرة الذاتية",
      "تواصل",
    ],
    greeting: "مرحباً، أنا",
    role: "طالب هندسة معلوماتية | مطور ويب | مهتم بالأمن السيبراني",
    description:
      "أطوّر تطبيقات ويب عصرية ومتجاوبة، وأستمتع بتحويل الأفكار إلى حلول رقمية عملية.",
    viewProjects: "شاهد مشاريعي",
    contactMe: "تواصل معي",
    aboutTitle: "من أنا",
    about: [
      "أنا طالب هندسة معلوماتية في جامعة المحمدية بورواكرتو، وأركز حالياً على تطوير مهاراتي في برمجة الويب وهندسة البرمجيات.",
      "أحب بناء التطبيقات العملية والتعلم من خلال المشاريع الحقيقية. تشمل خبرتي تطوير الواجهات الأمامية والخلفية وقواعد البيانات وتطبيقات الويب المتكاملة.",
      "أعمل أيضاً على تطوير معرفتي بالأمن السيبراني والتوعية بأمن المعلومات وأساسيات الشبكات والتحقيق الجنائي الرقمي، إلى جانب مواصلة تطوير مهاراتي في البرمجيات.",
    ],
    skillsTitle: "المهارات التقنية",
    skills: [
      {
        title: "تطوير الواجهات",
        text: "HTML · CSS · JavaScript · React",
      },
      {
        title: "تطوير الخلفية والأنظمة",
        text: "PHP · Node.js · REST APIs · Bash / Shell Scripting",
      },
      {
        title: "قواعد البيانات",
        text: "MySQL · PostgreSQL · Prisma",
      },
      {
        title: "أدوات التطوير وأنظمة التشغيل",
        text: "Linux CLI · Git · GitHub · VS Code · Vite",
      },
      {
        title: "أساسيات الأمن السيبراني",
        text: "التوعية الأمنية · أساسيات الشبكات · التحقيق الجنائي الرقمي (قيد التعلم)",
      },
    ],
    projectsTitle: "أبرز المشاريع",
    projects: [
      {
        title: "منصة تعلّم الإنجليزية",
        description:
          "منصة تعليمية تضم فيديوهات تعليمية واختبارات وتصنيفات ومحتوى تفاعلياً للأطفال.",
        tech: "React · Node.js · PostgreSQL · Prisma",
        github: "https://github.com/Agadouf/guru-siap-ngajar",
        demo: "https://guru-siap-ngajar-front.vercel.app/",
      },
      {
        title: "موقع القرآن الكريم",
        description:
          "تطبيق للقرآن الكريم يتيح تصفح السور والبحث والاستماع إلى التلاوات القرآنية.",
        tech: "React · TypeScript · Vite · Supabase",
        github: "https://github.com/Agadouf/quran_app",
        demo: "https://quran-app-alzain.vercel.app/",
      },
      {
        title: "متجر أغادوف",
        description:
          "متجر إلكتروني يضم تصفح المنتجات وتسجيل الدخول وسلة التسوق وإدارة المنتجات.",
        tech: "HTML · CSS · JavaScript · PHP · MySQL",
        github: "https://github.com/Agadouf/Agadouf-Shop",
        demo: "https://iphone-shop.infinityfreeapp.com",
      },
      {
        title: "نظام إدارة مركز العولمة",
        description:
          "نظام ويب لإدارة عمليات مركز التدريب وتنظيم المعلومات والبيانات.",
        tech: "PHP · MySQL · HTML · CSS · JavaScript",
        github:
          "https://github.com/Agadouf/alawlama-training-center-management-system",
        demo: "https://alawlama.ifree.page/login.php",
      },
    ],
    github: "GitHub",
    liveDemo: "عرض الموقع",
    researchTitle: "الخبرة البحثية",
    researchStatus: "بحث قيد الإعداد",
    researchRole: "باحث جامعي ومؤلف أول",
    researchName:
      "معرفة أمن المعلومات، وإدراك المخاطر، والسلوك الآمن لدى طلاب الجامعات: العلاقة بالأداء القائم على السيناريوهات",
    researchDescription:
      "بحث جامعي يدرس معرفة أمن المعلومات وإدراك المخاطر والسلوك الآمن المبلغ عنه ذاتياً والأداء في سيناريوهات تطبيقية لدى طلاب الجامعات.",
    researchDetails: [
      "دراسة كمية مقطعية شملت 53 طالباً جامعياً مستوفياً لشروط المشاركة.",
      "تبحث العلاقات بين معرفة أمن المعلومات وإدراك المخاطر والسلوك الآمن والأداء القائم على السيناريوهات.",
      "تستخدم ارتباط سبيرمان ومعامل ألفا كرونباخ وفواصل الثقة باستخدام Bootstrap.",
    ],
    certificationsTitle: "الشهادات",
    certifications: [
      {
        name: "مقدمة عملية لأوامر لينكس والبرمجة النصية (Linux Commands & Shell Scripting)",
        provider: "IBM · Coursera",
        date: "تاريخ الإكمال: 9 ديسمبر 2026",
        credentialId: "CBO4W2F7EQRM",
        link: "https://coursera.org/share/8eeff6d73be6ca58a497b6e978a4ed35",
      },
      {
        name: "أساسيات التوعية بالأمن السيبراني للموظفين",
        provider: "Knowledge Accelerators · Coursera",
        date: "تاريخ الإكمال: 19 نوفمبر 2026",
        credentialId: "PZQIT0J2P727",
        link: "https://coursera.org/share/499d32be348a84c86728f6834ae2cf0b",
      },
    ],
    educationTitle: "التعليم",
    university: "جامعة المحمدية بورواكرتو",
    major: "هندسة المعلوماتية",
    educationDescription:
      "أدرس هندسة المعلوماتية وأطوّر مهارات عملية في البرمجة وتطوير الويب وقواعد البيانات وهندسة البرمجيات.",
    cvTitle: "السيرة الذاتية",
    cvDescription:
      "قم بتحميل سيرتي الذاتية للتعرف أكثر على تعليمي ومهاراتي ومشاريعي وخبراتي.",
    downloadCv: "تحميل السيرة الذاتية",
    contactTitle: "لنبنِ شيئاً مميزاً معاً.",
    contactDescription:
      "أنا مهتم بفرص التدريب والتعاون والعمل الحر ومشاريع تطوير الويب.",
    emailMe: "راسلني",
    footer: "جميع الحقوق محفوظة.",
    languageButton: "English",
  },
};

const navIds = [
  "home",
  "about",
  "skills",
  "projects",
  "research",
  "certifications",
  "education",
  "cv",
  "contact",
];

function App() {
  const [language, setLanguage] = useState("en");
  const t = content[language];
  const isArabic = language === "ar";

  return (
    <div
      className={`portfolio ${isArabic ? "arabic" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
    >
      {/* Decorative background */}
      <div className="tech-background" aria-hidden="true">
        <div className="tech-globe">
          <div className="globe-longitude" />
          <div className="globe-latitude" />
        </div>
        <div className="circuit circuit-one" />
        <div className="circuit circuit-two" />
        <div className="background-glow" />
      </div>

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          AGADOUF<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {t.nav.map((label, index) => (
            <a href={`#${navIds[index]}`} key={navIds[index]}>
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="language-switch"
          onClick={() => setLanguage(isArabic ? "en" : "ar")}
          aria-label="Switch website language"
        >
          {t.languageButton}
        </button>
      </header>

      {/* Hero */}
      <main id="home" className="hero">
        <div className="hero-content">
          <p className="hero-greeting">{t.greeting}</p>

          <h1>
            Abdalrahim
            <span> Agadouf.</span>
          </h1>

          <h2>{t.role}</h2>

          <p className="hero-description">{t.description}</p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              {t.viewProjects}
              <span aria-hidden="true"> ↗</span>
            </a>

            <a href="#contact" className="btn secondary-btn">
              {t.contactMe}
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Agadouf"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a href="mailto:aagadouf@gmail.com">Email ↗</a>

            <a
              href="https://wa.me/249999179949"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-orbit orbit-outer" />
          <div className="profile-orbit orbit-inner" />

          <div className="profile-circle">
            <div className="profile-placeholder">
              <img
                src={profileImage}
                alt="Abdalrahim Agadouf"
                fetchPriority="high"
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 25%",
                  borderRadius: "50%",
                  clipPath: "circle(50% at 50% 50%)",
                }}
              />
            </div>
          </div>

          <div className="orbit-dot dot-one" />
          <div className="orbit-dot dot-two" />
          <div className="orbit-dot dot-three" />

          <div className="floating-tech floating-code">{"< />"}</div>
          <div className="floating-tech floating-db">DB</div>
        </div>
      </main>

      {/* About */}
      <section id="about" className="section">
        <div className="section-heading">
          <span>01</span>
          <h2>{t.aboutTitle}</h2>
        </div>

        <div className="about-content">
          {t.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <div className="section-heading">
          <span>02</span>
          <h2>{t.skillsTitle}</h2>
        </div>

        <div className="skills-grid">
          {t.skills.map((skill, index) => (
            <article className="skill-card" key={skill.title}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="section-heading">
          <span>03</span>
          <h2>{t.projectsTitle}</h2>
        </div>

        <div className="projects-grid">
          {t.projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-topline">
                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="project-symbol" aria-hidden="true">
                  {"</>"}
                </span>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">{project.tech}</div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.github} ↗
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.liveDemo} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research Experience */}
      <section id="research" className="section">
        <div className="section-heading">
          <span>04</span>
          <h2>{t.researchTitle}</h2>
        </div>

        <article className="research-card">
          <div className="research-topline">
            <span className="research-role">{t.researchRole}</span>
            <span className="research-status">{t.researchStatus}</span>
          </div>

          <h3>{t.researchName}</h3>
          <p>{t.researchDescription}</p>

          <ul className="research-details">
            {t.researchDetails.map((detail, index) => (
              <li key={index}>{detail}</li>
            ))}
          </ul>

          <p className="research-note">
            {isArabic
              ? "ملاحظة: هذا البحث لم يُنشر بعد، وهو حالياً قيد الإعداد."
              : "Note: This research has not been published and is currently in progress."}
          </p>
        </article>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section">
        <div className="section-heading">
          <span>05</span>
          <h2>{t.certificationsTitle}</h2>
        </div>

        <div
          className="certifications-list"
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          {t.certifications.map((cert) => (
            <article className="certification-card" key={cert.credentialId}>
              <div className="certification-icon" aria-hidden="true">
                ✓
              </div>

              <div className="certification-info">
                <h3>{cert.name}</h3>
                <p>{cert.provider}</p>
                <span>
                  {cert.date} · ID: {cert.credentialId}
                </span>

                <div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn primary-btn"
                    style={{ display: "inline-flex", marginTop: "14px" }}
                  >
                    {isArabic ? "عرض الشهادة" : "View Certificate"} ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <div className="section-heading">
          <span>06</span>
          <h2>{t.educationTitle}</h2>
        </div>

        <article className="education-card">
          <div className="education-year">2024 — Present</div>

          <div className="education-info">
            <span className="education-tag">UNIVERSITY</span>
            <h3>{t.university}</h3>
            <h4>{t.major}</h4>
            <p>{t.educationDescription}</p>
          </div>
        </article>
      </section>

      {/* CV */}
      <section id="cv" className="section cv-section">
        <div className="section-heading">
          <span>07</span>
          <h2>{t.cvTitle}</h2>
        </div>

        <div className="cv-content">
          <p>{t.cvDescription}</p>

          <a
            href="/Abdalrahim_Agadouf_CV_Professional.pdf"
            download="Abdalrahim_Agadouf_CV.pdf"
            className="btn primary-btn cv-download-btn"
          >
            <span aria-hidden="true">📥</span>
            {t.downloadCv}
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <p className="contact-label">08 — {t.nav[8]}</p>

        <h2>{t.contactTitle}</h2>
        <p>{t.contactDescription}</p>

        <div className="contact-buttons">
          <a href="mailto:aagadouf@gmail.com" className="btn primary-btn">
            {t.emailMe} ↗
          </a>

          <a
            href="https://github.com/Agadouf"
            target="_blank"
            rel="noreferrer"
            className="btn secondary-btn"
          >
            GitHub ↗
          </a>

          <a
            href="https://wa.me/249999179949"
            target="_blank"
            rel="noreferrer"
            className="btn secondary-btn"
          >
            WhatsApp ↗
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Abdalrahim Agadouf. {t.footer}</p>
      </footer>
    </div>
  );
}

export default App;
