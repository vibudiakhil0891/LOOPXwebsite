
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import QuoteWizard from "./QuoteWizard";
import LoopXAI from "./LoopXAI";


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
  BrainCircuit,
  Laptop,
  Network,
  Lightbulb,
  ShieldCheck,
  Wrench,
  UserCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Sparkles,
  X,
  Calculator,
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
      { label: "FindMyPlayer", href: "#products" },
      { label: "Poojari Connect", href: "#products" },
      { label: "Healthcare Platform", href: "#products" },
      { label: "Construction Platform", href: "#products" },
    ],
  },

  {
    label: "Services",
    href: "#services",
    dropdown: [
      { label: "Software Development", href: "/software-development" },
      { label: "Web Development", href: "/web-development" },
      { label: "Mobile App Development", href: "/mobile-app-development" },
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
    title: "Custom Web Application Development",
    category: "Engineering",
    icon: "Code2",
    description:
      "High-performance, scalable web portals, Progressive Web Apps, and enterprise SaaS platforms.",
    tags: ["React", "Angular", "Node.js", "Express", "TypeScript", "Next.js", "Tailwind CSS", "PostgreSQL"],
    capabilities: [
      "Single Page Applications and PWAs",
      "Microservices architecture",
      "Real-time WebSocket data feeds",
      "SEO and Core Web Vitals optimization",
      "Serverless and edge computing",
    ],
    deliverables: [
      "Responsive frontend web application",
      "Scalable backend and API integration",
      "Interactive admin dashboard",
      "API documentation",
      "Deployment and CI/CD setup",
    ],
    technologies: [
      "React", "Angular", "Node.js", "Express",
      "TypeScript", "Next.js", "Tailwind CSS", "PostgreSQL",
    ],
  },
  {
    number: "02",
    title: "Cross-Platform Mobile App Development",
    category: "Engineering",
    icon: "Smartphone",
    description:
      "Mobile applications designed for Android and iOS with consistent experiences across devices.",
    tags: ["React Native", "Flutter", "Dart", "Android", "iOS"],
    capabilities: [
      "Cross-platform mobile applications",
      "Responsive mobile interfaces",
      "API and backend integration",
      "Push notifications",
      "Mobile performance optimization",
    ],
    deliverables: [
      "Mobile application UI",
      "Application source code",
      "Backend and API integration",
      "Testing and release preparation",
      "Technical documentation",
    ],
    technologies: [
      "React Native", "Flutter", "Dart", "JavaScript", "REST APIs",
    ],
  },


  {
    number: "04",
    title: "UI/UX Design & Product Strategy",
    category: "Design",
    icon: "Palette",
    description:
      "User-focused design, wireframes, interactive prototypes, and consistent design systems.",
    tags: ["Figma", "Wireframes", "Prototypes", "Design Systems"],
    capabilities: [
      "User research and journey mapping",
      "Wireframing and information architecture",
      "High-fidelity interface design",
      "Interactive prototyping",
      "Responsive design systems",
    ],
    deliverables: [
      "User flows and wireframes",
      "High-fidelity UI designs",
      "Interactive prototype",
      "Reusable design components",
      "Developer handoff assets",
    ],
    technologies: [
      "Figma", "Design Systems", "Prototyping", "Responsive Design",
    ],
  },
  {
    number: "05",
    title: "Software Development",
    category: "Engineering",
    icon: "Laptop",
    description:
      "Custom software and business applications tailored to operational requirements.",
    tags: ["Python", "JavaScript", "Django", "PostgreSQL"],
    capabilities: [
      "Custom business software",
      "Workflow and process automation",
      "Database-driven applications",
      "Third-party integrations",
      "Scalable application architecture",
    ],
    deliverables: [
      "Requirements and solution design",
      "Custom application",
      "Database implementation",
      "Testing and deployment support",
      "Technical documentation",
    ],
    technologies: [
      "Python", "Django", "JavaScript", "React", "PostgreSQL",
    ],
  },
  {
    number: "06",
    title: "API Development & Integration",
    category: "Engineering",
    icon: "Network",
    description:
      "API development and system integrations that help applications exchange data reliably.",
    tags: ["REST APIs", "Django REST Framework", "JSON", "PostgreSQL"],
    capabilities: [
      "REST API development",
      "Third-party service integration",
      "Authentication and permissions",
      "API validation and testing",
      "API performance improvements",
    ],
    deliverables: [
      "API endpoints",
      "Integration implementation",
      "Request and response validation",
      "API documentation",
      "Integration testing",
    ],
    technologies: [
      "Django REST Framework", "Python", "JSON", "PostgreSQL", "Postman",
    ],
  },
  {
    number: "07",
    title: "IT Consulting & Digital Transformation",
    category: "Consulting",
    icon: "Lightbulb",
    description:
      "Technology guidance to help businesses improve systems, processes, and digital operations.",
    tags: ["IT Consulting", "Solution Design", "Digital Strategy"],
    capabilities: [
      "Technology assessment",
      "Application and platform planning",
      "Workflow improvement",
      "System integration planning",
      "Digital solution recommendations",
    ],
    deliverables: [
      "Requirements assessment",
      "Solution recommendations",
      "Technical roadmap",
      "Implementation planning",
      "Project documentation",
    ],
    technologies: [
      "Solution Architecture", "Cloud Platforms", "APIs", "Business Analysis",
    ],
  },
  {
    number: "08",
    title: "Quality Assurance & Software Testing",
    category: "Quality",
    icon: "ShieldCheck",
    description:
      "Software testing and quality checks to improve application reliability and user experience.",
    tags: ["Manual Testing", "API Testing", "Postman", "QA"],
    capabilities: [
      "Functional testing",
      "Regression testing",
      "API testing",
      "Cross-browser testing",
      "Bug reporting and verification",
    ],
    deliverables: [
      "Test plans and test cases",
      "Test execution reports",
      "Defect documentation",
      "API test results",
      "Release quality summary",
    ],
    technologies: [
      "Postman", "Browser DevTools", "Test Cases", "Bug Tracking",
    ],
  },
  {
    number: "09",
    title: "Software Maintenance & Support",
    category: "Support",
    icon: "Wrench",
    description:
      "Ongoing technical support, troubleshooting, and improvements for existing applications.",
    tags: ["Maintenance", "Troubleshooting", "Optimization"],
    capabilities: [
      "Application issue diagnosis",
      "Bug fixes and updates",
      "Performance optimization",
      "Dependency and compatibility updates",
      "Technical support",
    ],
    deliverables: [
      "Issue assessment",
      "Approved fixes and updates",
      "Performance recommendations",
      "Maintenance summary",
      "Technical handover",
    ],
    technologies: [
      "Application Monitoring", "Git", "Debugging Tools", "Testing Tools",
    ],
  },
  {
    number: "10",
    title: "Recruitment & Talent Acquisition",
    category: "Workforce",
    icon: "Users",
    description:
      "Recruitment support to help organizations identify and connect with suitable candidates.",
    tags: ["Talent Sourcing", "Screening", "Recruitment"],
    capabilities: [
      "Candidate sourcing",
      "Resume screening",
      "Interview coordination",
      "Candidate pipeline support",
      "Hiring process coordination",
    ],
    deliverables: [
      "Candidate shortlist",
      "Screening summaries",
      "Interview coordination",
      "Recruitment progress updates",
      "Hiring pipeline support",
    ],
    technologies: [
      "Recruitment Platforms", "Applicant Tracking", "Digital Communication",
    ],
  },
  {
    number: "11",
    title: "Contract Staffing",
    category: "Workforce",
    icon: "UserCheck",
    description:
      "Flexible staffing support for project-based and changing workforce requirements.",
    tags: ["Contract Talent", "Workforce Planning", "Staffing"],
    capabilities: [
      "Role and resource requirement analysis",
      "Candidate matching",
      "Contract staffing coordination",
      "Resource planning support",
      "Staffing progress tracking",
    ],
    deliverables: [
      "Role requirement summary",
      "Suitable candidate profiles",
      "Staffing coordination",
      "Resource status updates",
      "Engagement documentation",
    ],
    technologies: [
      "Workforce Planning", "Recruitment Systems", "Reporting Tools",
    ],
  },
  {
    number: "13",
    title: "Chatbot Solutions",
    category: "Digital Solutions",
    icon: "BrainCircuit",
    description:
      "Build chatbot solutions that help businesses answer customer queries, share information, and improve digital support experiences.",
    tags: [
      "Customer Support",
      "Website Integration",
      "Conversational Interfaces",
      "Business Assistance",
    ],
    capabilities: [
      "Customer query handling",
      "Website chatbot integration",
      "Frequently asked questions support",
      "Business information assistance",
      "Chatbot workflow configuration",
    ],
    deliverables: [
      "Website chatbot integration",
      "Chatbot conversation flows",
      "Frequently asked questions setup",
      "Chatbot configuration",
      "Implementation documentation",
    ],
    technologies: [
      "React",
      "REST APIs",
      "Python",
      "Django",
    ],
  },
  {
    number: "12",
    title: "Payroll & Workforce Consulting",
    category: "Workforce",
    icon: "BriefcaseBusiness",
    description:
      "Payroll administration support and workforce planning services aligned with business needs.",
    tags: ["Payroll Support", "Workforce Planning", "Consulting"],
    capabilities: [
      "Payroll process coordination",
      "Workforce planning support",
      "Employee data administration support",
      "Process improvement recommendations",
      "Workforce reporting support",
    ],
    deliverables: [
      "Requirements assessment",
      "Process documentation",
      "Workforce recommendations",
      "Administrative workflow support",
      "Service progress reports",
    ],
    technologies: [
      "Payroll Systems", "Spreadsheets", "Reporting Tools", "HR Platforms",
    ],
  },
];

const serviceMenuTitleMap = {
  "Software Development": "Software Development",
  "Web Development": "Custom Web Application Development",
  "Mobile App Development": "Cross-Platform Mobile App Development",
  "IT Consulting & QA": "IT Consulting & Digital Transformation",
  "Recruitment & Staffing": "Recruitment & Talent Acquisition",
  "Payroll Services": "Payroll & Workforce Consulting",
  "Workforce Consulting": "Payroll & Workforce Consulting",
};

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


function Header({ onOpenService, onOpenProduct }) {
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
          console.warn(`Section with id="${sectionId}" was not found.`);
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

  function openServiceFromMenu(subItem) {
    const serviceTitle = serviceMenuTitleMap[subItem.label];

    const selectedService = services.find(
      (serviceItem) => serviceItem.title === serviceTitle
    );

    closeMenu();

    if (selectedService) {
      onOpenService?.(selectedService);
    } else {
      console.warn(`Could not find a service matching: ${subItem.label}`);
    }
  }

  function openProductFromMenu(subItem) {
    const productMenuTitleMap = {
      FindMyPlayer: "FindMyPlayer",
      "Poojari Connect": "Poojari Connect",
      "Healthcare Platform": "Healthcare Platform",
      "Construction Platform": "Construction Platform",
    };

    const productName = productMenuTitleMap[subItem.label];

    closeMenu();

    if (productName && typeof onOpenProduct === "function") {
      onOpenProduct(productName);
    } else {
      console.warn(`Could not open product: ${subItem.label}`);
    }
  }

  function handleDropdownItemClick(event, item, subItem) {
    if (item.label === "Services") {
      event.preventDefault();
      openServiceFromMenu(subItem);
      return;
    }

    if (item.label === "Products") {
      event.preventDefault();
      openProductFromMenu(subItem);
      return;
    }

    if (subItem.href?.startsWith("#")) {
      navigateToSection(event, subItem.href);
    } else {
      closeMenu();
    }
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
          {navigation.map((item) => {
            const dropdownIsOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className={`nav-item ${item.dropdown ? "has-dropdown" : ""
                  } ${item.dropdown && dropdownIsOpen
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
                    item.dropdown ? dropdownIsOpen : undefined
                  }
                  onClick={(event) => {
                    if (item.dropdown) {
                      if (window.innerWidth <= 768) {
                        event.preventDefault();

                        setOpenDropdown((current) =>
                          current === item.label ? null : item.label
                        );
                        return;
                      }

                      if (item.href?.startsWith("#")) {
                        navigateToSection(event, item.href);
                      }

                      return;
                    }

                    if (item.href?.startsWith("#")) {
                      navigateToSection(event, item.href);
                    }
                  }}
                >
                  {item.label}

                  {item.dropdown && (
                    <span className="dropdown-arrow" aria-hidden="true">
                      ⌄
                    </span>
                  )}
                </a>

                {item.dropdown && (
                  <div className="nav-dropdown-menu">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem.label}
                        href={subItem.href}
                        onClick={(event) =>
                          handleDropdownItemClick(event, item, subItem)
                        }
                      >
                        {subItem.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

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


function Products({
  selectedProductName,
  setSelectedProductName,
}) {
  const [cardSelectedProduct, setCardSelectedProduct] = useState(null);

  const productDetails = {
    FindMyPlayer: {
      eyebrow: "SPORTS TECHNOLOGY",
      about:
        "A sports-focused digital platform concept designed to help cricket players, teams, captains, and organizers connect through a dedicated digital experience.",
      features: [
        {
          title: "Player Discovery",
          description:
            "Explore ways for cricket players to showcase their profiles, skills, and playing experience.",
        },
        {
          title: "Team Connections",
          description:
            "Support connections between cricket players, captains, and teams.",
        },
        {
          title: "Organizer Support",
          description:
            "Explore digital tools to help cricket organizers coordinate talent and team requirements.",
        },
      ],
    },

    "Poojari Connect": {
      eyebrow: "SERVICE PLATFORM",
      about:
        "A planned digital platform concept intended to help people discover and connect with priests and traditional religious services.",
      features: [
        {
          title: "Service Discovery",
          description:
            "Explore ways for users to discover relevant priest and religious service options.",
        },
        {
          title: "Service Connections",
          description:
            "Support connections between users and service providers.",
        },
        {
          title: "Convenient Coordination",
          description:
            "Explore digital approaches to service enquiries and coordination.",
        },
      ],
    },

    "Healthcare Platform": {
      eyebrow: "HEALTHCARE TECHNOLOGY",
      about:
        "A planned healthcare platform concept focused on improving digital connections between patients, healthcare professionals, and healthcare organizations.",
      features: [
        {
          title: "Patient Connections",
          description:
            "Explore digital ways to connect patients with healthcare services.",
        },
        {
          title: "Provider Discovery",
          description:
            "Support discovery of relevant healthcare professionals and organizations.",
        },
        {
          title: "Healthcare Coordination",
          description:
            "Explore convenient ways to organize healthcare enquiries and service information.",
        },
      ],
    },

    "Construction Platform": {
      eyebrow: "CONSTRUCTION TECHNOLOGY",
      about:
        "A planned digital platform concept designed around connections between builders, contractors, workers, and construction service providers.",
      features: [
        {
          title: "Resource Discovery",
          description:
            "Explore ways to discover construction resources and relevant service providers.",
        },
        {
          title: "Project Connections",
          description:
            "Support connections between builders, contractors, and other project participants.",
        },
        {
          title: "Service Coordination",
          description:
            "Explore digital approaches to construction-related enquiries and coordination.",
        },
      ],
    },
  };

  // Find the matching product using the name supplied by the header.

  const productNameAliases = {
    "Poojari Connect": ["Poojari Connect", "PujariHub"],
    FindMyPlayer: ["FindMyPlayer", "Find My Player"],
    "Healthcare Platform": ["Healthcare Platform"],
    "Construction Platform": ["Construction Platform"],
  };

  const headerProduct = selectedProductName
    ? products.find((product) =>
      (
        productNameAliases[selectedProductName] || [
          selectedProductName,
        ]
      ).includes(product.name)
    )
    : null;


  // Header selection takes priority; card clicks work as before.
  const selectedProduct = headerProduct || cardSelectedProduct;

  const activeDetails = selectedProduct
    ? productDetails[selectedProduct.name] || {
      eyebrow: selectedProduct.category,
      about: selectedProduct.description,
      features: [
        {
          title: "Product Overview",
          description:
            "Learn about the purpose and intended scope of this product initiative.",
        },
        {
          title: "Potential Capabilities",
          description:
            "Explore possible capabilities according to the product's intended requirements.",
        },
        {
          title: "Development & Planning",
          description:
            "Contact LOOPX Technologies to discuss scope, availability, and development plans.",
        },
      ],
    }
    : null;

  function closeProductDetails() {
    setCardSelectedProduct(null);
    setSelectedProductName(null);
  }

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
            <article
              className={`product-card product-${product.tone}`}
              key={product.name}
            >
              <div className="product-card-top">
                <span className="product-number">
                  {product.number}
                </span>

                <span className="product-category">
                  {product.category}
                </span>
              </div>

              <ProductArtwork
                tone={product.tone}
                icon={product.icon}
                name={product.name}
              />

              <div className="product-info">
                <span className="product-status">
                  <span />
                  {product.status}
                </span>

                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <button
                  type="button"
                  className="product-link"
                  onClick={() => {
                    setCardSelectedProduct(product);
                    setSelectedProductName(null);
                  }}
                >
                  View Details <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="product-disclaimer">
          Product descriptions reflect the company profile. Availability
          and launch status should be confirmed before publication.
        </p>
      </div>

      {selectedProduct && activeDetails && (
        <div
          className="service-modal-backdrop"
          onClick={closeProductDetails}
        >
          <div
            className="service-modal product-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="service-modal-close"
              aria-label="Close product details"
              onClick={closeProductDetails}
            >
              ×
            </button>

            <div className="product-detail-content">
              <span className="product-detail-eyebrow">
                {activeDetails.eyebrow}
              </span>

              <h2 id="product-detail-title">
                {selectedProduct.name}
              </h2>

              <span className="product-detail-status">
                <span className="product-detail-status-dot" />
                {selectedProduct.status}
              </span>

              <p className="product-detail-description">
                {selectedProduct.description}
              </p>

              <div className="product-detail-divider" />

              <h3>About this initiative</h3>
              <p className="product-detail-about">
                {activeDetails.about}
              </p>

              <h3>Key focus areas</h3>

              <div className="product-detail-features">
                {activeDetails.features.map((feature, index) => (
                  <div
                    className="product-detail-feature"
                    key={feature.title}
                  >
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <strong>{feature.title}</strong>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="product-detail-note">
                This is a product initiative and does not confirm that
                the platform is currently available. Features,
                availability, and launch plans are subject to confirmation.
              </p>

              <button
                type="button"
                className="button button-primary"
                onClick={() =>
                  handleContact(
                    `Hello LOOPX Technologies! I would like to know more about ${selectedProduct.name}.`,
                    `${selectedProduct.name} Enquiry`
                  )
                }
              >
                Discuss this product <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      )}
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

const serviceIconMap = {
  Code2,
  Smartphone,
  BrainCircuit,
  Palette,
  Laptop,
  Network,
  Lightbulb,
  ShieldCheck,
  Wrench,
  Users,
  UserCheck,
  BriefcaseBusiness,
};




function Services({
  selectedService,
  setSelectedService,
  onRequestQuote,
}) {
  function requestQuote(service) {
    setSelectedService(null);

    if (typeof onRequestQuote === "function") {
      onRequestQuote(service);
    }
  }

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="OUR EXPERTISE"
          title="Technology and workforce solutions."
          description="Explore our services and tell us what your business needs. Our team will help you plan the right solution."
        />

        <div className="services-grid">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon] || Code2;

            return (
              <article
                className="service-card"
                key={service.number}
              >
                <div className="service-top">
                  <span className="service-icon">
                    <Icon size={28} />
                  </span>

                  <span className="service-category">
                    {service.category}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.slice(0, 4).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}

                  {service.tags.length > 4 && (
                    <span className="service-more">
                      +{service.tags.length - 4}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="service-arrow"
                  onClick={() => setSelectedService(service)}
                >
                  <span>View Details</span>
                  <ArrowUpRight size={18} />
                </button>
              </article>
            );
          })}
        </div>

        <div className="services-bottom">
          <div>
            <span className="services-bottom-label">
              HAVE A PROJECT IN MIND?
            </span>

            <h3>Let's build something meaningful.</h3>

            <p>
              Choose a service, share your requirements, and
              let our team help you move forward.
            </p>
          </div>

          <a
            href="#contact"
            className="services-cta"
            onClick={(event) => {
              event.preventDefault();

              handleContact(
                "Hello LOOPX Technologies! I would like to discuss your services and my project requirements.",
                "LOOPX Service Enquiry"
              );
            }}
          >
            Let's Talk <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      {selectedService && (
        <div
          className="service-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedService(null);
            }
          }}
        >
          <section
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <button
              type="button"
              className="service-modal-close"
              aria-label="Close service details"
              onClick={() => setSelectedService(null)}
            >
              <X size={25} />
            </button>

            <div className="service-modal-header">
              {(() => {
                const Icon =
                  serviceIconMap[selectedService.icon] || Code2;

                return (
                  <span className="service-icon">
                    <Icon size={30} />
                  </span>
                );
              })()}

              <div>
                <span className="service-modal-eyebrow">
                  {selectedService.category} SERVICE
                </span>

                <h2 id="service-modal-title">
                  {selectedService.title}
                </h2>
              </div>
            </div>

            <p className="service-modal-description">
              {selectedService.description}
            </p>

            <div className="service-modal-columns">
              <div>
                <h4>KEY CAPABILITIES</h4>

                <ul className="service-modal-list">
                  {selectedService.capabilities.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4>PROJECT DELIVERABLES</h4>

                <ul className="service-modal-list deliverables">
                  {selectedService.deliverables.map((item) => (
                    <li key={item}>
                      <Sparkles size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="service-modal-technologies">
              <h4>TECHNOLOGIES / TOOLS</h4>

              <div className="service-modal-tags">
                {selectedService.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="service-modal-footer">
              <button
                type="button"
                className="service-quote-button"
                onClick={() => requestQuote(selectedService)}
              >
                <Calculator size={20} />
                Request Service
                <ArrowUpRight size={18} />
              </button>

              <button
                type="button"
                className="service-close-button"
                onClick={() => setSelectedService(null)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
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
  const [applicationOpen, setApplicationOpen] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    graduation_year: "",
    domain: "",
    duration: "",
    cover_letter: "",
  });

  const [resume, setResume] = useState(null);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("");
  }

  function closeApplication() {
    if (submitting) return;
    setApplicationOpen(false);
  }

  useEffect(() => {
    if (!applicationOpen) return;

    function handleEscape(event) {
      if (event.key === "Escape" && !submitting) {
        setApplicationOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [applicationOpen, submitting]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!resume) {
      setStatus("Please upload your resume.");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const validExtension = /\.(pdf|doc|docx)$/i.test(resume.name);

    if (
      !allowedTypes.includes(resume.type) &&
      !validExtension
    ) {
      setStatus("Please upload a PDF, DOC, or DOCX resume.");
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setStatus("Your resume must be smaller than 5 MB.");
      return;
    }

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append("resume", resume);

    setSubmitting(true);
    setStatus("");
    try {
      const apiBase =
        import.meta.env.VITE_API_BASE_URL ||
        "https://loopxwebsite.onrender.com";

      const response = await fetch(
        `${apiBase.replace(/\/+$/, "")}/api/internship-applications/`,
        {
          method: "POST",
          body: data,
        }
      );


      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
          "Application could not be submitted. Please check your details and try again."
        );
      }

      setStatus(
        result.message ||
        "Your application has been submitted successfully!"
      );

      setForm({
        full_name: "",
        email: "",
        phone: "",
        college: "",
        degree: "",
        graduation_year: "",
        domain: "",
        duration: "",
        cover_letter: "",
      });

      setResume(null);

      event.target.reset();
    } catch (error) {
      setStatus(
        error.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="internship-hero" id="internships">
        <div className="internship-hero-content">
          <div className="internship-badge">
            <GraduationCap size={17} />
            LOOPX CAREER OPPORTUNITIES
          </div>

          <h2>
            Your potential.
            <br />
            <span>Put into practice.</span>
          </h2>

          <p>
            Turn what you learn into real-world experience. Build practical
            technology skills, work on projects, and take your next step
            toward a technology career with LoopX.
          </p>

          <div className="internship-hero-actions">
            <button
              type="button"
              className="internship-apply-btn"
              onClick={() => {
                setStatus("");
                setApplicationOpen(true);
              }}
            >
              Apply for Internship
              <ArrowUpRight size={19} />
            </button>

            <a
              className="button button-outline"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();

                handleContact(
                  "Hello LOOPX Technologies! I am interested in your internship programs. Please share available opportunities, eligibility, duration, fees, and the application process.",
                  "Internship Enquiry"
                );
              }}
            >
              Enquire Now <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="internship-hero-note">
            Learn · Build · Grow with LoopX
          </div>
        </div>
      </section>

      {applicationOpen && (
        <div
          className="internship-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeApplication();
            }
          }}
        >
          <section
            className="internship-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-modal-title"
          >
            <div className="internship-modal-header">
              <div>
                <div className="internship-badge">
                  <GraduationCap size={16} />
                  LOOPX INTERNSHIPS
                </div>

                <h2 id="internship-modal-title">
                  Internship Application
                </h2>

                <p>
                  Complete your details and upload your resume to apply.
                </p>
              </div>

              <button
                type="button"
                className="internship-modal-close"
                onClick={closeApplication}
                disabled={submitting}
                aria-label="Close application form"
              >
                <X size={23} />
              </button>
            </div>

            <form
              className="internship-form"
              onSubmit={handleSubmit}
            >
              <div className="internship-form-grid">
                <div className="internship-form-field">
                  <label htmlFor="intern-full-name">
                    Full name *
                  </label>

                  <input
                    id="intern-full-name"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={150}
                    required
                  />
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-email">
                    Email address *
                  </label>

                  <input
                    id="intern-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-phone">
                    Phone number *
                  </label>

                  <input
                    id="intern-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-college">
                    College / University *
                  </label>

                  <input
                    id="intern-college"
                    name="college"
                    value={form.college}
                    onChange={handleChange}
                    placeholder="Enter your college"
                    required
                  />
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-degree">
                    Degree / Course *
                  </label>

                  <input
                    id="intern-degree"
                    name="degree"
                    value={form.degree}
                    onChange={handleChange}
                    placeholder="e.g. B.Tech, BCA, MCA"
                    required
                  />
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-graduation">
                    Graduation year *
                  </label>

                  <input
                    id="intern-graduation"
                    name="graduation_year"
                    type="number"
                    min="2000"
                    max="2100"
                    value={form.graduation_year}
                    onChange={handleChange}
                    placeholder="e.g. 2027"
                    required
                  />
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-domain">
                    Internship domain *
                  </label>

                  <select
                    id="intern-domain"
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a domain</option>
                    <option value="Web Development">
                      Web Development
                    </option>
                    <option value="Software Development">
                      Software Development
                    </option>
                    <option value="Mobile App Development">
                      Mobile App Development
                    </option>
                    <option value="Python/Django">
                      Python / Django
                    </option>
                    <option value="UI/UX">UI/UX Design</option>
                    <option value="QA">QA & Testing</option>
                    <option value="AI & Data">AI & Data</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="internship-form-field">
                  <label htmlFor="intern-duration">
                    Preferred duration *
                  </label>

                  <select
                    id="intern-duration"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select duration</option>
                    <option value="1 month">1 month</option>
                    <option value="2 months">2 months</option>
                    <option value="3 months">3 months</option>
                    <option value="6 months">6 months</option>
                  </select>
                </div>

                <div className="internship-form-field full-width">
                  <label htmlFor="intern-cover-letter">
                    About you / Cover letter
                  </label>

                  <textarea
                    id="intern-cover-letter"
                    name="cover_letter"
                    value={form.cover_letter}
                    onChange={handleChange}
                    placeholder="Tell us about your skills, interests, and career goals..."
                    rows={4}
                  />
                </div>

                <div className="internship-form-field full-width">
                  <label htmlFor="intern-resume">
                    Upload resume *
                  </label>

                  <input
                    id="intern-resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    onChange={(event) => {
                      setResume(event.target.files?.[0] || null);
                      setStatus("");
                    }}
                  />

                  <span className="internship-file-help">
                    Accepted formats: PDF, DOC, DOCX. Maximum size: 5 MB.
                  </span>
                </div>
              </div>

              {status && (
                <div
                  className="internship-form-status"
                  role="status"
                  aria-live="polite"
                >
                  {status}
                </div>
              )}

              <button
                type="submit"
                className="internship-submit-btn"
                disabled={submitting}
              >
                {submitting
                  ? "Submitting Application..."
                  : "Submit Application"}
                {!submitting && <ArrowUpRight size={19} />}
              </button>

              <p className="internship-form-disclaimer">
                Your information and resume will be submitted to LoopX
                for application processing.
              </p>
            </form>
          </section>
        </div>
      )}
    </>
  );
}


function Careers() {
  const [selectedCareer, setSelectedCareer] = useState(null);

  const careerDetails = {
    "Software Development": {
      category: "Technology",
      description:
        "Explore software development opportunities involving business applications, web platforms, and custom software solutions.",
      skills: ["JavaScript", "React", "Python", "Django", "PostgreSQL"],
      capabilities: [
        "Develop and maintain software applications",
        "Build frontend interfaces and backend services",
        "Integrate APIs and databases",
        "Debug and improve application performance",
      ],
      responsibilities: [
        "Develop application features",
        "Collaborate with team members",
        "Test and maintain software",
        "Document technical work",
      ],
    },
    "Web Development": {
      category: "Technology",
      description:
        "Explore opportunities to build responsive websites, web applications, and digital platforms.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      capabilities: [
        "Responsive website development",
        "Frontend implementation",
        "API integration",
        "Website maintenance",
      ],
      responsibilities: [
        "Build and update web pages",
        "Improve usability and responsiveness",
        "Integrate frontend with backend APIs",
        "Test website functionality",
      ],
    },
    "Mobile App Development": {
      category: "Technology",
      description:
        "Explore opportunities to develop mobile applications and cross-platform experiences.",
      skills: ["React Native", "JavaScript", "REST APIs"],
      capabilities: [
        "Mobile interface development",
        "Cross-platform application development",
        "Backend API integration",
        "Mobile application testing",
      ],
      responsibilities: [
        "Develop mobile features",
        "Connect applications to backend services",
        "Test mobile functionality",
        "Improve application usability",
      ],
    },
    "QA & Testing": {
      category: "Quality Assurance",
      description:
        "Explore software testing opportunities focused on application quality, reliability, and user experience.",
      skills: ["Manual Testing", "API Testing", "Regression Testing"],
      capabilities: [
        "Functional and regression testing",
        "API testing",
        "Cross-browser testing",
        "Defect reporting and verification",
      ],
      responsibilities: [
        "Prepare and execute test cases",
        "Report and verify defects",
        "Validate application workflows",
        "Document test results",
      ],
    },
    "Recruitment & HR": {
      category: "Talent & Workforce",
      description:
        "Support talent acquisition, candidate screening, interview coordination, and recruitment operations.",
      skills: ["Communication", "Candidate Screening", "Coordination"],
      capabilities: [
        "Candidate sourcing",
        "Resume screening",
        "Interview coordination",
        "Recruitment process support",
      ],
      responsibilities: [
        "Coordinate with candidates",
        "Support recruitment activities",
        "Maintain recruitment records",
        "Assist hiring teams",
      ],
    },
    "Business Development": {
      category: "Business",
      description:
        "Explore opportunities to support client relationships, business growth, and new opportunities.",
      skills: ["Communication", "Research", "Client Relations"],
      capabilities: [
        "Business opportunity research",
        "Client communication",
        "Lead coordination",
        "Business development support",
      ],
      responsibilities: [
        "Research potential clients",
        "Coordinate client enquiries",
        "Support business proposals",
        "Maintain follow-up records",
      ],
    },
    "Sales & Operations": {
      category: "Business Operations",
      description:
        "Contribute to sales support, customer communication, administration, and business operations.",
      skills: ["Organization", "Communication", "Teamwork"],
      capabilities: [
        "Customer support",
        "Sales coordination",
        "Administrative support",
        "Operations coordination",
      ],
      responsibilities: [
        "Support day-to-day operations",
        "Coordinate customer enquiries",
        "Maintain operational records",
        "Collaborate with internal teams",
      ],
    },
  };

  const activeCareer = selectedCareer
    ? careerDetails[selectedCareer] || {
      category: "Career Opportunities",
      description:
        `Explore career opportunities in ${selectedCareer} at LOOPX Technologies. Contact our team to learn about relevant skills, responsibilities, and current availability.`,
      skills: [],
      capabilities: [
        "Role-specific responsibilities",
        "Relevant skills and experience",
        "Team collaboration",
        "Professional development",
      ],
      responsibilities: [
        "Responsibilities depend on the role",
        "Requirements depend on current openings",
      ],
    }
    : null;

  return (
    <section className="section careers-section" id="careers">
      <div className="container careers-layout">
        <div className="careers-copy">
          <span className="eyebrow">CAREERS AT LOOPX</span>

          <h2>
            Do meaningful work.
            <br />
            <span>Grow with us.</span>
          </h2>

          <p>
            We are building a team of technology and business professionals.
            Explore career areas relevant to your skills and experience.
          </p>

          <a
            className="button button-primary"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              handleContact(
                "Hello LOOPX Technologies! I would like to enquire about current career opportunities.",
                "Careers Enquiry"
              );
            }}
          >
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
            <button
              type="button"
              className="career-row"
              key={area}
              onClick={() => setSelectedCareer(area)}
            >
              <span className="career-row-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{area}</span>
            </button>
          ))}

          <p className="small-note">
            Roles and vacancies are subject to availability. Contact LOOPX
            to enquire about current opportunities.
          </p>
        </div>
      </div>

      {selectedCareer && activeCareer && (
        <div
          className="service-modal-backdrop"
          onClick={() => setSelectedCareer(null)}
        >
          <div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="service-modal-close"
              aria-label="Close career details"
              onClick={() => setSelectedCareer(null)}
            >
              ×
            </button>

            <span className="eyebrow">{activeCareer.category}</span>
            <h2 id="career-detail-title">{selectedCareer}</h2>
            <p>{activeCareer.description}</p>

            <h3>Skills</h3>
            {activeCareer.skills.length > 0 ? (
              <div className="service-tags">
                {activeCareer.skills.map((skill) => (
                  <span className="service-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p>Relevant skills depend on the role and its requirements.</p>
            )}

            <h3>Career Areas & Capabilities</h3>
            <ul>
              {activeCareer.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Typical Responsibilities</h3>
            <ul>
              {activeCareer.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="small-note">
              This describes a career area, not a confirmed vacancy.
            </p>

            <button
              type="button"
              className="button button-primary"
              onClick={() =>
                handleContact(
                  `Hello LOOPX Technologies! I would like to enquire about opportunities in ${selectedCareer}.`,
                  `${selectedCareer} Enquiry`
                )
              }
            >
              Enquire about this career <span>↗</span>
            </button>
          </div>
        </div>
      )}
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
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const phone = "8867648189";
  const emailAddress = "info@loopxtechnologies.com";
  const instagramUrl = "https://www.instagram.com/LOOPXTECHNOLOGIES/";

  const address =
    "Flat No. A104, 1st Floor, WQ2R+2GJ, Kuthaganahalli, Kamanahalli, Karnataka 562125";

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(address);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
    setSubmitError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setSubmitted(false);
    setSubmitError("");

    const interestMap = {
      "Technology solutions": "software",
      "Recruitment and staffing": "staffing",
      "Payroll and workforce services": "other",
      "Internship enquiry": "internship",
      "Career enquiry": "staffing",
      "Product enquiry": "product",
      "Other business enquiry": "other",
    };

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      interest: interestMap[form.interest] || "other",
      message: form.message.trim(),
    };

    try {
      const response = await fetch(
        "https://loopxwebsite.onrender.com/api/contact/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const details = Object.values(data)
          .flat()
          .join(" ");

        throw new Error(
          details || "Unable to submit your enquiry. Please try again."
        );
      }

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        interest: "Technology solutions",
        message: "",
      });
    } catch (error) {
      setSubmitError(
        error.message ||
        "Could not connect to the server. Please check that Django is running."
      );
    } finally {
      setSubmitting(false);
    }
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

            {/* PHONE */}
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
                <strong>@LOOPXTECHNOLOGIES</strong>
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
              Share your requirements with our team. Your enquiry
              will be submitted to our server.
            </p>

            <div className="form-row">
              <label>
                Your name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  maxLength={150}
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
                maxLength={5000}
                required
              />
            </label>

            <button
              className="button button-primary form-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit enquiry"}
              {!submitting && <span> ↗</span>}
            </button>

            {submitted && (
              <p className="form-feedback" role="status">
                Thank you! Your enquiry has been submitted
                successfully. Our team can review it in the
                admin panel.
              </p>
            )}

            {submitError && (
              <p className="form-feedback" role="alert">
                {submitError}
              </p>
            )}

            <p className="form-privacy">
              Your enquiry is stored in our system so our team
              can follow up with you.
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
function HomePage() {
  const [selectedService, setSelectedService] = useState(null);
  const [quoteService, setQuoteService] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  function openService(service) {
    setSelectedService(service);
  }

  function openQuote(service) {
    if (!service) {
      console.error("No service was selected.");
      return;
    }

    setSelectedService(null);
    setQuoteService({ ...service });
  }

  function closeQuote() {
    setQuoteService(null);
  }

  function openProduct(productName) {
    setSelectedProduct(productName);

    // Scroll to the Products section after the click.
    requestAnimationFrame(() => {
      const section = document.getElementById("products");
      const header = document.querySelector(".site-header");

      if (!section) {
        console.warn('Products section with id="products" was not found.');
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
    });
  }

  return (
    <>
      <Header
        onOpenService={openService}
        onOpenProduct={openProduct}
      />

      <main>
        <Hero />
        <About />

        <Products
          selectedProductName={selectedProduct}
          setSelectedProductName={setSelectedProduct}
        />

        <Services
          selectedService={selectedService}
          setSelectedService={setSelectedService}
          onRequestQuote={openQuote}
        />

        <WhyLoopX />
        <Internships />
        <Careers />
        <Contact />
      </main>

      <Footer />
      <LoopXAI />

      {quoteService && (
        <QuoteWizard
          key={quoteService.number}
          initialService={quoteService}
          onClose={closeQuote}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
