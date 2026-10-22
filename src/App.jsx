
import React, { useState } from "react";
import "./App.css";


import {
  Code2,
  Globe,
  Smartphone,
  Layers,
  Palette,
  Settings,
  ArrowUpRight,
  Users,
  Rocket,
  GraduationCap,
} from "lucide-react";


// Shared contact action: WhatsApp on mobile, Gmail compose on desktop.
const handleContact = (
  message = "Hello LOOP X Technologies! I would like to know more about your services.",
  subject = "Inquiry - LOOP X Technologies"
) => {
  const phone = "918867648189"; // India country code + company number
  const email = "info@loopxtechnologies.com";
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    return;
  }

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(email)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(message)}`;
  window.open(gmailUrl, "_blank", "noopener,noreferrer");
};




const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },

  {
    label: "Products",
    href: "#products",
    dropdown: [
      { label: "FindMyPlayer", href: "/findmyplayer" },
      { label: "Poojari Connect", href: "/poojari-connect" },
      { label: "Healthcare Platform", href: "/healthcare-platform" },
      { label: "Construction Platform", href: "/construction-platform" },
    ],
  },

  {
    label: "Services",
    href: "#services",
    dropdown: [
      { label: "Software Development", href: "/software-development" },
      { label: "Web Development", href: "/web-development" },
      { label: "Mobile App Development", href: "/mobile-app-development" },
      { label: "AI & Digital Solutions", href: "/ai-digital-solutions" },
      { label: "IT Consulting & QA", href: "/it-consulting-qa" },
      { label: "Recruitment & Staffing", href: "/recruitment-staffing" },
      { label: "Payroll Services", href: "/payroll-services" },
      { label: "Workforce Consulting", href: "/workforce-consulting" },
    ],
  },

  { label: "Internships", href: "#internships" },

  {
    label: "Careers",
    href: "#careers",
    dropdown: [
      { label: "Software Development", href: "/careers/software-development" },
      { label: "Web & Mobile Development", href: "/careers/web-mobile-development" },
      { label: "QA & Automation Testing", href: "/careers/qa-automation" },
      { label: "Recruitment & HR", href: "/careers/recruitment-hr" },
      { label: "Business Development", href: "/careers/business-development" },
      { label: "Sales & Operations", href: "/careers/sales-operations" },
    ],
  },

  { label: "Contact", href: "#contact" },
];




const services = [
  {
    number: "01",
    icon: <Code2 />,
    visual: "code-visual",
    title: "Software Development",
    description:
      "Powerful, scalable software built around your business goals and real-world requirements.",
    tags: ["Custom Software", "Integration"],
  },
  {
    number: "02",
    icon: <Globe />,
    visual: "web-visual",
    title: "Web Development",
    description:
      "Modern websites and web applications designed for speed, usability, and growth.",
    tags: ["React", "Web Applications"],
  },
  {
    number: "03",
    icon: <Smartphone />,
    visual: "mobile-visual",
    title: "Mobile App Development",
    description:
      "Engaging mobile experiences that bring your ideas directly to your customers.",
    tags: ["Mobile Apps", "App Design"],
  },
  {
    number: "04",
    icon: <Layers />,
    visual: "product-visual",
    title: "Product Development",
    description:
      "Transform your idea into a digital product, from concept and MVP to launch.",
    tags: ["MVP", "Product Engineering"],
  },
  {
    number: "05",
    icon: <Palette />,
    visual: "design-visual",
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that make digital experiences simple and memorable.",
    tags: ["UI Design", "Prototyping"],
  },
  {
    number: "06",
    icon: <Settings />,
    visual: "it-visual",
    title: "IT Consulting & Support",
    description:
      "Practical technical guidance, software maintenance, testing, and ongoing support.",
    tags: ["IT Consulting", "Maintenance"],
  },
];


const products = [
  {
    number: "01",
    name: "FindMyPlayer",
    category: "SPORTS TECHNOLOGY",
    icon: "◉",
    description: "A sports-focused digital platform concept to help cricket players, teams, captains, and organizers connect.",
    status: "Product initiative",
    tone: "blue",
  },
  {
    number: "02",
    name: "Poojari Connect",
    category: "SERVICE PLATFORM",
    icon: "✳",
    description: "A planned platform concept connecting customers with priests and pandits for religious services and bookings.",
    status: "Planned platform",
    tone: "gold",
  },
  {
    number: "03",
    name: "Healthcare Platform",
    category: "HEALTH TECHNOLOGY",
    icon: "✚",
    description: "A planned digital platform concept for connecting patients, doctors, and hospitals.",
    status: "Planned platform",
    tone: "teal",
  },
  {
    number: "04",
    name: "Construction Platform",
    category: "CONSTRUCTION TECHNOLOGY",
    icon: "⌂",
    description: "A planned platform concept connecting builders, contractors, labour resources, and construction services.",
    status: "Planned platform",
    tone: "purple",
  },
];

const careerAreas = [
  "Software Development",
  "Web & Mobile Development",
  "QA & Automation Testing",
  "Recruitment & HR",
  "Business Development",
  "Sales & Operations",
];

const learningAreas = [
  "Web development",
  "Software development",
  "Mobile development",
  "QA and testing",
  "Project-based learning",
  "Industry-oriented skills",
];


const whyLoopXReasons = [
  {
    icon: <Code2 />,
    title: "Technology That Works",
    text: "We build practical software and digital solutions around real business needs, usability, and performance.",
    visual: "why-tech",
  },
  {
    icon: <Users />,
    title: "People-First Approach",
    text: "We value collaboration, clear communication, and strong relationships with clients and professionals.",
    visual: "why-people",
  },
  {
    icon: <Rocket />,
    title: "Ideas Into Products",
    text: "We help transform concepts into useful digital products through thoughtful planning and development.",
    visual: "why-product",
  },
  {
    icon: <GraduationCap />,
    title: "Learning & Growth",
    text: "We support practical skill development and opportunities for aspiring technology professionals.",
    visual: "why-learning",
  },
];





function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}


function Brand({ footer = false }) {
  return (
    <a
      className={`brand ${footer ? "brand-footer" : ""}`}
      href="#home"
      aria-label="Loop X Technologies Innovation Private Limited home"
    >
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-mark-l">L</span>
        <span className="brand-mark-x">X</span>
      </span>

      <span className="brand-copy">
        <span className="brand-name">
          LOOP<span>X</span>
        </span>

        <span className="brand-subtitle">Technologies</span>

        <span className="brand-company">
          Innovation Private Limited
        </span>
      </span>
    </a>
  );
}


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  function navigateToSection(event, href) {
    event.preventDefault();

    const sectionId = href.replace("#", "");
    closeMenu();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const section = document.getElementById(sectionId);
        const header = document.querySelector(".site-header");

        if (!section) {
          console.warn(`Section not found: ${sectionId}`);
          return;
        }

        const headerHeight = header
          ? header.getBoundingClientRect().height
          : 0;

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY -
          headerHeight;

        window.scrollTo({
          top: Math.max(0, sectionTop),
          behavior: "smooth",
        });

        window.history.replaceState(null, "", `#${sectionId}`);
      });
    });
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand />

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setOpenDropdown(null);
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <div
              key={item.label}
              className={`nav-item ${item.dropdown ? "has-dropdown" : ""
                } ${item.dropdown && openDropdown === item.label
                  ? "dropdown-open"
                  : ""
                }`}
              onMouseEnter={() => {
                if (item.dropdown && window.innerWidth > 768) {
                  setOpenDropdown(item.label);
                }
              }}
              onMouseLeave={() => {
                if (item.dropdown && window.innerWidth > 768) {
                  setOpenDropdown(null);
                }
              }}
            >
              <a
                className="nav-link"
                href={item.href}
                aria-haspopup={item.dropdown ? "true" : undefined}
                aria-expanded={
                  item.dropdown
                    ? openDropdown === item.label
                    : undefined
                }
                onClick={(event) => {
                  if (item.dropdown && window.innerWidth <= 768) {
                    event.preventDefault();

                    setOpenDropdown((current) =>
                      current === item.label ? null : item.label
                    );

                    return;
                  }

                  if (item.href.startsWith("#")) {
                    navigateToSection(event, item.href);
                  }
                }}
              >
                {item.label}

                {item.dropdown && (
                  <span className="dropdown-arrow">⌄</span>
                )}
              </a>

              {item.dropdown && (
                <div className="nav-dropdown-menu">
                  {item.dropdown.map((subItem) => (
                    <a
                      key={subItem.label}
                      href={subItem.href}
                      onClick={(event) => {
                        if (subItem.href.startsWith("#")) {
                          navigateToSection(event, subItem.href);
                        } else {
                          closeMenu();
                          // Normal navigation opens the dedicated URL.
                        }
                      }}
                    >
                      {subItem.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          <a
            className="nav-cta"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              closeMenu();
              handleContact();
            }}
          >
            Let's Talk <span>↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}



/* HERO: animated globe version */

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-dot" />
            LOOPX TECHNOLOGIES INNOVATION PVT LTD
          </div>

          <h1>
            Building
            <br />
            tomorrow<span className="hero-period">.</span>
            <br />
            <span className="gradient-text">Delivering</span>
            <br />
            excellence today<span className="hero-period">.</span>
          </h1>

          <p className="hero-description">
            We turn ideas into digital solutions, connect businesses with
            skilled talent, and help the next generation gain practical
            technology experience.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#services">
              Explore our services <span>↗</span>
            </a>
            <a className="button button-outline" href="#contact" onClick={(event) => { event.preventDefault(); handleContact(); }}>
              Contact us <span>→</span>
            </a>
          </div>

          <a className="hero-internship-link" href="#internships">
            <span className="internship-icon">✳</span>
            Explore internship opportunities
            <span className="link-arrow">↗</span>
          </a>
        </div>

        <div className="hero-visual" aria-label="Animated LoopX innovation globe">
          <div className="globe-scene">
            <div className="globe-halo" />
            <div className="globe-orbit globe-orbit-one" />
            <div className="globe-orbit globe-orbit-two" />
            <div className="globe-orbit globe-orbit-three" />

            <div className="globe-core">
              <div className="globe-latitudes" />
              <div className="globe-longitudes" />
              <div className="globe-shine" />
              <div className="globe-logo">
                <span className="globe-logo-l">L</span>
                <span className="globe-logo-x">X</span>
              </div>
              <span className="globe-caption">LOOPX INNOVATION</span>
            </div>

            <span className="globe-particle particle-one" />
            <span className="globe-particle particle-two" />
            <span className="globe-particle particle-three" />
            <span className="globe-particle particle-four" />
            <span className="globe-particle particle-five" />
            <span className="globe-spark globe-spark-one">✦</span>
            <span className="globe-spark globe-spark-two">✧</span>
          </div>

          <div className="float-card float-card-top">
            <span className="float-icon blue-icon">&lt;/&gt;</span>
            <span>
              <strong>Technology</strong>
              <small>Build what&apos;s next</small>
            </span>
            <span className="float-check">↗</span>
          </div>

          <div className="float-card float-card-bottom">
            <span className="float-icon teal-icon">◎</span>
            <span>
              <strong>Talent solutions</strong>
              <small>Connect people &amp; ideas</small>
            </span>
            <span className="float-check">↗</span>
          </div>

          <div className="visual-label label-one">IDEAS INTO REALITY</div>
          <div className="visual-label label-two">BUILT FOR GROWTH</div>
        </div>
      </div>

      <div className="container hero-bottom">
        <span>DIGITAL INNOVATION &amp; TECHNOLOGY</span>
        <span className="bottom-line" />
        <span>RECRUITMENT &amp; WORKFORCE</span>
        <span className="bottom-line" />
        <span>INTERNSHIP PROGRAMS</span>
      </div>
    </section>
  );
}

/* ABOUT: interactive 3D version */
function About() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState("mission");

  function handleMouseMove(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setTilt({ x: (0.5 - y) * 14, y: (x - 0.5) * 14 });
  }

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  function handleTouchMove(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const touch = event.touches[0];
    if (!touch) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (touch.clientX - rect.left) / rect.width;
    const y = (touch.clientY - rect.top) / rect.height;

    setTilt({ x: (0.5 - y) * 8, y: (x - 0.5) * 8 });
  }

  return (
    <section className="about-section" id="about">
      <div className="about-background-glow" />

      <div className="about-container">
        <div className="about-heading">
          <span className="about-eyebrow">
            <span className="about-eyebrow-line" />
            GET TO KNOW US
          </span>

          <h2>
            Technology with
            <br />
            <span>purpose.</span> Innovation with impact.
          </h2>

          <p>
            We combine technology, creativity, and practical thinking to build
            meaningful digital solutions and opportunities for businesses and
            emerging talent.
          </p>
        </div>

        <div className="about-main-grid">
          <div
            className="about-visual"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            onTouchMove={handleTouchMove}
            onTouchEnd={resetTilt}
          >
            <div className="about-visual-grid" />

            <div
              className="about-3d-scene"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="about-ring about-ring-one" />
              <div className="about-ring about-ring-two" />
              <div className="about-ring about-ring-three" />

              <div className="about-orbit-dot about-dot-blue" />
              <div className="about-orbit-dot about-dot-gold" />

              <div className="about-lx-core">
                <span className="about-lx-symbol">
                  L<span>X</span>
                </span>
                <span className="about-lx-caption">INNOVATION</span>
              </div>

              <div className="about-float-chip chip-top">
                <span>✦</span> IDEAS
              </div>

              <div className="about-float-chip chip-right">
                <span>↗</span> GROWTH
              </div>

              <div className="about-float-chip chip-bottom">
                <span>◈</span> TECHNOLOGY
              </div>
            </div>

            <div className="about-visual-caption">
              <span className="about-caption-dot" />
              Turning possibilities into progress
            </div>
          </div>

          <div className="about-story">
            <span className="about-story-label">WHO WE ARE</span>

            <h3>
              More than technology.
              <br />
              <span>A partner in progress.</span>
            </h3>

            <p>
              LOOP X Technologies Innovation Private Limited is focused on
              digital solutions, product innovation, and creating pathways
              for people to develop practical skills.
            </p>

            <p>
              Our approach brings together thoughtful engineering,
              business-focused solutions, and a learning mindset to help turn
              ideas into real-world outcomes.
            </p>

            <div className="about-feature-list">
              <div className="about-feature">
                <span className="about-feature-check">✓</span>
                <div>
                  <strong>Technology-first thinking</strong>
                  <small>Solutions designed around real needs</small>
                </div>
              </div>

              <div className="about-feature">
                <span className="about-feature-check">✓</span>
                <div>
                  <strong>People-focused approach</strong>
                  <small>Opportunities for learning and growth</small>
                </div>
              </div>

              <div className="about-feature">
                <span className="about-feature-check">✓</span>
                <div>
                  <strong>Built for long-term value</strong>
                  <small>Practical solutions with purpose</small>
                </div>
              </div>
            </div>

            <a href="#services" className="about-explore-link">
              Discover what we do <span>↗</span>
            </a>
          </div>
        </div>

        {/* UPDATED MISSION AND VISION */}
        <div className="about-purpose">
          <button
            type="button"
            className={`about-purpose-card ${activeCard === "mission" ? "is-active" : ""
              }`}
            onClick={() => setActiveCard("mission")}
            aria-pressed={activeCard === "mission"}
          >
            <span className="about-purpose-number">01 / OUR MISSION</span>

            <span className="about-purpose-icon">✦</span>

            <strong>Deliver technology that creates real value.</strong>

            <span className="about-purpose-description">
              Our mission is to deliver reliable, innovative, and cost-effective
              technology solutions through software development, web and mobile
              application development, IT staffing and recruitment, and
              industry-oriented internship programs.
              <br />
              <br />
              We are committed to helping businesses turn ideas into practical
              digital products, connecting companies with the right
              professionals, equipping students with hands-on industry
              experience, and developing scalable technology platforms that
              create value for customers, employees, and society.
            </span>

            <span className="about-purpose-action">
              {activeCard === "mission" ? "SELECTED" : "EXPLORE"} ↗
            </span>
          </button>

          <button
            type="button"
            className={`about-purpose-card ${activeCard === "vision" ? "is-active" : ""
              }`}
            onClick={() => setActiveCard("vision")}
            aria-pressed={activeCard === "vision"}
          >
            <span className="about-purpose-number">02 / OUR VISION</span>

            <span className="about-purpose-icon gold">◎</span>

            <strong>Build a globally recognized technology ecosystem.</strong>

            <span className="about-purpose-description">
              To become a trusted and globally recognized technology innovation
              company that empowers businesses through digital transformation,
              connects organizations with skilled talent, and creates
              opportunities for the next generation of technology professionals.
              <br />
              <br />
              Our vision is to build a technology-driven ecosystem where
              innovation, talent, and digital solutions work together to solve
              real-world problems and create sustainable growth.
            </span>

            <span className="about-purpose-action">
              {activeCard === "vision" ? "SELECTED" : "EXPLORE"} ↗
            </span>
          </button>
        </div>

        <div className="about-bottom-line">
          <span>THINK DIFFERENTLY.</span>
          <span className="about-bottom-star">✳</span>
          <span>BUILD PURPOSEFULLY.</span>
          <span className="about-bottom-star">✳</span>
          <span>MOVE FORWARD.</span>
        </div>
      </div>
    </section>
  );
}
/* PRODUCT ARTWORK: four distinct animated scenes */

function ProductArtwork({ tone, icon, name }) {
  if (tone === "blue") {
    return (
      <div className="product-art product-art-blue">
        <div className="fmp-scene">
          <div className="fmp-orbit fmp-orbit-one"><span className="fmp-player">●</span></div>
          <div className="fmp-orbit fmp-orbit-two"><span className="fmp-player">◆</span></div>
          <div className="fmp-orbit fmp-orbit-three"><span className="fmp-player">●</span></div>
          <div className="fmp-core"><span>球</span></div>
          <span className="product-art-label">FIND · CONNECT · PLAY</span>
        </div>
      </div>
    );
  }

  if (tone === "gold") {
    return (
      <div className="product-art product-art-gold">
        <div className="pujari-scene">
          <div className="pujari-orbit pujari-orbit-one"><span>✦</span></div>
          <div className="pujari-orbit pujari-orbit-two"><span>✧</span></div>
          <div className="pujari-orbit pujari-orbit-three"><span>✦</span></div>
          <div className="pujari-sun">ॐ</div>
          <span className="product-art-label">TRADITION · CONNECTION</span>
        </div>
      </div>
    );
  }

  if (tone === "teal") {
    return (
      <div className="product-art product-art-teal">
        <div className="health-scene">
          <div className="health-orbit health-orbit-one" />
          <div className="health-orbit health-orbit-two" />
          <div className="health-core">+</div>
          <span className="health-node health-node-one">✚</span>
          <span className="health-node health-node-two">♥</span>
          <span className="health-node health-node-three">✚</span>
          <span className="product-art-label">CARE · CONNECT · SUPPORT</span>
        </div>
      </div>
    );
  }

  if (tone === "purple") {
    return (
      <div className="product-art product-art-purple">
        <div className="build-scene">
          <div className="build-scan" />
          <div className="build-building">
            <div className="build-roof" />
            <div className="build-floor floor-one"><span /><span /><span /></div>
            <div className="build-floor floor-two"><span /><span /><span /></div>
            <div className="build-floor floor-three"><span /><span /><span /></div>
          </div>
          <div className="build-beam beam-one" />
          <div className="build-beam beam-two" />
          <span className="product-art-label">BUILD · CONNECT · GROW</span>
        </div>
      </div>
    );
  }

  return (
    <div className="product-art">
      <div className="product-art-ring ring-one" />
      <div className="product-art-ring ring-two" />
      <div className="product-art-symbol">{icon}</div>
      <span className="art-star star-a">✦</span>
      <span className="art-star star-b">✧</span>
      <span className="product-art-label">{name}</span>
    </div>
  );
}

function Products() {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <SectionHeading
          eyebrow="OUR PRODUCT PORTFOLIO"
          title="Ideas becoming digital experiences."
          description="Explore LOOPX product initiatives designed around real-world needs. Planned platforms are identified transparently."
        />

        <div className="products-grid">
          {products.map((product) => (
            <article className={`product-card product-${product.tone}`} key={product.name}>
              <div className="product-card-top">
                <span className="product-number">{product.number}</span>
                <span className="product-category">{product.category}</span>
              </div>

              <ProductArtwork tone={product.tone} icon={product.icon} name={product.name} />

              <div className="product-info">
                <span className="product-status"><span /> {product.status}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <a href="#contact" className="product-link">
                  Discuss this initiative <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="product-disclaimer">
          Product descriptions reflect the company profile. Availability and
          launch status should be confirmed before publication.
        </p>
      </div>
    </section>
  );
}



function ServiceVisual({ type }) {
  return (
    <div className={`service-visual ${type}`} aria-hidden="true">
      {type === "mobile-visual" ? (
        <div className="visual-phone">
          <div className="phone-speaker" />
          <div className="phone-screen">
            <span className="screen-orb" />
            <span className="screen-line line-one" />
            <span className="screen-line line-two" />
            <span className="screen-button" />
          </div>
        </div>
      ) : type === "web-visual" ? (
        <div className="visual-browser">
          <div className="browser-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="browser-content">
            <span className="browser-sidebar" />
            <div className="browser-main">
              <span />
              <span />
              <span />
              <div className="browser-chart">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      ) : type === "code-visual" ? (
        <div className="visual-code">
          <span className="code-bracket">{"</>"}</span>
          <span className="code-line code-line-one" />
          <span className="code-line code-line-two" />
          <span className="code-line code-line-three" />
        </div>
      ) : type === "product-visual" ? (
        <div className="visual-cubes">
          <span className="cube cube-one" />
          <span className="cube cube-two" />
          <span className="cube cube-three" />
        </div>
      ) : type === "design-visual" ? (
        <div className="visual-design">
          <span className="design-panel panel-one" />
          <span className="design-panel panel-two" />
          <span className="design-color color-one" />
          <span className="design-color color-two" />
          <span className="design-color color-three" />
        </div>
      ) : (
        <div className="visual-network">
          <span className="network-center" />
          <span className="network-node node-one" />
          <span className="network-node node-two" />
          <span className="network-node node-three" />
          <span className="network-node node-four" />
        </div>
      )}
    </div>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="OUR EXPERTISE"
          title="Ideas into digital experiences."
          description="We design, develop, and deliver technology solutions that help businesses and products move forward."
        />

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-icon">{service.icon}</span>
                <span className="service-number">{service.number}</span>
              </div>

              <ServiceVisual type={service.visual} />

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a
                href="#contact"
                className="service-arrow"
                aria-label={`Enquire about ${service.title}`}
              >
                <span>Explore service</span>
                <ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>

        <div className="services-bottom">
          <div>
            <span className="services-bottom-label">
              HAVE AN IDEA?
            </span>
            <h3>Let's turn it into something real.</h3>
            <p>
              Let's discuss your project and find the right solution.
            </p>
          </div>

          <a href="#contact" className="services-cta" onClick={(event) => { event.preventDefault(); handleContact("Hello LOOPX Technologies! I would like to discuss a technology project or service.", "Technology Services Enquiry"); }}>
            Let's Talk <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}


function WhyLoopX() {
  const whyImages = [
    {
      src: "/images/technology.jpg",
      alt: "Software development and technology",
    },
    {
      src: "/images/people.jpg",
      alt: "Teamwork and collaboration",
    },
    {
      src: "/images/products.jpg",
      alt: "Digital product design",
    },
    {
      src: "/images/learning-growth.png",
      alt: "Students learning programming with a mentor",
    },
  ];

  return (
    <section className="why-section">
      <div className="container why-layout">
        <div className="why-intro">
          <span className="eyebrow">WHY LOOPX</span>

          <h2>
            The right ideas.
            <br />
            <span>The right people.</span>
          </h2>

          <p>
            We bring technology, digital product development, and people
            together to create practical solutions and meaningful
            opportunities.
          </p>

          <a className="button button-primary" href="#contact">
            Meet your next partner <span>↗</span>
          </a>

          <div className="why-highlight">
            <span className="why-highlight-dot" />
            <span>Technology · People · Progress</span>
          </div>
        </div>

        <div className="why-grid">
          {whyLoopXReasons.map((reason, index) => (
            <article
              className={`why-card ${reason.visual}`}
              key={reason.title}
            >
              <div className="why-card-top">
                <span className="why-icon">{reason.icon}</span>
                <span className="why-number">0{index + 1}</span>
              </div>

              <div className="why-card-glow" />

              <img
                className="why-card-image"
                src={whyImages[index].src}
                alt={whyImages[index].alt}
                loading="lazy"
              />

              <h3>{reason.title}</h3>
              <p>{reason.text}</p>

              <span className="why-card-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Internships() {
  return (
    <section className="section internship-section" id="internships">
      <div className="container internship-layout">
        <div className="internship-content">
          <span className="eyebrow">LEARN · BUILD · GROW</span>
          <h2>Your potential.<br /><span>Put into practice.</span></h2>
          <p>
            Our internship and project training initiatives aim to bridge the
            gap between academic learning and industry expectations. Build
            practical skills, develop confidence, and prepare for real-world
            opportunities.
          </p>

          <div className="learning-list">
            {learningAreas.map((area) => (
              <span key={area}><span className="learning-check">✓</span>{area}</span>
            ))}
          </div>

          <a className="button button-primary" href="#contact" onClick={(event) => { event.preventDefault(); handleContact("Hello LOOPX Technologies! I am interested in your internship programs. Please share available opportunities, eligibility, duration, fees, and the application process.", "Internship Enquiry"); }}>
            Enquire about internships <span>↗</span>
          </a>
          <p className="small-note">
            Confirm batch availability, duration, fees, eligibility, and
            certificate criteria with LOOP  X before publishing.
          </p>
        </div>

        <div className="internship-visual">
          <div className="learning-window">
            <div className="window-top">
              <div className="window-dots"><span /><span /><span /></div>
              <span>learning-path.jsx</span>
              <span className="window-menu">···</span>
            </div>

            <div className="code-lines" aria-hidden="true">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> future = <span className="code-green">&quot;yours&quot;</span>;</p>
              <p><span className="code-muted">02</span></p>
              <p><span className="code-muted">03</span> <span className="code-purple">function</span> <span className="code-blue">learn</span>() {"{"}</p>
              <p><span className="code-muted">04</span> &nbsp;practice();</p>
              <p><span className="code-muted">05</span> &nbsp;buildProjects();</p>
              <p><span className="code-muted">06</span> &nbsp;growSkills();</p>
              <p><span className="code-muted">07</span> &nbsp;<span className="code-purple">return</span> opportunity;</p>
              <p><span className="code-muted">08</span> {"}"}</p>
            </div>

            <div className="learning-progress">
              <div className="progress-heading">
                <span>YOUR LEARNING JOURNEY</span>
                <span>KEEP GROWING ↗</span>
              </div>
              <div className="progress-track"><span /></div>
              <div className="progress-labels">
                <span>Learn</span><span>Practice</span><span>Build</span><span>Grow</span>
              </div>
            </div>
          </div>
          <div className="internship-orbit" />
          <span className="internship-star">✦</span>
        </div>
      </div>
    </section>
  );
}

function Careers() {
  return (
    <section className="section careers-section" id="careers">
      <div className="container careers-layout">
        <div className="careers-copy">
          <span className="eyebrow">CAREERS AT LOOPX</span>
          <h2>Do meaningful work.<br /><span>Grow with us.</span></h2>
          <p>
            We are building a team of technology and business professionals.
            Explore career areas relevant to your skills and experience.
          </p>
          <a className="button button-primary" href="#contact" onClick={(event) => { event.preventDefault(); handleContact("Hello LOOPX Technologies! I would like to enquire about current career opportunities.", "Careers Enquiry"); }}>
            Connect with our team <span>↗</span>
          </a>
        </div>

        <div className="career-panel">
          <div className="career-panel-heading">
            <div>
              <span className="eyebrow">CAREER AREAS</span>
              <h3>Where could you contribute?</h3>
            </div>
            <span className="career-heading-icon">↗</span>
          </div>

          {careerAreas.map((area, index) => (
            <div className="career-row" key={area}>
              <span className="career-row-number">0{index + 1}</span>
              <span>{area}</span>
              <a href="#contact" aria-label={`Enquire about ${area}`}>↗</a>
            </div>
          ))}

          <p className="small-note">
            Roles and vacancies are subject to availability. Contact LOOPX
            to enquire about current opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    interest: "Technology solutions",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const phone = "8867648189";
  const emailAddress = "info@loopxtechnologies.com";
  const instagramUrl = "https://www.instagram.com/loopx628/";
  const address =
    "Flat No. A104, 1st Floor, WQ2R+2GJ, Kuthaganahalli, Kamanahalli, Karnataka 562125";

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(address);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const message = [
      "Hello LOOPX Technologies!",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Area of interest: ${form.interest}`,
      `Message: ${form.message}`,
    ].join("\\n");
    handleContact(message, `Website enquiry: ${form.interest}`);
    setSubmitted(true);
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        {/* CONTACT BANNER */}
        <div className="contact-banner">
          <div className="contact-banner-glow" />

          <span className="eyebrow">
            LET&apos;S START SOMETHING
          </span>

          <h2>
            Let&apos;s build your team.
            <br />
            <span>Let&apos;s build your technology.</span>
          </h2>

          <p>
            Tell us what you&apos;re working on or what kind of
            talent you need. Let&apos;s explore the right next
            step together.
          </p>

          <a
            className="button button-light"
            href={`mailto:${emailAddress}`}
          >
            Talk to our team <span>↗</span>
          </a>

          <div
            className="contact-banner-decoration"
            aria-hidden="true"
          >
            LX
          </div>
        </div>

        {/* CONTACT DETAILS AND FORM */}
        <div className="contact-layout">
          <div className="contact-details">
            <span className="eyebrow">CONTACT LOOPX</span>

            <h2>We&apos;re ready to listen.</h2>

            <p>
              Reach out about software development, recruitment,
              staffing, payroll support, internships, or career
              enquiries.
            </p>

            {/* EMAIL */}
            <a
              className="contact-detail"
              href={`mailto:${emailAddress}`}
            >
              <span className="contact-detail-icon">@</span>

              <span>
                <small>EMAIL US</small>
                <strong>{emailAddress}</strong>
              </span>

              <span className="contact-detail-arrow">↗</span>
            </a>

            {/* MOBILE PHONE */}
            <a
              className="contact-detail"
              href={`tel:+91${phone}`}
            >
              <span className="contact-detail-icon">☎</span>

              <span>
                <small>CALL US</small>
                <strong>+91 {phone}</strong>
              </span>

              <span className="contact-detail-arrow">↗</span>
            </a>

            {/* WHATSAPP */}
            <a
              className="contact-detail"
              href={`https://wa.me/91${phone}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact LOOP X on WhatsApp"
            >
              <span className="contact-detail-icon">◉</span>

              <span>
                <small>WHATSAPP</small>
                <strong>Chat with our team</strong>
              </span>

              <span className="contact-detail-arrow">↗</span>
            </a>

            {/* OFFICE ADDRESS */}
            <a
              className="contact-detail"
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-detail-icon">⌖</span>

              <span>
                <small>OFFICE ADDRESS</small>
                <strong>{address}</strong>
              </span>

              <span className="contact-detail-arrow">↗</span>
            </a>

            {/* INSTAGRAM */}
            <a
              className="contact-detail"
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-detail-icon">◎</span>

              <span>
                <small>FOLLOW US ON INSTAGRAM</small>
                <strong>@loopx628</strong>
              </span>

              <span className="contact-detail-arrow">↗</span>
            </a>

            {/* WEBSITE */}
            <a
              className="contact-detail"
              href="https://www.loopxtechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-detail-icon">↗</span>

              <span>
                <small>WEBSITE</small>
                <strong>www.loopxtechnologies.com</strong>
              </span>

              <span className="contact-detail-arrow">↗</span>
            </a>
          </div>

          {/* CONTACT FORM */}
          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <h3>Tell us about your requirement</h3>

            <p>
              Fill in the details and your email application
              will open with your enquiry prepared.
            </p>

            <div className="form-row">
              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <label>
              What can we help with?
              <select
                name="interest"
                value={form.interest}
                onChange={handleChange}
              >
                <option>Technology solutions</option>
                <option>Recruitment and staffing</option>
                <option>Payroll and workforce services</option>
                <option>Internship enquiry</option>
                <option>Career enquiry</option>
                <option>Product enquiry</option>
                <option>Other business enquiry</option>
              </select>
            </label>

            <label>
              Your message
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a little about your requirement..."
                rows={4}
                required
              />
            </label>

            <button
              className="button button-primary form-submit"
              type="submit"
            >
              Prepare email enquiry <span>↗</span>
            </button>

            {submitted && (
              <p className="form-feedback" role="status">
                Your email application should open. Send the
                prepared message to complete your enquiry.
              </p>
            )}

            <p className="form-privacy">
              This form opens your email application. It does
              not store or submit your details to a server.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}




function Footer() {
  const companyAddress =
    "Flat No. A104, 1st Floor, WQ2R+2GJ, Kuthaganahalli, Kamanahalli, Karnataka 562125";

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyAddress)}`;

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Brand footer />

          <p className="footer-description">
            Empowering businesses through technology,
            innovation, and reliable digital solutions.
            Building opportunities for the next generation.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/loopx628/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              Instagram ↗
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>

          <a href="mailto:info@loopxtechnologies.com">
            <span className="footer-label">EMAIL</span>
            info@loopxtechnologies.com
          </a>

          <a href="tel:+918867648189">
            <span className="footer-label">PHONE</span>
            +91 88676 48189
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="footer-label">OFFICE ADDRESS</span>
            {companyAddress}
            <span className="footer-map-link">View on Google Maps ↗</span>
          </a>

          <a
            href="https://www.loopxtechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="footer-label">WEBSITE</span>
            www.loopxtechnologies.com
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} LOOP X Technologies
          Innovation Private Limited. All rights reserved.
        </span>

        <a href="mailto:info@loopxtechnologies.com?subject=Privacy%20Policy%20Enquiry">
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}


/* MAIN APP: the only default export */

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Services />
        <WhyLoopX />
        <Internships />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
