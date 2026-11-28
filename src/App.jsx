import { useState, useEffect } from 'react'
import {
  Routes, Route, NavLink, Link, Outlet, useLocation, useOutletContext
} from 'react-router-dom'
import {
  Github, Linkedin, Mail, Phone, ArrowUpRight,
  ArrowRight, Menu, X, Sun, Moon, MapPin,
  Code2, Layers, Zap, ExternalLink, Languages
} from 'lucide-react'
import './App.css'

const EMAIL = 'omarahmedahmedomar94@gmail.com'
const PHONE = '201030133481'
const GITHUB = 'https://github.com/omarahmed70'
const LINKEDIN = 'https://www.linkedin.com/in/omar-ahmed-486556399'
const WHATSAPP = `https://wa.me/${PHONE}`

const translations = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
    talk: "Let's Talk",
    available: 'Available for opportunities',
    hello: "HELLO, I'M OMAR AHMED",
    heroTitle: 'Creative Front-End',
    heroHighlight: 'Developer.',
    heroDesc: 'I build modern, responsive and interactive websites. Passionate about creating beautiful digital experiences and turning ideas into reality.',
    explore: 'Explore My Work',
    contactMe: 'Contact Me',
    scroll: 'SCROLL TO EXPLORE',
    aboutLabel: 'GET TO KNOW ME',
    aboutTitle: 'About Me.',
    aboutDesc: 'A little bit about who I am and what I do.',
    aboutHeading: 'Turning ideas into digital reality.',
    aboutP1: "I'm Omar Ahmed, a passionate Front-End Developer. I enjoy building modern websites that combine attractive design with smooth functionality.",
    aboutP2: "I'm continuously improving my skills in JavaScript and React, learning new technologies and building real projects to grow as a developer.",
    name: 'Name',
    specialty: 'Specialty',
    experience: 'Experience',
    frontEnd: 'Front-End Development',
    learning: 'Learning & Building',
    github: 'Visit My GitHub',
    skillsLabel: 'MY EXPERTISE',
    skillsTitle: 'Skills & Technologies.',
    skillsDesc: 'Technologies I use to create modern web experiences.',
    learningTitle: 'Always Learning, Always Growing.',
    learningDesc: 'Currently focusing on React.js and improving my JavaScript skills.',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'My Projects.',
    projectsDesc: "Some of the projects I've built during my development journey.",
    viewProject: 'View Project',
    moreGithub: 'MORE ON GITHUB',
    moreTitle: 'Want to see more of my work?',
    githubProfile: 'GitHub Profile',
    contactLabel: 'GET IN TOUCH',
    contactTitle: "Let's Work Together.",
    contactDesc: "Have a project in mind? I'd love to hear about it.",
    contactHeading: "Let's create something amazing.",
    contactIntro: "I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.",
    emailMe: 'Email Me',
    callWhatsapp: 'Call / WhatsApp',
    location: 'Location',
    contactCardLabel: 'START A CONVERSATION',
    idea: 'Have an idea?',
    choose: 'Choose your preferred way to contact me.',
    sendEmail: 'Send an Email',
    whatsappMe: 'WhatsApp Me',
    notFound: 'Page Not Found.',
    notFoundDesc: "The page you're looking for doesn't exist.",
    backHome: 'Back Home',
    category: ['Personal Website', 'Gaming Website', 'Web Development'],
    descriptions: [
      'A modern personal portfolio showcasing my skills, experience and projects.',
      'A gaming website with a modern interface and responsive layout.',
      'A front-end project focused on modern design and user experience.'
    ],
    levels: ['Advanced', 'Advanced', 'Intermediate', 'Learning', 'Good', 'Good'],
    footer: 'Designed & Built by Omar Ahmed'
  },
  ar: {
    nav: ['الرئيسية', 'من أنا', 'المهارات', 'المشاريع', 'تواصل معي'],
    talk: 'تواصل معي',
    available: 'متاح للفرص الجديدة',
    hello: 'أهلاً، أنا عمر أحمد',
    heroTitle: 'مطور واجهات',
    heroHighlight: 'إبداعية.',
    heroDesc: 'أصمم وأطوّر مواقع عصرية ومتجاوبة وتفاعلية. شغوف بتحويل الأفكار إلى تجارب رقمية مميزة.',
    explore: 'شاهد أعمالي',
    contactMe: 'تواصل معي',
    scroll: 'مرر لاستكشاف الموقع',
    aboutLabel: 'تعرف عليّ',
    aboutTitle: 'من أنا؟',
    aboutDesc: 'نبذة بسيطة عني وعن المجال الذي أعمل فيه.',
    aboutHeading: 'أحوّل الأفكار إلى واقع رقمي.',
    aboutP1: 'أنا عمر أحمد، مطور واجهات أمامية شغوف بتصميم وتطوير المواقع الحديثة التي تجمع بين الشكل الجذاب والأداء السلس.',
    aboutP2: 'أعمل باستمرار على تطوير مهاراتي في JavaScript وReact، وأتعلم تقنيات جديدة وأبني مشاريع عملية لأتطور كمطور.',
    name: 'الاسم',
    specialty: 'التخصص',
    experience: 'الخبرة',
    frontEnd: 'تطوير واجهات المواقع',
    learning: 'تعلم وتطبيق عملي',
    github: 'شاهد حساب GitHub',
    skillsLabel: 'خبراتي',
    skillsTitle: 'المهارات والتقنيات',
    skillsDesc: 'التقنيات التي أستخدمها لبناء تجارب ويب عصرية.',
    learningTitle: 'التعلم المستمر هو طريقي للتطور.',
    learningDesc: 'أركز حالياً على React.js وتطوير مستواي في JavaScript.',
    projectsLabel: 'أعمال مختارة',
    projectsTitle: 'مشاريعي.',
    projectsDesc: 'بعض المشاريع التي أنشأتها خلال رحلتي في تطوير الويب.',
    viewProject: 'عرض المشروع',
    moreGithub: 'المزيد على GitHub',
    moreTitle: 'هل تريد مشاهدة المزيد من أعمالي؟',
    githubProfile: 'حساب GitHub',
    contactLabel: 'تواصل معي',
    contactTitle: 'لنعمل معاً.',
    contactDesc: 'لديك مشروع؟ يسعدني أن أسمع عنه.',
    contactHeading: 'دعنا نصنع شيئاً مميزاً.',
    contactIntro: 'أنا متاح دائماً لمناقشة المشاريع الجديدة والأفكار الإبداعية وفرص العمل.',
    emailMe: 'راسلني بالبريد',
    callWhatsapp: 'اتصال / واتساب',
    location: 'الموقع',
    contactCardLabel: 'ابدأ محادثة',
    idea: 'لديك فكرة؟',
    choose: 'اختر الطريقة المناسبة للتواصل معي.',
    sendEmail: 'إرسال بريد إلكتروني',
    whatsappMe: 'راسلني واتساب',
    notFound: 'الصفحة غير موجودة.',
    notFoundDesc: 'الصفحة التي تبحث عنها غير موجودة.',
    backHome: 'العودة للرئيسية',
    category: ['موقع شخصي', 'موقع ألعاب', 'تطوير ويب'],
    descriptions: [
      'موقع شخصي عصري يعرض مهاراتي وخبراتي ومشاريعي.',
      'موقع ألعاب بتصميم حديث وواجهة متجاوبة.',
      'مشروع واجهات أمامية يركز على التصميم الحديث وتجربة المستخدم.'
    ],
    levels: ['متقدم', 'متقدم', 'متوسط', 'قيد التعلم', 'جيد', 'جيد'],
    footer: 'تصميم وتطوير عمر أحمد'
  }
}

const projects = [
  {
    number: '01',
    name: 'Personal Portfolio',
    tech: ['React', 'CSS', 'JavaScript'],
    link: 'https://omarahmed70.github.io/new-project/'
  },
  {
    number: '02',
    name: 'Game Arena',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://omarahmed70.github.io/omar-ahmed--mon-thu-7-10-assignmet1-01030133481-exam/'
  },
  {
    number: '03',
    name: 'Creative Web Project',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: GITHUB
  }
]

const skills = [
  { name: 'HTML5', percent: 90 },
  { name: 'CSS3', percent: 85 },
  { name: 'JavaScript', percent: 70 },
  { name: 'React.js', percent: 60 },
  { name: 'Bootstrap', percent: 75 },
  { name: 'Responsive Design', percent: 80 }
]

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

function Layout() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState('en')
  const t = translations[lang]

  const navItems = [
    ['/', t.nav[0]],
    ['/about', t.nav[1]],
    ['/skills', t.nav[2]],
    ['/projects', t.nav[3]],
    ['/contact', t.nav[4]]
  ]

  return (
    <div className={`app ${dark ? 'dark' : 'light'} ${lang === 'ar' ? 'arabic' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <ScrollToTop />

      <header className="navbar">
        <Link to="/" className="logo">OMAR<span>.</span></Link>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([path, name]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="language-btn"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            aria-label="Change language"
            title="Change language"
          >
            <Languages size={17} />
            {lang === 'en' ? 'AR' : 'EN'}
          </button>

          <button
            className="theme-btn"
            onClick={() => setDark(prev => !prev)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <Link to="/contact" className="nav-contact">
            {t.talk} <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <Outlet context={{ lang, t }} />
      </main>

      <footer className="footer">
        <Link to="/" className="logo">OMAR<span>.</span></Link>
        <p>{t.footer} © 2026</p>
        <div className="footer-social">
          <a href={GITHUB} target="_blank" rel="noreferrer"><Github /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href={`mailto:${EMAIL}`}><Mail /></a>
        </div>
      </footer>
    </div>
  )
}

function PageHeading({ label, title, description }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

function Home() {
  const { t, lang } = useOutletContext()

  return (
    <section className="hero section-container">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          {t.available}
        </div>

        <p className="eyebrow">{t.hello}</p>

        <h1>
          {t.heroTitle}
          <span> {t.heroHighlight}</span>
        </h1>

        <p className="hero-description">{t.heroDesc}</p>

        <div className="hero-buttons">
          <Link to="/projects" className="primary-btn">
            {t.explore} <ArrowUpRight size={18} />
          </Link>
          <Link to="/contact" className="secondary-btn">
            {t.contactMe} <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-socials">
          <a href={GITHUB} target="_blank" rel="noreferrer"><Github /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href={`mailto:${EMAIL}`}><Mail /></a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="photo-glow"></div>
        <div className="photo-orbit orbit-one"></div>
        <div className="photo-orbit orbit-two"></div>
        <div className="photo-orbit orbit-three"></div>

        <div className="photo-frame">
          <img src="omar.pnj.jpeg" alt="Omar Ahmed" />
          <div className="photo-label">
            <span>OMAR AHMED</span>
            <small>FRONT-END DEVELOPER</small>
          </div>
        </div>

        <div className="floating-card card-top">
          <Code2 size={20} />
          <span>Clean Code</span>
        </div>

        <div className="floating-card card-bottom">
          <Zap size={20} />
          <span>Creative Mind</span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>{t.scroll}</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

function About() {
  const { t } = useOutletContext()

  return (
    <section className="page-section section-container">
      <PageHeading
        label={t.aboutLabel}
        title={t.aboutTitle}
        description={t.aboutDesc}
      />

      <div className="about-grid about-grid-no-image">
        <div className="about-content">
          <h2>{t.aboutHeading}</h2>
          <p>{t.aboutP1}</p>
          <p>{t.aboutP2}</p>

          <div className="info-grid">
            <div>
              <small>{t.name}</small>
              <strong>Omar Ahmed</strong>
            </div>
            <div>
              <small>{t.specialty}</small>
              <strong>{t.frontEnd}</strong>
            </div>
            <div>
              <small>{t.experience}</small>
              <strong>{t.learning}</strong>
            </div>
          </div>

          <a href={GITHUB} target="_blank" rel="noreferrer" className="primary-btn">
            {t.github} <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const { t } = useOutletContext()

  return (
    <section className="page-section section-container">
      <PageHeading
        label={t.skillsLabel}
        title={t.skillsTitle}
        description={t.skillsDesc}
      />

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-card-top">
              <div className="skill-icon"><Code2 /></div>
              <span className="skill-number">0{index + 1}</span>
            </div>

            <h3>{skill.name}</h3>

            <div className="skill-level">
              <span>{t.levels[index]}</span>
              <span>{skill.percent}%</span>
            </div>

            <div className="progress-track">
              <div style={{ width: `${skill.percent}%` }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="learning-banner">
        <Layers size={30} />
        <div>
          <h3>{t.learningTitle}</h3>
          <p>{t.learningDesc}</p>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const { t } = useOutletContext()

  return (
    <section className="page-section section-container">
      <PageHeading
        label={t.projectsLabel}
        title={t.projectsTitle}
        description={t.projectsDesc}
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
                <ArrowUpRight />
              </a>
            </div>

            <div className="project-art">
              <Code2 size={55} />
              <span>{project.number}</span>
            </div>

            <p className="project-category">{t.category[index]}</p>
            <h2>{project.name}</h2>
            <p className="project-description">{t.descriptions[index]}</p>

            <div className="tech-list">
              {project.tech.map(tech => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
              {t.viewProject} <ExternalLink size={16} />
            </a>
          </article>
        ))}
      </div>

      <div className="github-banner">
        <div>
          <p className="eyebrow">{t.moreGithub}</p>
          <h2>{t.moreTitle}</h2>
        </div>

        <a href={GITHUB} target="_blank" rel="noreferrer" className="primary-btn">
          {t.githubProfile} <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}

function Contact() {
  const { t } = useOutletContext()

  return (
    <section className="page-section section-container">
      <PageHeading
        label={t.contactLabel}
        title={t.contactTitle}
        description={t.contactDesc}
      />

      <div className="contact-grid">
        <div className="contact-intro">
          <h2>{t.contactHeading}</h2>
          <p>{t.contactIntro}</p>

          <div className="contact-method">
            <div><Mail /></div>
            <span><small>{t.emailMe}</small><strong>{EMAIL}</strong></span>
            <a href={`mailto:${EMAIL}`}><ArrowUpRight /></a>
          </div>

          <div className="contact-method">
            <div><Phone /></div>
            <span><small>{t.callWhatsapp}</small><strong>+20 103 013 3481</strong></span>
            <a href={WHATSAPP} target="_blank" rel="noreferrer"><ArrowUpRight /></a>
          </div>
        </div>

        <div className="contact-card">
          <p className="eyebrow">{t.contactCardLabel}</p>
          <h2>{t.idea}</h2>
          <p>{t.choose}</p>

          <a href={`mailto:${EMAIL}?subject=Project%20Inquiry`} className="contact-option">
            <Mail /> {t.sendEmail} <ArrowUpRight />
          </a>

          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="contact-option">
            <Phone /> {t.whatsappMe} <ArrowUpRight />
          </a>

          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="contact-option">
            <Linkedin /> LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}

function NotFound() {
  const { t } = useOutletContext()

  return (
    <section className="not-found section-container">
      <p className="eyebrow">404 ERROR</p>
      <h1>{t.notFound}</h1>
      <p>{t.notFoundDesc}</p>
      <Link to="/" className="primary-btn">
        {t.backHome} <ArrowRight />
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}