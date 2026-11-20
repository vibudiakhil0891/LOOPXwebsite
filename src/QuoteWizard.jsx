
import React, { useState } from "react";
import "./QuoteWizard.css";
import { apiUrl } from "./api";
import { useDialogAccessibility } from "./useDialogAccessibility";

const minimumDeliveryDate = new Date().toISOString().split("T")[0];

const BUSINESS_TYPES = [
    "Technology / IT",
    "Startup",
    "Shop / Retail",
    "Education",
    "Healthcare",
    "Real Estate",
    "Food / Restaurant",
    "Finance / Consulting",
    "Manufacturing",
    "Travel / Hospitality",
    "Other",
];

const WEBSITE_PURPOSES = [
    {
        value: "Introduce my business",
        icon: "🏢",
        description: "Show customers who we are and what we offer.",
    },
    {
        value: "Get more customer enquiries",
        icon: "📩",
        description: "Help people contact us about our services.",
    },
    {
        value: "Sell products online",
        icon: "🛍️",
        description: "Let customers browse and purchase products.",
    },
    {
        value: "Accept bookings",
        icon: "📅",
        description: "Allow people to book appointments or services.",
    },
    {
        value: "Show my work or portfolio",
        icon: "🎨",
        description: "Display projects, work samples or achievements.",
    },
    {
        value: "Create an online platform",
        icon: "💻",
        description: "Build a website where people can use online services.",
    },
    {
        value: "I'm not sure yet",
        icon: "💡",
        description: "I would like LOOPX to guide me.",
    },
];

const PAGE_OPTIONS = [
    "1–5 pages",
    "6–10 pages",
    "11–20 pages",
    "More than 20 pages",
    "I'm not sure",
];

const LOGO_OPTIONS = [
    {
        value: "Logo is ready",
        icon: "✦",
        description: "I already have a company logo.",
    },
    {
        value: "Need logo design",
        icon: "🎨",
        description: "I need help creating a logo.",
    },
    {
        value: "Need branding support",
        icon: "✨",
        description: "I need help choosing colours and a brand style.",
    },
    {
        value: "Not sure",
        icon: "💡",
        description: "Please guide me.",
    },
];

const CONTENT_OPTIONS = [
    {
        value: "All content and images are ready",
        icon: "✓",
        description: "I have my text, photos and other materials.",
    },
    {
        value: "Some content is ready",
        icon: "◐",
        description: "I have some materials but need help with the rest.",
    },
    {
        value: "Content needs to be created",
        icon: "✎",
        description: "I need help writing content and finding images.",
    },
    {
        value: "Not sure",
        icon: "💡",
        description: "I would like advice from LOOPX.",
    },
];

const DOMAIN_OPTIONS = [
    {
        value: "Domain and hosting are ready",
        icon: "✓",
        description: "I already have a website address and hosting.",
    },
    {
        value: "Domain purchased, hosting needed",
        icon: "🌐",
        description: "I own a website address but need hosting.",
    },
    {
        value: "Need domain and hosting",
        icon: "＋",
        description: "I need help setting up everything.",
    },
    {
        value: "Not sure",
        icon: "💡",
        description: "Please recommend what I need.",
    },
];

const FEATURE_OPTIONS = [
    {
        label: "Contact form",
        description: "Customers can send messages or enquiries.",
        icon: "✉️",
    },
    {
        label: "Product display",
        description: "Show products, photos and prices.",
        icon: "🛍️",
    },
    {
        label: "Online payments",
        description: "Customers can pay through the website.",
        icon: "💳",
    },
    {
        label: "Appointment booking",
        description: "Customers can book a date or time.",
        icon: "📅",
    },
    {
        label: "Customer login",
        description: "Customers can create their own accounts.",
        icon: "👤",
    },
    {
        label: "Online courses",
        description: "Share lessons, classes or learning materials.",
        icon: "🎓",
    },
    {
        label: "Admin management",
        description: "You can manage website information yourself.",
        icon: "📊",
    },
    {
        label: "Live chat",
        description: "Visitors can chat with your business.",
        icon: "💬",
    },
    {
        label: "Blog and updates",
        description: "Publish news, articles and announcements.",
        icon: "📰",
    },
    {
        label: "Multiple languages",
        description: "Allow visitors to use different languages.",
        icon: "🌍",
    },
    {
        label: "Search",
        description: "Help visitors quickly find information.",
        icon: "🔎",
    },
    {
        label: "Something else",
        description: "I have another idea for my website.",
        icon: "✨",
    },
];

const BUDGET_OPTIONS = [
    "Below ₹30,000",
    "₹30,000 – ₹50,000",
    "₹50,000 – ₹75,000",
    "₹75,000 – ₹1,00,000",
    "₹1,00,000 – ₹1,50,000",
    "₹1,50,000 – ₹2,00,000",
    "₹2,00,000+",
    "Open to discussion",
];

const STEPS = [
    { label: "Your Business", description: "Tell us about your business" },
    { label: "Design", description: "Choose your website style" },
    { label: "Features", description: "What should it do?" },
    { label: "Final Details", description: "Budget and contact information" },
];

function ChoiceCard({ selected, onClick, icon, title, description }) {
    return (
        <button
            type="button"
            className={`requirement-option-card ${selected ? "selected" : ""}`}
            onClick={onClick}
            aria-pressed={selected}
        >
            <span className="requirement-option-icon">{icon}</span>
            <span className="requirement-option-copy">
                <strong>{title}</strong>
                <small>{description}</small>
            </span>
            <span className="requirement-option-check">
                {selected ? "✓" : ""}
            </span>
        </button>
    );
}

function ChoiceGroup({ options, value, onChange }) {
    return (
        <div className="requirement-card-grid">
            {options.map((option) => (
                <ChoiceCard
                    key={option.value}
                    selected={value === option.value}
                    onClick={() => onChange(option.value)}
                    icon={option.icon}
                    title={option.value}
                    description={option.description}
                />
            ))}
        </div>
    );
}

function Field({ label, hint, children }) {
    return (
        <div className="quote-field">
            <label>{label}</label>
            {children}
            {hint && <small className="requirement-input-hint">{hint}</small>}
        </div>
    );
}

export default function QuoteWizard({ initialService, onClose }) {
    const [step, setStep] = useState(1);

    // Step 1: Business
    const [companyName, setCompanyName] = useState("");
    const [businessCategory, setBusinessCategory] = useState("");
    const [websitePurpose, setWebsitePurpose] = useState("");
    const [pageCount, setPageCount] = useState("I'm not sure");
    const [businessDescription, setBusinessDescription] = useState("");

    // Step 2: Design
    const [logoStatus, setLogoStatus] = useState("");
    const [brandColours, setBrandColours] = useState("");
    const [contentStatus, setContentStatus] = useState("");
    const [referenceWebsites, setReferenceWebsites] = useState("");

    // Step 3: Features
    const [features, setFeatures] = useState([]);
    const [customFeatures, setCustomFeatures] = useState("");
    const [domainHosting, setDomainHosting] = useState("");
    const [domainName, setDomainName] = useState("");
    const [hostingProvider, setHostingProvider] = useState("");

    // Step 4: Contact and budget
    const [deliveryDate, setDeliveryDate] = useState("");
    const [budget, setBudget] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [additionalRequirements, setAdditionalRequirements] = useState("");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);
    const dialogRef = useDialogAccessibility(true, () => {
        if (!submitting) {
            onClose?.();
        }
    });

    const serviceName =
        typeof initialService === "string"
            ? initialService
            : initialService?.title || "Website Development";

    function toggleFeature(feature) {
        setFeatures((current) =>
            current.includes(feature)
                ? current.filter((item) => item !== feature)
                : [...current, feature]
        );
    }

    function validateStep(currentStep) {
        setError("");

        if (currentStep === 1) {
            if (!companyName.trim()) {
                setError("Please tell us your business or company name.");
                return false;
            }

            if (!businessCategory) {
                setError("Please choose the type of business you run.");
                return false;
            }

            if (!websitePurpose) {
                setError("Please tell us what you want your website to achieve.");
                return false;
            }
        }

        if (currentStep === 2) {
            if (!logoStatus) {
                setError("Please tell us about your logo or brand design.");
                return false;
            }

            if (!contentStatus) {
                setError("Please tell us whether your text and photos are ready.");
                return false;
            }
        }

        if (currentStep === 3) {
            if (!domainHosting) {
                setError("Please tell us whether you already have a website address.");
                return false;
            }
        }

        if (currentStep === 4) {
            if (!fullName.trim()) {
                setError("Please enter your name.");
                return false;
            }

            if (!email.trim()) {
                setError("Please enter your email address.");
                return false;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                setError("Please enter a valid email address.");
                return false;
            }

            if (!budget) {
                setError("Please select your estimated budget.");
                return false;
            }
        }

        return true;
    }

    function goNext() {
        if (!validateStep(step)) return;
        setStep((current) => Math.min(current + 1, 4));
        setError("");
    }

    function goBack() {
        setError("");
        setStep((current) => Math.max(current - 1, 1));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!validateStep(4)) return;

        setSubmitting(true);
        setError("");

        const payload = {
            project_type: "Website Development",
            company_name: companyName.trim(),
            business_category: businessCategory,
            website_purpose: websitePurpose,
            page_count: pageCount,

            logo_status: logoStatus,
            brand_colours: brandColours.trim(),
            content_status: contentStatus,

            required_features: features,
            custom_features: customFeatures.trim(),

            domain_hosting_status: domainHosting,
            domain_name: domainName.trim(),
            hosting_provider: hostingProvider.trim(),

            reference_websites: referenceWebsites
                .split("\n")
                .map((url) => url.trim())
                .filter(Boolean),

            expected_delivery_date: deliveryDate || null,
            target_budget: budget,

            full_name: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),

            description: [
                businessDescription.trim(),
                additionalRequirements.trim(),
            ]
                .filter(Boolean)
                .join("\n\n"),

            service: serviceName,
        };

        try {
            const response = await fetch(apiUrl("/api/quotes/"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                const message =
                    data.detail ||
                    data.error ||
                    data.message ||
                    Object.entries(data)
                        .map(([key, value]) => {
                            const readable = Array.isArray(value)
                                ? value.join(", ")
                                : String(value);
                            return `${key}: ${readable}`;
                        })
                        .join(" | ") ||
                    "Unable to submit your requirements.";

                throw new Error(message);
            }

            setSuccess({
                reference:
                    data.reference ||
                    data.quote_number ||
                    data.reference_number ||
                    null,
            });
        } catch (submitError) {
            setError(
                submitError.message ||
                "Unable to connect to LOOPX. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div
            className="quote-overlay"
            role="presentation"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !submitting) {
                    onClose?.();
                }
            }}
        >
            <section
                className="quote-engine"
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="quote-engine-title"
            >
                <header className="quote-header">
                    <div className="quote-brand">
                        <div className="quote-logo">L</div>
                        <div>
                            <p className="quote-brand-name">LOOPX TECHNOLOGIES</p>
                            <h2 id="quote-engine-title">Let's Plan Your Website</h2>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="quote-close"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close form"
                    >
                        ×
                    </button>
                </header>

                {success ? (
                    <div className="quote-content quote-success">
                        <div className="quote-success-icon">✓</div>
                        <p className="quote-eyebrow">THANK YOU</p>
                        <h2>Your request has been received!</h2>
                        <p>
                            Thank you, {fullName}. The LOOPX team will review your
                            requirements and contact you to discuss your website.
                        </p>

                        {success.reference && (
                            <div className="quote-reference">
                                <span>Your reference number</span>
                                <strong>{success.reference}</strong>
                            </div>
                        )}

                        <button
                            type="button"
                            className="quote-button quote-button-primary"
                            onClick={onClose}
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="quote-progress">
                            {STEPS.map((item, index) => {
                                const number = index + 1;
                                const active = step === number;
                                const completed = step > number;

                                return (
                                    <div
                                        key={item.label}
                                        className={`quote-progress-step ${active ? "active" : ""
                                            } ${completed ? "completed" : ""}`}
                                    >
                                        <span>{completed ? "✓" : `0${number}`}</span>
                                        <div>
                                            <small>{item.label}</small>
                                            {active && <p>{item.description}</p>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <form className="quote-content" onSubmit={handleSubmit}>
                            {step === 1 && (
                                <div className="requirement-step">
                                    <p className="quote-eyebrow">STEP 01 — YOUR BUSINESS</p>
                                    <h2>Tell us about your business.</h2>
                                    <p className="quote-description">
                                        Don't worry about technical details. Just tell us a
                                        little about your business and what you want to achieve.
                                    </p>

                                    <Field label="What is your business or company name?">
                                        <input
                                            value={companyName}
                                            onChange={(e) => setCompanyName(e.target.value)}
                                            placeholder="Example: ABC Technologies"
                                            required
                                        />
                                    </Field>

                                    <Field label="Which type of business do you run?">
                                        <select
                                            value={businessCategory}
                                            onChange={(e) => setBusinessCategory(e.target.value)}
                                            required
                                        >
                                            <option value="">Choose your business type</option>
                                            {BUSINESS_TYPES.map((item) => (
                                                <option key={item} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">01</span>
                                                <h3>Why do you need a website?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            Choose the option that best describes your goal.
                                        </p>

                                        <div className="requirement-card-grid">
                                            {WEBSITE_PURPOSES.map((item) => (
                                                <ChoiceCard
                                                    key={item.value}
                                                    selected={websitePurpose === item.value}
                                                    onClick={() => setWebsitePurpose(item.value)}
                                                    icon={item.icon}
                                                    title={item.value}
                                                    description={item.description}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">02</span>
                                                <h3>How big should your website be?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            A page is like a separate section such as Home,
                                            About Us, Services or Contact. Choose an estimate.
                                        </p>
                                        <div className="requirement-page-grid">
                                            {PAGE_OPTIONS.map((item) => (
                                                <button
                                                    type="button"
                                                    key={item}
                                                    className={`requirement-page-card ${pageCount === item ? "selected" : ""
                                                        }`}
                                                    onClick={() => setPageCount(item)}
                                                    aria-pressed={pageCount === item}
                                                >
                                                    {item}
                                                    {pageCount === item && <span>✓</span>}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <Field
                                        label="Tell us a little more about your business (optional)"
                                        hint="Example: We sell handmade products and want more customers to find us online."
                                    >
                                        <textarea
                                            value={businessDescription}
                                            onChange={(e) =>
                                                setBusinessDescription(e.target.value)
                                            }
                                            placeholder="Describe your business in your own words..."
                                        />
                                    </Field>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="requirement-step">
                                    <p className="quote-eyebrow">STEP 02 — WEBSITE DESIGN</p>
                                    <h2>Let's understand your style.</h2>
                                    <p className="quote-description">
                                        Help us understand how you want your website to look.
                                        You don't need to know anything about design.
                                    </p>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">01</span>
                                                <h3>Do you already have a company logo?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            Your logo is the symbol or name customers recognise
                                            your business by.
                                        </p>
                                        <ChoiceGroup
                                            options={LOGO_OPTIONS}
                                            value={logoStatus}
                                            onChange={setLogoStatus}
                                        />
                                    </div>

                                    <Field
                                        label="What colours would you like on your website? (optional)"
                                        hint="Example: Blue and white, black and orange, or 'Please suggest colours'."
                                    >
                                        <input
                                            value={brandColours}
                                            onChange={(e) => setBrandColours(e.target.value)}
                                            placeholder="Tell us your preferred colours..."
                                        />
                                    </Field>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">02</span>
                                                <h3>Do you have your website text and photos?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            Text means information about your business, services
                                            and products. Photos are the images you want visitors
                                            to see.
                                        </p>
                                        <ChoiceGroup
                                            options={CONTENT_OPTIONS}
                                            value={contentStatus}
                                            onChange={setContentStatus}
                                        />
                                    </div>

                                    <Field
                                        label="Have you seen a website design you like? (optional)"
                                        hint="Paste website links here, one link per line. This helps us understand your preferred style."
                                    >
                                        <textarea
                                            value={referenceWebsites}
                                            onChange={(e) =>
                                                setReferenceWebsites(e.target.value)
                                            }
                                            placeholder={"https://example.com\nhttps://another-example.com"}
                                        />
                                    </Field>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="requirement-step">
                                    <p className="quote-eyebrow">STEP 03 — WEBSITE FEATURES</p>
                                    <h2>What should visitors be able to do?</h2>
                                    <p className="quote-description">
                                        Select everything you would like your website to do.
                                        If you're unsure, you can skip choosing features and
                                        discuss them with our team.
                                    </p>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">01</span>
                                                <h3>Choose the features you need</h3>
                                            </div>
                                            <small>Select as many as you like</small>
                                        </div>

                                        <div className="requirement-feature-grid">
                                            {FEATURE_OPTIONS.map((feature) => {
                                                const selected = features.includes(feature.label);

                                                return (
                                                    <button
                                                        type="button"
                                                        key={feature.label}
                                                        className={`requirement-feature-card ${selected ? "selected" : ""
                                                            }`}
                                                        onClick={() => toggleFeature(feature.label)}
                                                        aria-pressed={selected}
                                                    >
                                                        <span className="requirement-feature-icon">
                                                            {feature.icon}
                                                        </span>
                                                        <span className="requirement-feature-copy">
                                                            <strong>{feature.label}</strong>
                                                            <small>{feature.description}</small>
                                                        </span>
                                                        <span className="requirement-feature-check">
                                                            {selected ? "✓" : "+"}
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div className="requirement-selection-summary">
                                            <span>Your selected features</span>
                                            <strong>{features.length} selected</strong>
                                        </div>
                                    </div>

                                    <Field
                                        label="Anything else you want your website to do? (optional)"
                                        hint="Describe your idea in simple words. Our team will help you understand what is possible."
                                    >
                                        <textarea
                                            value={customFeatures}
                                            onChange={(e) => setCustomFeatures(e.target.value)}
                                            placeholder="I would like my customers to..."
                                        />
                                    </Field>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">02</span>
                                                <h3>Do you already have a website address?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            A website address is what people type to visit you,
                                            for example, www.yourbusiness.com. Hosting is the
                                            service that keeps your website available online.
                                        </p>
                                        <ChoiceGroup
                                            options={DOMAIN_OPTIONS}
                                            value={domainHosting}
                                            onChange={setDomainHosting}
                                        />
                                    </div>

                                    {(domainHosting === "Domain and hosting are ready" ||
                                        domainHosting === "Domain purchased, hosting needed") && (
                                            <Field label="What is your website address? (optional)">
                                                <input
                                                    value={domainName}
                                                    onChange={(e) => setDomainName(e.target.value)}
                                                    placeholder="www.yourbusiness.com"
                                                />
                                            </Field>
                                        )}

                                    {domainHosting === "Domain and hosting are ready" && (
                                        <Field label="Where is your website currently hosted? (optional)">
                                            <input
                                                value={hostingProvider}
                                                onChange={(e) => setHostingProvider(e.target.value)}
                                                placeholder="Example: GoDaddy, Hostinger, or Not sure"
                                            />
                                        </Field>
                                    )}
                                </div>
                            )}

                            {step === 4 && (
                                <div className="requirement-step">
                                    <p className="quote-eyebrow">STEP 04 — FINAL DETAILS</p>
                                    <h2>Almost there!</h2>
                                    <p className="quote-description">
                                        Tell us your expected budget and how to reach you.
                                        Our team will discuss the next steps with you.
                                    </p>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">01</span>
                                                <h3>When would you like your website ready?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            Choose your preferred launch date. It's okay if
                                            you're still deciding.
                                        </p>
                                        <Field label="Expected date (optional)">
                                            <input
                                                type="date"
                                                value={deliveryDate}
                                                min={minimumDeliveryDate}
                                                onChange={(e) => setDeliveryDate(e.target.value)}
                                            />
                                        </Field>
                                    </div>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">02</span>
                                                <h3>What is your estimated budget?</h3>
                                            </div>
                                        </div>
                                        <p className="requirement-hint">
                                            This helps us suggest a suitable solution. Your
                                            selection is an estimate, not a final quotation.
                                        </p>
                                        <div className="requirement-budget-grid">
                                            {BUDGET_OPTIONS.map((item) => (
                                                <button
                                                    type="button"
                                                    key={item}
                                                    className={`requirement-budget-card ${budget === item ? "selected" : ""
                                                        }`}
                                                    onClick={() => setBudget(item)}
                                                    aria-pressed={budget === item}
                                                >
                                                    {item}
                                                    {budget === item && <span>✓</span>}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="requirement-section">
                                        <div className="requirement-heading">
                                            <div>
                                                <span className="requirement-number">03</span>
                                                <h3>How can we contact you?</h3>
                                            </div>
                                        </div>

                                        <Field label="Your full name">
                                            <input
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                placeholder="Enter your name"
                                                autoComplete="name"
                                                required
                                            />
                                        </Field>

                                        <Field label="Email address">
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="you@example.com"
                                                autoComplete="email"
                                                required
                                            />
                                        </Field>

                                        <Field label="Phone number (optional)">
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="Enter your phone number"
                                                autoComplete="tel"
                                            />
                                        </Field>

                                        <Field
                                            label="Anything else we should know? (optional)"
                                            hint="Share any other ideas, questions or special requests."
                                        >
                                            <textarea
                                                value={additionalRequirements}
                                                onChange={(e) =>
                                                    setAdditionalRequirements(e.target.value)
                                                }
                                                placeholder="Tell us anything else about your project..."
                                            />
                                        </Field>
                                    </div>

                                    <div className="requirement-review">
                                        <h3>Your project summary</h3>
                                        <div>
                                            <span>BUSINESS</span>
                                            <strong>{companyName}</strong>
                                        </div>
                                        <div>
                                            <span>WEBSITE GOAL</span>
                                            <strong>{websitePurpose}</strong>
                                        </div>
                                        <div>
                                            <span>FEATURES</span>
                                            <strong>
                                                {features.length
                                                    ? features.join(", ")
                                                    : "To be discussed"}
                                            </strong>
                                        </div>
                                        <div>
                                            <span>ESTIMATED BUDGET</span>
                                            <strong>{budget || "Not selected"}</strong>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="quote-error" role="alert">
                                    {error}
                                </div>
                            )}

                            <div className="quote-actions">
                                {step > 1 ? (
                                    <button
                                        type="button"
                                        className="quote-button quote-button-secondary"
                                        onClick={goBack}
                                        disabled={submitting}
                                    >
                                        ← Back
                                    </button>
                                ) : (
                                    <span className="quote-step-note">
                                        Takes just a few minutes
                                    </span>
                                )}

                                {step < 4 ? (
                                    <button
                                        type="button"
                                        className="quote-button quote-button-primary"
                                        onClick={goNext}
                                    >
                                        Continue →
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        className="quote-button quote-button-primary"
                                        disabled={submitting}
                                    >
                                        {submitting ? "Submitting..." : "Submit My Request →"}
                                    </button>
                                )}
                            </div>

                            <p className="quote-disclaimer">
                                Your information will only be used by LOOPX to understand
                                your project and contact you about your request.
                            </p>
                        </form>
                    </>
                )}
            </section>
        </div>
    );
}
