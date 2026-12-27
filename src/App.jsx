
import React, {
  useState,
  useEffect,
  lazy,
  Suspense,
} from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
  useParams,
  Outlet,


} from "react-router-dom";
import "./App.css";
import { apiUrl } from "./api";
import { useDialogAccessibility } from "./useDialogAccessibility";

const LoopXAI = lazy(() => import("./LoopXAI"));


import {
  Code2,
  Smartphone,
  Palette,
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

} from "lucide-react";

const currentYear = new Date().getFullYear();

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
  { label: "Products", href: "#products" },
  { label: "Services", href: "/services" },
  { label: "LOOPX Launchpad", href: "#launchpad" },
  { label: "Careers", href: "/careers" },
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

const products = [
  {
    number: "01",
    name: "FindMyPlayer",
    slug: "findmyplayer",
    category: "SPORTS TECHNOLOGY",
    icon: "◉",
    description: "A sports-focused digital platform concept to help cricket players, teams, captains, and organizers connect.",
    status: "Product initiative",
    tone: "blue",
  },
  {
    number: "02",
    name: "Poojari Connect",
    slug: "poojari-connect",
    category: "SERVICE PLATFORM",
    icon: "✳",
    description: "A planned platform concept connecting customers with priests and pandits for religious services and bookings.",
    status: "Planned platform",
    tone: "gold",
  },
  {
    number: "03",
    name: "Healthcare Platform",
    slug: "healthcare-platform",
    category: "HEALTH TECHNOLOGY",
    icon: "✚",
    description: "A planned digital platform concept for connecting patients, doctors, and hospitals.",
    status: "Planned platform",
    tone: "teal",
  },
  {
    number: "04",
    name: "Construction Platform",
    slug: "construction-platform",
    category: "CONSTRUCTION TECHNOLOGY",
    icon: "⌂",
    description: "A planned platform concept connecting builders, contractors, labour resources, and construction services.",
    status: "Planned platform",
    tone: "purple",
  },
];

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

const careerAreas = [
  "Software Development",
  "Web & Mobile Development",
  "QA & Automation Testing",
  "Recruitment & HR",
  "Business Development",
  "Sales & Operations",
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
    <Link
      className={`brand ${footer ? "brand-footer" : ""}`}
      to="/#home"
      aria-label="Loop X Technologies Innovation Private Limited home"
    >
      <img
        className="brand-logo-img"
        src="/loopx-logo-header.svg"
        alt="LOOPX Technologies Innovation Private Limited"
        width="1570"
        height="468"
      />
    </Link>
  );
}



function toAnchorSlug(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  function navigateToSection(event, href) {
    event.preventDefault();

    const sectionId = href.replace("#", "");
    closeMenu();

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }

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

  function navigateToRoute(event, href) {
    event.preventDefault();
    closeMenu();
    navigate(href);
  }

  function closeDropdownOnEscape(event) {
    if (event.key !== "Escape") return;

    event.preventDefault();
    setOpenDropdown(null);
    event.currentTarget
      .querySelector(".nav-dropdown-toggle")
      ?.focus();
  }

  const dropdownItems = {
    Products: products.map((product) => ({
      label: product.name,
      href: `/products/${product.slug}`,
    })),
    Services: services.map((service) => ({
      label: service.title,
      href: `/services#service-${toAnchorSlug(service.title)}`,
    })),
    Careers: careerAreas.map((area) => ({
      label: area,
      href: `/careers#career-area-${toAnchorSlug(area)}`,
    })),
  };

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
            const submenu = dropdownItems[item.label];
            const isOpen = openDropdown === item.label;
            const dropdownId = `nav-dropdown-${toAnchorSlug(item.label)}`;

            return (
              <div
                key={item.label}
                className={`nav-item ${submenu ? "has-dropdown" : ""} ${isOpen ? "dropdown-open" : ""
                  }`}
                onMouseEnter={() => {
                  if (submenu) setOpenDropdown(item.label);
                }}
                onMouseLeave={() => {
                  if (submenu) setOpenDropdown(null);
                }}
                onKeyDown={closeDropdownOnEscape}
              >
                <a
                  className="nav-link"
                  href={item.href}
                  onClick={(event) => {
                    if (item.href?.startsWith("#")) {
                      navigateToSection(event, item.href);
                    } else {
                      navigateToRoute(event, item.href);
                    }
                  }}
                >
                  {item.label}
                </a>
                {submenu && (
                  <>
                    <button
                      className="nav-dropdown-toggle"
                      type="button"
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isOpen}
                      aria-controls={dropdownId}
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                    >
                      <span className="dropdown-arrow" aria-hidden="true">
                        ▾
                      </span>
                    </button>
                    <div
                      className="nav-dropdown-menu"
                      id={dropdownId}
                      aria-hidden={!isOpen}
                    >
                      {submenu.map((submenuItem) => (
                        <Link
                          key={submenuItem.href}
                          to={submenuItem.href}
                          onClick={closeMenu}
                        >
                          {submenuItem.label}
                          <span aria-hidden="true">↗</span>
                        </Link>
                      ))}
                    </div>
                  </>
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
      <div className="hero-content-wrap">
        <div className="container hero-layout">

          {/* LEFT — HERO CONTENT */}
          <div className="hero-content">

            <div className="hero-badge">
              <span className="live-dot" />
              WEB · E-COMMERCE · iOS &amp; ANDROID APPS · CUSTOM SOFTWARE
            </div>

            <h1>
              We build websites,
              <br />
              apps &amp; software that
              <br />
              <span className="gradient-text">grow your business</span>
              <span className="hero-period">.</span>
            </h1>

            <p className="hero-tagline">
              Building Tomorrow. Delivering Excellence Today.
            </p>

            <p className="hero-description">
              LoopX Technologies helps businesses get found online,
              win customers and work smarter — with fast, secure
              websites and e-commerce stores, iOS &amp; Android mobile
              apps, custom software, IT consulting and skilled
              workforce solutions, delivered end to end.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleContact(
                    "Hello LOOPX Technologies! I would like to start a project. Please share the next steps.",
                    "New Project Enquiry - LOOPX Technologies"
                  );
                }}
              >
                Start Your Project <span>↗</span>
              </a>

              <Link className="button button-outline" to="/services">
                View Services <span>→</span>
              </Link>
            </div>

            <ul className="hero-trust" aria-label="Why businesses choose LoopX">
              <li><CheckCircle2 size={17} /> End-to-end delivery</li>
              <li><CheckCircle2 size={17} /> UI/UX to deployment</li>
              <li><CheckCircle2 size={17} /> Support &amp; scaling</li>
            </ul>

            <a className="hero-internship-link" href="#launchpad">
              <span className="internship-icon">✳</span>
              Students: explore LoopX Launchpad
              <span className="link-arrow">↗</span>
            </a>

          </div>

          {/* RIGHT — HERO VISUAL */}
          <div className="hero-visual-panel" aria-hidden="true">
            <img
              src="/images/loopx-home-hero.png"
              alt=""
              className="hero-visual-img"
              loading="eager"
            />
            <div className="hero-visual-card hero-visual-card-top">
              <Smartphone size={18} />
              <span>iOS &amp; Android Apps</span>
            </div>
            <div className="hero-visual-card hero-visual-card-bottom">
              <Code2 size={18} />
              <span>Web &amp; E-commerce</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM — COMPANY CAPABILITIES */}
      <div className="container hero-bottom">
        <span>WEB &amp; E-COMMERCE</span>
        <span className="bottom-line" />
        <span>iOS &amp; ANDROID APPS</span>
        <span className="bottom-line" />
        <span>IT CONSULTING &amp; WORKFORCE</span>
      </div>
    </section>
  );
}



/* CORE SERVICES — homepage showcase (2026-12-27 polish) */

const coreServices = [
  {
    icon: Code2,
    title: "Web & E-commerce Development",
    text: "Fast, secure websites, web applications and e-commerce stores that help customers find you, trust you and buy from you — 24/7.",
    href: "/services",
    cta: "Explore web services",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps — iOS & Android",
    text: "Smooth, friendly iOS and Android applications that connect your business with customers anytime, anywhere.",
    href: "/services",
    cta: "Explore mobile apps",
  },
  {
    icon: Laptop,
    title: "Custom Software Development",
    text: "Business software, APIs and automation built around how your team actually works — no off-the-shelf compromises.",
    href: "/services",
    cta: "Explore custom software",
  },
  {
    icon: Lightbulb,
    title: "IT Consulting",
    text: "Clear technology guidance: what to build, how to build it, and how to improve the systems you already have.",
    href: "/services",
    cta: "Explore consulting",
  },
  {
    icon: Users,
    title: "Staffing & Workforce Solutions",
    text: "Recruitment, contract staffing and workforce support to help you build the right team for every project.",
    href: "/services",
    cta: "Explore workforce",
  },
  {
    icon: GraduationCap,
    title: "LoopX Launchpad",
    text: "For students: learn with T11 Learning Hub, build real-time projects with LoopX Launchpad, grow with industry experience.",
    href: "#launchpad",
    cta: "Explore Launchpad",
  },
];

function CoreServices() {
  return (
    <section className="core-services" id="core-services">
      <div className="container">
        <div className="core-services-head">
          <span className="core-eyebrow">WHAT WE DO</span>
          <h2>
            Everything your business needs
            <br />
            to <span>grow online.</span>
          </h2>
          <p>
            One partner for your website, your app, your software
            and your team — planned, designed, built, tested and
            supported by LoopX.
          </p>
        </div>

        <div className="core-services-grid">
          {coreServices.map((service) => {
            const Icon = service.icon;
            const isAnchor = service.href.startsWith("#");
            const card = (
              <>
                <span className="core-service-icon">
                  <Icon size={26} strokeWidth={1.8} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="core-service-cta">
                  {service.cta} <ArrowUpRight size={16} />
                </span>
              </>
            );
            return isAnchor ? (
              <a className="core-service-card" href={service.href} key={service.title}>
                {card}
              </a>
            ) : (
              <Link className="core-service-card" to={service.href} key={service.title}>
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* PROCESS + CTA BAND — homepage (2026-12-27 polish) */

const processSteps = [
  ["01", "Discover", "We understand your goals, customers and requirements."],
  ["02", "Design", "UI/UX designed around your brand and your users."],
  ["03", "Build", "Frontend, backend, APIs and database — engineered cleanly."],
  ["04", "Test", "Testing, security and performance checks before launch."],
  ["05", "Deploy", "Cloud deployment with monitoring, ready for real users."],
  ["06", "Support", "Ongoing support, improvements and scaling as you grow."],
];

function ProcessCta() {
  return (
    <section className="process-cta" aria-label="How LoopX works">
      <div className="container">
        <div className="core-services-head">
          <span className="core-eyebrow">HOW WE WORK</span>
          <h2>
            A clear process.
            <br />
            <span>No surprises.</span>
          </h2>
        </div>

        <ol className="process-steps">
          {processSteps.map(([number, title, text]) => (
            <li className="process-step" key={number}>
              <span className="process-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <div className="cta-band">
          <div>
            <h3>Have a project in mind?</h3>
            <p>
              Tell us what you want to build. We will help you plan
              the right website, app or software — and the right team.
            </p>
          </div>
          <div className="cta-band-actions">
            <a
              className="button button-primary"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                handleContact(
                  "Hello LOOPX Technologies! I have a project in mind and would like to discuss it.",
                  "Project Enquiry - LOOPX Technologies"
                );
              }}
            >
              Start Your Project <span>↗</span>
            </a>
            <a className="cta-band-contact" href="mailto:info@loopxtechnologies.com">
              info@loopxtechnologies.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ABOUT — LOOPX EXECUTIVE LUXURY */

function About() {
  const [activeCard, setActiveCard] = useState("mission");

  return (
    <section className="about-section" id="about">
      <div className="about-background-glow" aria-hidden="true" />

      <div className="about-container">

        {/* EXECUTIVE INTRODUCTION */}

        <div className="about-executive-header">

          <div className="about-heading">
            <div className="about-eyebrow">
              <span className="about-eyebrow-line" />
              THE STORY BEHIND LOOPX
              <span className="about-eyebrow-line" />
            </div>

            <h2>
              Innovation begins
              <br />
              with <span>purpose.</span>
            </h2>

            <p>
              We bring technology, people, and ideas together to create
              meaningful digital experiences and opportunities for growth.
            </p>
          </div>

          <div className="about-story">
            <span className="about-story-label">
              <span className="about-story-number">01</span>
              WHO WE ARE
            </span>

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

            <Link to="/services" className="about-explore-link">
              Discover what we do
              <span>↗</span>
            </Link>
          </div>

        </div>

        {/* COMPANY STRENGTHS */}

        <div className="about-strengths">

          <div className="about-strengths-heading">
            <span>OUR APPROACH</span>
            <span>THREE CORE PRINCIPLES</span>
          </div>

          <div className="about-feature-list">

            <div className="about-feature">
              <span className="about-feature-number">01</span>
              <div>
                <strong>Technology-first thinking</strong>
                <small>Solutions designed around real needs.</small>
              </div>
            </div>

            <div className="about-feature">
              <span className="about-feature-number">02</span>
              <div>
                <strong>People-focused approach</strong>
                <small>Opportunities for learning and growth.</small>
              </div>
            </div>

            <div className="about-feature">
              <span className="about-feature-number">03</span>
              <div>
                <strong>Built for long-term value</strong>
                <small>Practical solutions with purpose.</small>
              </div>
            </div>

          </div>
        </div>

        {/* KNOW MORE — MISSION AND VISION */}

        <div className="about-know-more-heading">
          <div>
            <span className="about-know-more-eyebrow">
              KNOW MORE · WHAT DRIVES US
            </span>

            <h3>
              Our purpose.
              <span> Our direction.</span>
            </h3>
          </div>

          <span className="about-know-more-note">
            THE PRINCIPLES BEHIND OUR WORK
          </span>
        </div>

        <div className="about-purpose">

          {/* MISSION */}

          <button
            type="button"
            className={`about-purpose-card ${activeCard === "mission" ? "is-active" : ""
              }`}
            onClick={() => setActiveCard("mission")}
            aria-pressed={activeCard === "mission"}
          >

            <div className="about-purpose-top">
              <span className="about-purpose-number">01</span>
              <span className="about-purpose-label">OUR MISSION</span>
              <span className="about-purpose-symbol">✳</span>
            </div>

            <strong>
              Deliver technology that creates real value.
            </strong>

            <span className="about-purpose-description">
              Our mission is to deliver reliable, innovative, and
              cost-effective technology solutions through software
              development, web and mobile application development,
              IT staffing and recruitment, and industry-oriented
              internship programs.

              <br /><br />

              We are committed to helping businesses turn ideas into
              practical digital products, connecting companies with
              the right professionals, equipping students with hands-on
              industry experience, and developing scalable technology
              platforms that create value for customers, employees,
              and society.
            </span>

            <span className="about-purpose-action">
              {activeCard === "mission"
                ? "CURRENT FOCUS"
                : "EXPLORE MISSION"}
              <span>↗</span>
            </span>

          </button>

          {/* VISION */}

          <button
            type="button"
            className={`about-purpose-card vision-card ${activeCard === "vision" ? "is-active" : ""
              }`}
            onClick={() => setActiveCard("vision")}
            aria-pressed={activeCard === "vision"}
          >

            <div className="about-purpose-top">
              <span className="about-purpose-number">02</span>
              <span className="about-purpose-label">OUR VISION</span>
              <span className="about-purpose-symbol">◎</span>
            </div>

            <strong>
              Build a globally recognized technology ecosystem.
            </strong>

            <span className="about-purpose-description">
              To become a trusted and globally recognized technology
              innovation company that empowers businesses through
              digital transformation, connects organizations with
              skilled talent, and creates opportunities for the next
              generation of technology professionals.

              <br /><br />

              Our vision is to build a technology-driven ecosystem
              where innovation, talent, and digital solutions work
              together to solve real-world problems and create
              sustainable growth.
            </span>

            <span className="about-purpose-action">
              {activeCard === "vision"
                ? "CURRENT FOCUS"
                : "EXPLORE VISION"}
              <span>↗</span>
            </span>

          </button>

        </div>

        {/* CLOSING STATEMENT */}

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

/* PRODUCT ARTWORK — REAL PHOTOGRAPHY */

function ProductArtwork({ tone, name }) {
  const artwork = {
    blue: {
      image:
        "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1400&q=90",
      label: "CRICKET · CONNECT · PLAY",
      alt: "Cricket batsman playing on a cricket ground",
    },


    gold: {
      image:
        "https://c9admin.cottage9.com/uploads/2301/Spiritual-Significance.jpg",
      label: "SRI VENKATESWARA · SEVA",
      alt: "Lord Venkateswara Swamy with a priest performing Aarti",
    },


    teal: {
      image:
        "https://www.unicareglobalhospitals.com/assets/endocrinology-BJe0YCff.webp",
      label: "HEALTHCARE & WELLNESS",
      alt: "Doctor consulting with a patient",
    },

    purple: {
      image:
        "https://www.tescostructures.com/images/careers_hero_engineer.png",
      label: "CONSTRUCTION & DESIGN",
      alt: "Construction engineer reviewing building plans",
    },
  };

  const selected = artwork[tone] || {
    image: "",
    label: name,
    alt: name,
  };

  return (
    <div className={`product-art product-art-${tone} product-art-photo`}>
      <img
        src={selected.image}
        alt={selected.alt}
        loading="lazy"
      />

      <div className="product-photo-overlay">
        <span>{selected.label}</span>
        <strong>{name}</strong>
      </div>
    </div>
  );
}


function Products() {
  const contactEmail = "info@loopxtechnologies.com";

  return (
    <section className="section products-section" id="products">
      <div className="container">

        <div className="products-heading-wrap">
          <SectionHeading
            eyebrow="THE LOOPX ECOSYSTEM"
            title="Ideas built into experiences."
            description="Explore our growing portfolio of digital platforms, each designed to solve a real-world need through thoughtful technology."
          />

          <div className="products-heading-meta">
            <span className="products-heading-line" />
            <span>01 — 04 / OUR INITIATIVES</span>
          </div>
        </div>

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

              <div className="product-artwork-frame">
                <ProductArtwork
                  tone={product.tone}
                  icon={product.icon}
                  name={product.name}
                />

                <span className="product-frame-mark">
                  LOOPX / PRODUCT
                </span>
              </div>

              <div className="product-info">

                <div className="product-status">
                  <span className="product-status-indicator" />
                  {product.status}
                </div>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                    `Discuss ${product.name}`
                  )}&body=${encodeURIComponent(
                    `Hello LOOPX Team,\n\nI would like to discuss ${product.name}.\n\nPlease contact me with more information.\n\nThank you.`
                  )}`}
                  className="product-discuss-btn"
                >
                  <span>Discuss This Product</span>
                  <span className="product-discuss-arrow">↗</span>
                </a>

              </div>
            </article>
          ))}
        </div>

        <div className="products-bottom">
          <span>INNOVATION WITH INTENTION.</span>
          <span>BUILT FOR WHAT'S NEXT.</span>
        </div>

        <p className="product-disclaimer">
          Product descriptions reflect the company profile.
          Availability and launch status should be confirmed before publication.
        </p>

      </div>
    </section>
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
}) {
  const serviceDialogRef = useDialogAccessibility(
    Boolean(selectedService),
    () => setSelectedService(null)
  );

  // =====================================================
  // LOOPX SERVICE IMAGE MAP
  // =====================================================
  const serviceImages = {
    "Software Development": "/images/services/software.jpg",
    "Mobile App Development": "/images/services/mobile.jpg",
    "AI & Machine Learning": "/images/services/ai.jpg",
    "UI/UX Design": "/images/services/design.jpg",
    "Cloud & IT Solutions": "/images/services/cloud.jpg",
    "Networking": "/images/services/networking.jpg",
    "Innovation & Research": "/images/services/research.jpg",
    "Cybersecurity": "/images/services/cybersecurity.jpg",
    "Technical Support": "/images/services/support.jpg",
    "Workforce Solutions": "/images/services/workforce.jpg",
    "Talent Acquisition": "/images/services/recruitment.jpg",
    "Business Consulting": "/images/services/consulting.jpg",
    "API Development & Integration": "/images/services/software.jpg",
    "API Development and Integration": "/images/services/software.jpg",
    "IT Consulting & Digital Transformation": "/images/services/consulting.jpg",
    "IT Consulting and Digital Transformation": "/images/services/consulting.jpg",
  };

  // =====================================================
  // NORMALIZE TITLES
  // =====================================================
  function normalizeServiceTitle(title = "") {
    return String(title)
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]/g, "");
  }

  // =====================================================
  // GET SERVICE IMAGE
  // =====================================================
  function getServiceImage(service) {
    const title = service?.title || "";
    const normalizedTitle = normalizeServiceTitle(title);

    // Exact match
    if (serviceImages[title]) {
      return serviceImages[title];
    }

    // Normalized match
    const matchingKey = Object.keys(serviceImages).find(
      (key) =>
        normalizeServiceTitle(key) === normalizedTitle
    );

    if (matchingKey) {
      return serviceImages[matchingKey];
    }

    // Keyword matching
    const text = `${title} ${service?.category || ""}`.toLowerCase();

    if (/mobile|android|ios|app development/.test(text)) {
      return serviceImages["Mobile App Development"];
    }

    if (/artificial intelligence|\bai\b|machine learning|deep learning/.test(text)) {
      return serviceImages["AI & Machine Learning"];
    }

    if (/design|ui|ux|user experience|user interface/.test(text)) {
      return serviceImages["UI/UX Design"];
    }

    if (/cloud|hosting|devops|infrastructure/.test(text)) {
      return serviceImages["Cloud & IT Solutions"];
    }

    if (/network|connectivity|server/.test(text)) {
      return serviceImages["Networking"];
    }

    if (/research|innovation|r&d|prototype/.test(text)) {
      return serviceImages["Innovation & Research"];
    }

    if (/cyber|security|penetration|vulnerability/.test(text)) {
      return serviceImages["Cybersecurity"];
    }

    if (/support|maintenance|troubleshoot|helpdesk/.test(text)) {
      return serviceImages["Technical Support"];
    }

    if (/recruit|talent|acquisition|hiring/.test(text)) {
      return serviceImages["Talent Acquisition"];
    }

    if (/workforce|staffing|human resource|hr solutions/.test(text)) {
      return serviceImages["Workforce Solutions"];
    }

    if (/consult|transformation|strategy|business/.test(text)) {
      return serviceImages["Business Consulting"];
    }

    if (/api|integration|backend|software|web development|application/.test(text)) {
      return serviceImages["Software Development"];
    }

    // Use the service's own image if available
    if (service?.image) {
      return service.image;
    }

    // Final fallback
    return serviceImages["Software Development"];
  }

  // =====================================================
  // IMAGE ERROR HANDLER
  // =====================================================
  function handleServiceImageError(event) {
    const img = event.currentTarget;
    const frame = img.closest(".service-image-wrap");

    img.style.display = "none";

    if (frame) {
      frame.classList.add("image-failed");
    }
  }

  // =====================================================
  // SAFE ARRAY HELPER
  // =====================================================
  function safeArray(value) {
    return Array.isArray(value) ? value : [];
  }

  // =====================================================
  // SERVICES SECTION
  // =====================================================
  return (
    <section className="section services-section" id="services">
      <div className="container">

        {/* SERVICES INTRO */}
        <div className="services-heading-wrap">
          <div className="services-heading-content">
            <span className="services-eyebrow">
              <span className="services-eyebrow-line" />
              OUR EXPERTISE
            </span>

            <SectionHeading
              eyebrow=""
              title="Technology that moves business forward."
              description="From intelligent digital solutions to skilled workforce capabilities, we help businesses turn possibilities into progress."
            />
          </div>

          <div className="services-heading-meta">
            <span>
              01 — {String(services.length).padStart(2, "0")}
            </span>
            <span>OUR CAPABILITIES</span>
          </div>
        </div>

        {/* SERVICES GRID */}
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon =
              serviceIconMap[service.icon] || Code2;

            const image = getServiceImage(service);

            return (
              <article
                className="service-card"
                key={service.number || service.title}
                id={`service-${toAnchorSlug(service.title)}`}
              >
                {/* CARD TOP */}
                <div className="service-top">
                  <span className="service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="service-category">
                    {service.category}
                  </span>
                </div>

                {/* SERVICE IMAGE */}
                <div className="service-image-wrap">
                  <img
                    src={image}
                    alt={`${service.title} — LOOPX Technologies`}
                    className="service-image"
                    loading="lazy"
                    onError={handleServiceImageError}
                  />

                  {/* FALLBACK VISUAL */}
                  <div className="service-image-fallback">
                    <div className="service-fallback-glow" />

                    <div className="service-fallback-icon">
                      <Icon size={46} strokeWidth={1.5} />
                    </div>

                    <span className="service-fallback-label">
                      LOOPX TECHNOLOGIES
                    </span>

                    <span className="service-fallback-title">
                      {service.title}
                    </span>

                    <span className="service-fallback-number">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(services.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* IMAGE OVERLAY */}
                  <div className="service-image-overlay" />

                  {/* IMAGE CAPTION */}
                  <div className="service-image-caption">
                    <span>LOOPX TECHNOLOGIES</span>

                    <span className="service-image-icon">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                  </div>
                </div>

                {/* SERVICE CONTENT */}
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                {/* SERVICE TAGS */}
                <div className="service-tags">
                  {safeArray(service.tags)
                    .slice(0, 4)
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}

                  {safeArray(service.tags).length > 4 && (
                    <span className="service-more">
                      +{safeArray(service.tags).length - 4}
                    </span>
                  )}
                </div>

                {/* DETAILS ACTION */}
                <button
                  type="button"
                  className="service-arrow"
                  onClick={() => setSelectedService(service)}
                  aria-label={`View details about ${service.title}`}
                >
                  <span>Explore Service</span>
                  <ArrowUpRight size={19} />
                </button>
              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="services-bottom">
          <div className="services-bottom-content">
            <span className="services-bottom-label">
              HAVE A PROJECT IN MIND?
            </span>

            <h3>Let's build something meaningful.</h3>

            <p>
              Tell us what you're planning. Our team will help
              you find the right technology and workforce solution.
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
            <span>Let's Talk</span>
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>

      {/* SERVICE DETAILS MODAL */}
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
            ref={serviceDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            {/* MODAL CLOSE */}
            <button
              type="button"
              className="service-modal-close"
              aria-label="Close service details"
              onClick={() => setSelectedService(null)}
            >
              <X size={23} />
            </button>

            {/* MODAL HEADER */}
            <div className="service-modal-header">
              {(() => {
                const ModalIcon =
                  serviceIconMap[selectedService.icon] || Code2;

                return (
                  <span className="service-icon">
                    <ModalIcon size={29} strokeWidth={1.8} />
                  </span>
                );
              })()}

              <div>
                <span className="service-modal-eyebrow">
                  {selectedService.category} / SERVICE
                </span>

                <h2 id="service-modal-title">
                  {selectedService.title}
                </h2>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="service-modal-description">
              {selectedService.description}
            </p>

            {/* CAPABILITIES AND DELIVERABLES */}
            <div className="service-modal-columns">
              <div>
                <h4>KEY CAPABILITIES</h4>

                <ul className="service-modal-list">
                  {safeArray(selectedService.capabilities).map(
                    (item) => (
                      <li key={item}>
                        <CheckCircle2 size={19} />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h4>PROJECT DELIVERABLES</h4>

                <ul className="service-modal-list deliverables">
                  {safeArray(selectedService.deliverables).map(
                    (item) => (
                      <li key={item}>
                        <Sparkles size={19} />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            {/* TECHNOLOGIES */}
            <div className="service-modal-technologies">
              <h4>TECHNOLOGIES / TOOLS</h4>

              <div className="service-modal-tags">
                {safeArray(selectedService.technologies).map(
                  (technology) => (
                    <span key={technology}>{technology}</span>
                  )
                )}
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="service-modal-footer">
              <button
                type="button"
                className="service-close-button"
                onClick={() => setSelectedService(null)}
              >
                Close Details
              </button>

              <button
                type="button"
                className="services-cta"
                onClick={() => {
                  handleContact(
                    `Hello LOOPX Technologies! I would like to discuss your ${selectedService.title} service.`,
                    `LOOPX - ${selectedService.title} Enquiry`
                  );

                  setSelectedService(null);
                }}
              >
                Discuss This Service
                <ArrowUpRight size={18} />
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}


function WhyLoopX() {
  return (
    <section className="why-section" id="why-loopx">
      <div className="container why-layout">

        {/* LEFT — IMAGE */}
        <div className="why-visual-wrap">
          <div className="why-image-frame">
            <img
              src="/images/why-loopx-visual.png"
              alt="LOOPX technology, innovation and people"
              className="why-main-image"
              loading="lazy"
            />
          </div>

          <div className="why-image-caption">
            <span className="why-caption-dot"></span>
            TECHNOLOGY · PEOPLE · INNOVATION · GROWTH
          </div>
        </div>

        {/* RIGHT — CONTENT */}
        <div className="why-content">

          <span className="why-eyebrow">
            <span className="why-eyebrow-line"></span>
            THE LOOPX ADVANTAGE
          </span>

          <h2 className="why-title">
            More than technology.
            <br />
            <span>We build possibilities.</span>
          </h2>

          <p className="why-description">
            At LOOPX, we bring together technology, creativity,
            and talented people to turn ambitious ideas into
            meaningful digital experiences.
          </p>

          {/* FEATURES */}
          <div className="why-features">

            <div className="why-feature">
              <span className="why-feature-number">01</span>
              <div>
                <h3>Technology That Moves Forward</h3>
                <p>
                  Modern solutions designed to solve real-world
                  challenges and create lasting value.
                </p>
              </div>
            </div>

            <div className="why-feature">
              <span className="why-feature-number">02</span>
              <div>
                <h3>People Who Make a Difference</h3>
                <p>
                  Skilled minds connected through collaboration,
                  creativity, and opportunity.
                </p>
              </div>
            </div>

            <div className="why-feature">
              <span className="why-feature-number">03</span>
              <div>
                <h3>Ideas Into Digital Products</h3>
                <p>
                  Turning ambitious concepts into intelligent
                  platforms and digital experiences.
                </p>
              </div>
            </div>

            <div className="why-feature">
              <span className="why-feature-number">04</span>
              <div>
                <h3>Growth Through Learning</h3>
                <p>
                  Building practical skills, continuous learning,
                  and future-ready thinking.
                </p>
              </div>
            </div>

          </div>

          {/* CALL TO ACTION */}
          <a href="#contact" className="why-cta">
            Let's build something meaningful
            <span>↗</span>
          </a>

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

  const applicationDialogRef = useDialogAccessibility(
    applicationOpen,
    closeApplication
  );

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

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [applicationOpen]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!resume) {
      setStatus("Please upload your resume.");
      return;
    }

    const validExtension = /\.(pdf|doc|docx)$/i.test(resume.name);

    if (!validExtension) {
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
      const response = await fetch(
        apiUrl("/api/internship-applications/"),
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const validationMessage = Object.values(result)
          .flatMap((value) =>
            Array.isArray(value) ? value : [value]
          )
          .find(
            (value) =>
              typeof value === "string" && value.trim()
          );

        throw new Error(
          result.message ||
          result.detail ||
          validationMessage ||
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
      {/* INTERNSHIP HERO */}
      <section className="internship-hero" id="launchpad">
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
              Enquire Now
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="internship-hero-note">
            Learn · Build · Grow with LoopX
          </div>
        </div>
      </section>

      {/* APPLICATION MODAL */}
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
            ref={applicationDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-modal-title"
          >
            {/* MODAL HEADER */}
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

            {/* FORM */}
            <form
              className="internship-form"
              onSubmit={handleSubmit}
            >
              <div className="internship-form-grid">
                {/* FULL NAME */}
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

                {/* EMAIL */}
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

                {/* PHONE */}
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

                {/* COLLEGE */}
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

                {/* DEGREE */}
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

                {/* GRADUATION YEAR */}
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

                {/* INTERNSHIP DOMAIN */}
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

                    {/* 1. FULL STACK DEVELOPMENT */}
                    <optgroup label="Full Stack Development">
                      <option value="Python Full Stack">
                        Python Full Stack
                      </option>
                      <option value="Java Full Stack">
                        Java Full Stack
                      </option>
                    </optgroup>

                    {/* 2. GENERATIVE AI */}
                    <optgroup label="Generative AI">
                      <option value="Machine Learning">
                        Machine Learning
                      </option>
                      <option value="Generative AI">
                        Generative AI
                      </option>
                      <option value="LLM">
                        Large Language Models (LLM)
                      </option>
                      <option value="RAG">
                        Retrieval-Augmented Generation (RAG)
                      </option>
                      <option value="AI Agents">
                        AI Agents
                      </option>
                    </optgroup>

                    {/* 3. DATA ANALYTICS & ENGINEERING */}
                    <optgroup label="Data Analytics & Engineering">
                      <option value="Python">
                        Python
                      </option>
                      <option value="SQL">
                        SQL
                      </option>
                      <option value="Advanced Excel">
                        Advanced Excel
                      </option>
                      <option value="Power BI">
                        Power BI
                      </option>
                      <option value="Data Engineering">
                        Data Engineering
                      </option>
                    </optgroup>

                    {/* 4. CLOUD COMPUTING & DEVOPS */}
                    <optgroup label="Cloud Computing & DevOps">
                      <option value="AWS">
                        AWS
                      </option>
                      <option value="Microsoft Azure">
                        Microsoft Azure
                      </option>
                      <option value="Linux">
                        Linux
                      </option>
                      <option value="Docker">
                        Docker
                      </option>
                      <option value="Kubernetes">
                        Kubernetes
                      </option>
                      <option value="CI/CD">
                        CI/CD
                      </option>
                    </optgroup>

                    {/* 5. SOFTWARE TESTING & QA AUTOMATION */}
                    <optgroup label="Software Testing & QA Automation">
                      <option value="Manual Testing">
                        Manual Testing
                      </option>
                      <option value="Selenium">
                        Selenium
                      </option>
                      <option value="Playwright">
                        Playwright
                      </option>
                      <option value="API Testing">
                        API Testing
                      </option>
                    </optgroup>
                  </select>
                </div>

                {/* PREFERRED DURATION */}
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
                    <option value="">
                      Select duration
                    </option>
                    <option value="4 months">
                      4 months
                    </option>
                    <option value="6 months">
                      6 months
                    </option>
                  </select>
                </div>

                {/* COVER LETTER */}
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

                {/* RESUME UPLOAD */}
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
                    Accepted formats: PDF, DOC, DOCX.
                    Maximum size: 5 MB.
                  </span>
                </div>
              </div>

              {/* STATUS MESSAGE */}
              {status && (
                <div
                  className="internship-form-status"
                  role="status"
                  aria-live="polite"
                >
                  {status}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="internship-submit-btn"
                disabled={submitting}
              >
                {submitting
                  ? "Submitting Application..."
                  : "Submit Application"}

                {!submitting && (
                  <ArrowUpRight size={19} />
                )}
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

function Careers({ selectedCareer, setSelectedCareer }) {
  const careerDialogRef = useDialogAccessibility(
    Boolean(selectedCareer),
    () => setSelectedCareer(null)
  );

  const careerDetails = {
    "Software Development": {
      category: "Technology & Engineering",
      description:
        "Contribute to the design, development, and maintenance of scalable software solutions, business applications, and technology platforms.",
      skills: ["JavaScript", "React", "Python", "Django", "PostgreSQL"],
      capabilities: [
        "Application development and software engineering",
        "Frontend and backend implementation",
        "REST API and database integration",
        "Performance optimization and debugging",
      ],
      responsibilities: [
        "Develop and maintain application features",
        "Collaborate on technical requirements and implementation",
        "Perform testing, debugging, and code improvements",
        "Maintain technical documentation and development standards",
      ],
    },

    "Web Development": {
      category: "Digital Engineering",
      description:
        "Build modern digital experiences through responsive websites, interactive web applications, and scalable frontend solutions.",
      skills: ["HTML5", "CSS3", "JavaScript", "React"],
      capabilities: [
        "Responsive web development",
        "Modern frontend architecture",
        "API and backend integration",
        "Cross-device compatibility and optimization",
      ],
      responsibilities: [
        "Develop responsive website interfaces",
        "Implement user-focused web experiences",
        "Integrate frontend applications with backend services",
        "Maintain functionality, performance, and accessibility",
      ],
    },

    "Mobile App Development": {
      category: "Mobile Engineering",
      description:
        "Develop intuitive mobile applications and cross-platform digital solutions designed for performance, usability, and reliability.",
      skills: ["React Native", "JavaScript", "REST APIs"],
      capabilities: [
        "Mobile application development",
        "Cross-platform app implementation",
        "API integration and data handling",
        "Mobile testing and performance optimization",
      ],
      responsibilities: [
        "Develop and maintain mobile application features",
        "Integrate applications with backend services",
        "Validate functionality across mobile devices",
        "Improve application usability and performance",
      ],
    },

    "QA & Testing": {
      category: "Quality Engineering",
      description:
        "Help deliver reliable software through structured testing, quality assurance processes, and continuous validation of application functionality.",
      skills: ["Manual Testing", "API Testing", "Regression Testing"],
      capabilities: [
        "Functional and regression testing",
        "API validation and testing",
        "Cross-browser and compatibility testing",
        "Defect identification and quality reporting",
      ],
      responsibilities: [
        "Design and execute test cases",
        "Identify, document, and track software defects",
        "Validate fixes and application workflows",
        "Prepare test reports and quality documentation",
      ],
    },

    "Recruitment & HR": {
      category: "People & Talent",
      description:
        "Support workforce development and talent acquisition through candidate sourcing, recruitment coordination, and people-focused operational activities.",
      skills: ["Talent Acquisition", "Communication", "Candidate Screening"],
      capabilities: [
        "Talent sourcing and candidate identification",
        "Resume evaluation and screening",
        "Interview scheduling and coordination",
        "Recruitment process administration",
      ],
      responsibilities: [
        "Coordinate candidate communication",
        "Assist recruitment and selection activities",
        "Maintain candidate records and documentation",
        "Support workforce planning and hiring operations",
      ],
    },

    "Business Development": {
      category: "Business Growth",
      description:
        "Contribute to business growth initiatives by identifying opportunities, supporting client engagement, and strengthening relationships with prospective customers.",
      skills: ["Market Research", "Client Relations", "Business Communication"],
      capabilities: [
        "Market and business opportunity research",
        "Client relationship development",
        "Lead generation and qualification",
        "Proposal and business development support",
      ],
      responsibilities: [
        "Research potential clients and markets",
        "Coordinate client enquiries and engagement",
        "Assist with business proposals and presentations",
        "Maintain lead tracking and follow-up activities",
      ],
    },

    "Sales & Operations": {
      category: "Business Operations",
      description:
        "Support business performance through sales coordination, customer engagement, administrative processes, and day-to-day operational activities.",
      skills: ["Sales Coordination", "Communication", "Operations Management"],
      capabilities: [
        "Customer engagement and support",
        "Sales process coordination",
        "Business administration",
        "Operational workflow support",
      ],
      responsibilities: [
        "Coordinate daily business activities",
        "Respond to customer enquiries",
        "Maintain sales and operational documentation",
        "Support internal coordination and reporting",
      ],
    },
  };

  const activeCareer = selectedCareer
    ? careerDetails[selectedCareer] || {
      category: "Professional Opportunities",
      description: `Explore professional opportunities in ${selectedCareer} at LOOPX Technologies. Connect with our team to learn more about role expectations, required competencies, and potential opportunities.`,
      skills: [],
      capabilities: [
        "Role-specific technical or professional competencies",
        "Collaborative problem-solving",
        "Communication and coordination",
        "Continuous learning and professional development",
      ],
      responsibilities: [
        "Responsibilities aligned with the selected role",
        "Requirements based on organizational needs",
      ],
    }
    : null;

  return (
    <section className="section careers-section" id="careers">
      <div className="container careers-layout">
        {/* CAREERS INTRODUCTION */}
        <div className="careers-copy">
          <span className="eyebrow">CAREERS AT LOOPX</span>

          <h2>
            Build your future.
            <br />
            <span>Make an impact.</span>
          </h2>

          <p>
            Be part of a team shaping technology, digital solutions,
            and business innovation. Explore professional opportunities
            where your skills, ideas, and ambition can contribute
            to meaningful work.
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

        {/* CAREER CATEGORIES */}
        <div className="career-panel">
          <div className="career-panel-heading">
            <div>
              <span className="eyebrow">EXPLORE CAREER PATHS</span>
              <h3>Find where you belong.</h3>
            </div>

            <span className="career-heading-icon">↗</span>
          </div>

          {careerAreas.map((area, index) => (
            <button
              type="button"
              className="career-row"
              key={area}
              id={`career-area-${toAnchorSlug(area)}`}
              onClick={() => setSelectedCareer(area)}
            >
              <span className="career-row-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{area}</span>
            </button>
          ))}

          <p className="small-note">
            Career opportunities are subject to current business
            requirements and availability. Contact our team to
            learn more about potential openings.
          </p>
        </div>
      </div>

      {/* CAREER DETAILS MODAL */}
      {selectedCareer && activeCareer && (
        <div
          className="service-modal-backdrop"
          onClick={() => setSelectedCareer(null)}
        >
          <div
            className="service-modal"
            ref={careerDialogRef}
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

            {/* SKILLS */}
            <h3>Core Skills</h3>

            {activeCareer.skills.length > 0 ? (
              <div className="service-tags">
                {activeCareer.skills.map((skill) => (
                  <span className="service-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p>
                Relevant skills depend on the position and its
                professional requirements.
              </p>
            )}

            {/* CAPABILITIES */}
            <h3>Key Competencies</h3>

            <ul>
              {activeCareer.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {/* RESPONSIBILITIES */}
            <h3>Typical Responsibilities</h3>

            <ul>
              {activeCareer.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="small-note">
              Career information is indicative and does not represent
              a confirmed job vacancy.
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

  const instagramUrl =
    "https://www.instagram.com/LOOPXTECHNOLOGIES/";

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
      const response = await fetch(apiUrl("/api/contact/"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const details = Object.values(data)
          .flat()
          .join(" ");

        throw new Error(
          details ||
          "Unable to submit your enquiry. Please try again."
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

        {/* MAIN CONTACT LAYOUT */}
        <div className="contact-layout">

          {/* LEFT — CONTACT INFORMATION */}
          <div className="contact-details">

            <span className="contact-section-eyebrow">
              GET IN TOUCH
            </span>

            <h2>
              Let's talk about
              <br />
              <span>what's next.</span>
            </h2>

            <p className="contact-details-description">
              Have a project in mind or need the right people
              for your business? Connect with our team and
              let's find the right solution.
            </p>

            <div className="contact-details-list">

              {/* EMAIL */}
              <a
                className="contact-detail"
                href={`mailto:${emailAddress}`}
              >
                <span className="contact-detail-icon">@</span>

                <span className="contact-detail-content">
                  <small>EMAIL ADDRESS</small>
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

                <span className="contact-detail-content">
                  <small>PHONE NUMBER</small>
                  <strong>+91 88676 48189</strong>
                </span>

                <span className="contact-detail-arrow">↗</span>
              </a>

              {/* WHATSAPP */}
              <a
                className="contact-detail"
                href={`https://wa.me/91${phone}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-detail-icon">◉</span>

                <span className="contact-detail-content">
                  <small>WHATSAPP</small>
                  <strong>+91 88676 48189 · +91 99639 71978</strong>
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

                <span className="contact-detail-content">
                  <small>OUR OFFICE</small>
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

                <span className="contact-detail-content">
                  <small>FOLLOW US</small>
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

                <span className="contact-detail-content">
                  <small>VISIT OUR WEBSITE</small>
                  <strong>www.loopxtechnologies.com</strong>
                </span>

                <span className="contact-detail-arrow">↗</span>
              </a>

            </div>
          </div>

          {/* RIGHT — ENQUIRY FORM */}
          <div className="contact-form-card">

            <div className="contact-form-heading">
              <span className="contact-form-label">
                SEND AN ENQUIRY
              </span>

              <h3>Tell us what you need.</h3>

              <p>
                Fill in the details below. Our team will
                review your enquiry and get back to you.
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* NAME AND EMAIL */}
              <div className="form-row">

                <label>
                  Your name

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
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

              {/* INTEREST */}
              <label>
                Area of interest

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

              {/* MESSAGE */}
              <label>
                Your message

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or requirement..."
                  rows={5}
                  maxLength={5000}
                  required
                />
              </label>

              {/* SUBMIT */}
              <button
                className="button button-primary form-submit"
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Submitting your enquiry..."
                  : "Submit enquiry"}

                {!submitting && <span> ↗</span>}
              </button>

              {/* SUCCESS MESSAGE */}
              {submitted && (
                <p className="form-feedback" role="status">
                  Thank you! Your enquiry has been submitted
                  successfully. Our team can review it in
                  the admin panel.
                </p>
              )}

              {/* ERROR MESSAGE */}
              {submitError && (
                <p className="form-feedback" role="alert">
                  {submitError}
                </p>
              )}

              <p className="form-privacy">
                Your information is used to respond to your enquiry.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="partners-section" id="partners">
      <div className="container">
        <div className="partners-heading">
          <span className="partners-eyebrow">
            OUR PARTNERS
          </span>

          <h2>
            Growing Together Through
            <span> Collaboration.</span>
          </h2>

          <p>
            Building meaningful partnerships that create
            opportunities through technology, innovation
            and learning.
          </p>
        </div>

        <div className="partner-card">
          <div className="partner-logo-wrap">
            <img
              src="/images/t11-learning-hub.png"
              alt="T11 Learning Hub"
              className="partner-logo"
            />
          </div>

          <div className="partner-content">
            <span className="partner-tag">
              OUR VALUED PARTNER
            </span>

            <h3>T11 Learning Hub</h3>

            <p>
              We are proud to partner with T11 Learning Hub.
              Together, we believe in creating opportunities
              and supporting a brighter future through
              collaboration and innovation.
            </p>

            <a
              href="https://www.t11learninghub.com/about"
              target="_blank"
              rel="noopener noreferrer"
              className="partner-link"
            >
              Explore T11 Learning Hub <span>↗</span>
            </a>
          </div>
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
            Web &amp; e-commerce development, iOS &amp; Android apps,
            custom software, IT consulting and workforce solutions.
          </p>
          <p className="footer-tagline">
            Building Tomorrow. Delivering Excellence Today.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/loopxtechnologies/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Follow us on Instagram"
            >
              <svg viewBox="0 0 24 24" width="18" height="18"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" fill="currentColor" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/loopx-technologies-innovation-private-ltd/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="Connect with us on LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="18" height="18"
                fill="currentColor">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 19H5V9h3v10ZM6.5 7.73a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.63 0-1.88 1.27-1.88 2.57V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.61 2 3.61 4.6V19Z" />
              </svg>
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
            <span className="footer-label">PHONE / WHATSAPP</span>
            +91 88676 48189
          </a>

          <a
            href="https://wa.me/919963971978"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="footer-label">WHATSAPP</span>
            +91 99639 71978
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="footer-label">OFFICE ADDRESS</span>
            {companyAddress}
            <span className="footer-map-link">
              View on Google Maps ↗
            </span>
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
          © {currentYear} LOOP X Technologies
          Innovation Private Limited. All rights reserved.
        </span>

        <a href="mailto:info@loopxtechnologies.com?subject=Privacy%20Policy%20Enquiry">
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}

function SiteLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}




function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash && pathname !== "/") {
      let secondFrame;
      const firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          const target = document.getElementById(hash.slice(1));
          if (!target) return;

          const headerHeight =
            document.querySelector(".site-header")?.getBoundingClientRect()
              .height || 0;
          const targetTop =
            target.getBoundingClientRect().top + window.scrollY - headerHeight;

          window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: "smooth",
          });
        });
      });

      return () => {
        cancelAnimationFrame(firstFrame);
        if (secondFrame) cancelAnimationFrame(secondFrame);
      };
    }

    if (hash) return;

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) {
      return;
    }

    const sectionId = location.hash.slice(1);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const section = document.getElementById(sectionId);
        const header = document.querySelector(".site-header");

        if (!section) return;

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
    });
  }, [location.pathname, location.hash]);

  return (
    <>
      <main>
        <Hero />
        <CoreServices />
        <About />
        <Partners />
        <Products />
        <WhyLoopX />
        <Internships />
        <ProcessCta />
        <Contact />
      </main>

      <Suspense fallback={null}>
        <LoopXAI />
      </Suspense>
    </>
  );
}

function ProductPage() {
  // Keep your existing ProductPage logic and content here.
  // Return only the product page content.
  // Remove <Header /> and <Footer /> from its JSX.

  return (
    <main className="product-page">
      {/* Keep your existing product page JSX here. */}
    </main>
  );
}

function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <main>
      <Services
        selectedService={selectedService}
        setSelectedService={setSelectedService}
      />
    </main>
  );
}

function CareersPage() {
  const [selectedCareer, setSelectedCareer] = useState(null);

  return (
    <main>
      <Careers
        selectedCareer={selectedCareer}
        setSelectedCareer={setSelectedCareer}
      />
    </main>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/products/:slug"
            element={<ProductPage />}
          />

          <Route
            path="/services"
            element={<ServicesPage />}
          />

          <Route
            path="/careers"
            element={<CareersPage />}
          />

          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}