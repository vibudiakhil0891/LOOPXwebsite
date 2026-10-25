
import React, { useMemo, useState } from "react";
import "./QuoteWizard.css";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const PROJECT_TYPES = [
    {
        id: "web-mobile",
        title: "Custom Web & Mobile App",
        description: "Business websites, web applications and mobile apps.",
        min: 30000,
        max: 100000,
        icon: "💻",
    },
    {
        id: "ai",
        title: "AI & Machine Learning Solution",
        description: "AI integrations, chatbots and intelligent automation.",
        min: 50000,
        max: 150000,
        icon: "🤖",
    },
    {
        id: "saas",
        title: "Enterprise SaaS Platform",
        description: "Subscription platforms, dashboards and business software.",
        min: 75000,
        max: 200000,
        icon: "☁️",
    },
    {
        id: "product",
        title: "Spiritual / Sports Product",
        description: "Custom platforms inspired by products like PujariHub and FindMyPlayer.",
        min: 30000,
        max: 100000,
        icon: "🚀",
    },
    {
        id: "cloud",
        title: "Cloud DevOps & Security Audit",
        description: "Deployment, CI/CD setup and basic security improvements.",
        min: 30000,
        max: 80000,
        icon: "🔐",
    },
];

const FEATURES = [
    { id: "auth", label: "User Authentication & Roles", cost: 3000 },
    { id: "api", label: "Database & REST API", cost: 5000 },
    { id: "ai", label: "AI & Chatbot Integration", cost: 15000 },
    { id: "payment", label: "Payment Gateway Integration", cost: 4000 },
    { id: "notifications", label: "Push Notifications", cost: 3000 },
    { id: "realtime", label: "Real-Time WebSockets", cost: 8000 },
    { id: "admin", label: "Admin Dashboard & Analytics", cost: 8000 },
    { id: "security", label: "Cloud CI/CD & Security Audit", cost: 10000 },
];

const BUDGET_OPTIONS = [
    "₹30,000 – ₹50,000 (Starter Project)",
    "₹50,000 – ₹75,000 (Basic Project)",
    "₹75,000 – ₹1,00,000 (Small Business)",
    "₹1,00,000 – ₹1,50,000 (Standard Project)",
    "₹1,50,000 – ₹2,00,000 (Advanced Project)",
    "₹2,00,000+ (Enterprise Project)",
    "I'll propose my own budget",
];

const TIMELINE_OPTIONS = [
    "2 to 4 Weeks (Express)",
    "1 to 2 Months",
    "3 to 6 Months",
];

const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);

function guessProjectType(initialService) {
    const serviceText =
        typeof initialService === "string"
            ? initialService
            : `${initialService?.title || ""} ${initialService?.description || ""}`;

    const text = serviceText.toLowerCase();

    if (
        text.includes("ai") ||
        text.includes("machine learning") ||
        text.includes("chatbot") ||
        text.includes("automation")
    ) {
        return "ai";
    }

    if (
        text.includes("saas") ||
        text.includes("enterprise") ||
        text.includes("platform")
    ) {
        return "saas";
    }

    if (
        text.includes("pujarihub") ||
        text.includes("findmyplayer") ||
        text.includes("spiritual") ||
        text.includes("sports") ||
        text.includes("white-label")
    ) {
        return "product";
    }

    if (
        text.includes("cloud") ||
        text.includes("devops") ||
        text.includes("security") ||
        text.includes("audit")
    ) {
        return "cloud";
    }

    return "web-mobile";
}

export default function QuoteWizard({ initialService, onClose }) {
    const [step, setStep] = useState(1);
    const [projectType, setProjectType] = useState(() =>
        guessProjectType(initialService)
    );
    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [targetBudget, setTargetBudget] = useState(BUDGET_OPTIONS[0]);
    const [customerBid, setCustomerBid] = useState("");
    const [targetTimeline, setTargetTimeline] = useState(TIMELINE_OPTIONS[1]);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [description, setDescription] = useState(
        typeof initialService === "string"
            ? `Interested in: ${initialService}`
            : initialService?.title
                ? `Interested in: ${initialService.title}`
                : ""
    );

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const selectedProject = PROJECT_TYPES.find(
        (project) => project.id === projectType
    );

    const isCustomBudget = targetBudget === "I'll propose my own budget";

    const estimate = useMemo(() => {
        const featureTotal = selectedFeatures.reduce((total, featureId) => {
            const feature = FEATURES.find((item) => item.id === featureId);
            return total + (feature?.cost || 0);
        }, 0);

        const baseMin = selectedProject?.min || 30000;
        const baseMax = selectedProject?.max || 100000;

        const expressMultiplier =
            targetTimeline === "2 to 4 Weeks (Express)" ? 1.2 : 1;

        return {
            min: Math.round((baseMin + featureTotal) * expressMultiplier),
            max: Math.round((baseMax + featureTotal) * expressMultiplier),
            featureTotal,
        };
    }, [selectedProject, selectedFeatures, targetTimeline]);

    function toggleFeature(featureId) {
        setSelectedFeatures((current) =>
            current.includes(featureId)
                ? current.filter((id) => id !== featureId)
                : [...current, featureId]
        );
    }

    function goToStep(nextStep) {
        setError("");
        setStep(nextStep);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!fullName.trim()) {
            setError("Please enter your full name.");
            setStep(3);
            return;
        }

        if (!email.trim()) {
            setError("Please enter your email address.");
            setStep(3);
            return;
        }

        if (isCustomBudget && (!customerBid || Number(customerBid) <= 0)) {
            setError("Please enter a valid proposed budget.");
            setStep(3);
            return;
        }

        setSubmitting(true);

        const payload = {
            project_type: selectedProject?.title || projectType,
            features: selectedFeatures.map((featureId) => {
                const feature = FEATURES.find((item) => item.id === featureId);
                return feature?.label || featureId;
            }),
            estimated_min: estimate.min,
            estimated_max: estimate.max,
            currency: "INR",
            target_budget: targetBudget,
            customer_bid: isCustomBudget ? Number(customerBid) : null,
            target_timeline: targetTimeline,
            full_name: fullName.trim(),
            email: email.trim(),
            description: description.trim(),
            service:
                typeof initialService === "string"
                    ? initialService
                    : initialService?.title || "",
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/quotes/`, {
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
                    (typeof data === "object"
                        ? Object.entries(data)
                            .map(([key, value]) => {
                                const readableValue = Array.isArray(value)
                                    ? value.join(", ")
                                    : String(value);
                                return `${key}: ${readableValue}`;
                            })
                            .join(" | ")
                        : "Unable to submit your proposal.");

                throw new Error(
                    message || "Please check your details and try again."
                );
            }

            setSuccess({
                reference:
                    data.reference ||
                    data.quote_number ||
                    data.reference_number ||
                    null,
                proposedBudget: isCustomBudget ? Number(customerBid) : null,
            });
        } catch (submitError) {
            setError(
                submitError.message ||
                "Unable to connect to LoopX. Please try again."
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
                role="dialog"
                aria-modal="true"
                aria-labelledby="quote-engine-title"
            >
                <header className="quote-header">
                    <div className="quote-brand">
                        <div className="quote-logo" aria-hidden="true">
                            L
                        </div>
                        <div>
                            <p className="quote-brand-name">LOOPX TECHNOLOGIES</p>
                            <h2 id="quote-engine-title">
                                Enterprise Proposal Engine
                            </h2>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="quote-close"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close proposal form"
                    >
                        ×
                    </button>
                </header>

                {success ? (
                    <div className="quote-content quote-success">
                        <div className="quote-success-icon" aria-hidden="true">
                            ✓
                        </div>
                        <p className="quote-eyebrow">PROPOSAL RECEIVED</p>
                        <h2>Thank you, {fullName}!</h2>
                        <p>
                            Your project enquiry has been submitted. Our team can review
                            your requirements and proposed budget.
                        </p>

                        {success.reference && (
                            <div className="quote-reference">
                                <span>Reference number</span>
                                <strong>{success.reference}</strong>
                            </div>
                        )}

                        <div className="quote-estimate">
                            <span>Estimated project range</span>
                            <strong>
                                {money(estimate.min)} – {money(estimate.max)}
                            </strong>
                            {success.proposedBudget !== null && (
                                <p>
                                    Your proposed budget:{" "}
                                    <strong>{money(success.proposedBudget)}</strong>
                                </p>
                            )}
                            <small>
                                This is an initial estimate, not an official quotation.
                            </small>
                        </div>

                        <div className="quote-actions">
                            <button
                                type="button"
                                className="quote-button quote-button-primary"
                                onClick={onClose}
                            >
                                Done
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="quote-progress">
                            {[1, 2, 3].map((number) => (
                                <div
                                    key={number}
                                    className={`quote-progress-step ${step >= number ? "active" : ""
                                        }`}
                                >
                                    <span>{number}</span>
                                    <small>
                                        {number === 1
                                            ? "Project"
                                            : number === 2
                                                ? "Features"
                                                : "Your details"}
                                    </small>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="quote-content">
                                {step === 1 && (
                                    <div>
                                        <p className="quote-eyebrow">STEP 01 / PROJECT</p>
                                        <h2>What would you like to build?</h2>
                                        <p className="quote-description">
                                            Choose a project category to get an initial price
                                            estimate. All prices are indicative estimates in INR.
                                        </p>

                                        <div className="quote-project-grid">
                                            {PROJECT_TYPES.map((project) => (
                                                <button
                                                    type="button"
                                                    key={project.id}
                                                    className={`quote-project-card ${projectType === project.id ? "selected" : ""
                                                        }`}
                                                    onClick={() => setProjectType(project.id)}
                                                >
                                                    <span className="quote-project-icon">
                                                        {project.icon}
                                                    </span>
                                                    <strong>{project.title}</strong>
                                                    <small>{project.description}</small>
                                                    <span className="quote-project-price">
                                                        {money(project.min)} – {money(project.max)}
                                                    </span>
                                                    {projectType === project.id && (
                                                        <span className="quote-selected-mark">
                                                            ✓ Selected
                                                        </span>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div>
                                        <p className="quote-eyebrow">STEP 02 / FEATURES</p>
                                        <h2>Choose your required features</h2>
                                        <p className="quote-description">
                                            Select only what your project needs. Additional
                                            feature costs are estimates.
                                        </p>

                                        <div className="quote-feature-list">
                                            {FEATURES.map((feature) => {
                                                const checked = selectedFeatures.includes(feature.id);

                                                return (
                                                    <label
                                                        key={feature.id}
                                                        className={`quote-feature ${checked ? "selected" : ""
                                                            }`}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={checked}
                                                            onChange={() => toggleFeature(feature.id)}
                                                        />
                                                        <span className="quote-feature-check">
                                                            {checked ? "✓" : ""}
                                                        </span>
                                                        <span className="quote-feature-label">
                                                            {feature.label}
                                                        </span>
                                                        <strong>+{money(feature.cost)}</strong>
                                                    </label>
                                                );
                                            })}
                                        </div>

                                        <div className="quote-feature-summary">
                                            <span>Selected features</span>
                                            <strong>{selectedFeatures.length}</strong>
                                            <span>Additional estimated cost</span>
                                            <strong>{money(estimate.featureTotal)}</strong>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div>
                                        <p className="quote-eyebrow">STEP 03 / YOUR DETAILS</p>
                                        <h2>Tell us about your project</h2>
                                        <p className="quote-description">
                                            Share your budget and contact details so LoopX can
                                            review your enquiry.
                                        </p>

                                        <div className="quote-estimate">
                                            <span>Current estimated range</span>
                                            <strong>
                                                {money(estimate.min)} – {money(estimate.max)}
                                            </strong>
                                            <small>
                                                Estimate only. Final pricing depends on the confirmed
                                                scope and requirements.
                                            </small>
                                        </div>

                                        <div className="quote-field">
                                            <label htmlFor="quote-budget">Your budget</label>
                                            <select
                                                id="quote-budget"
                                                value={targetBudget}
                                                onChange={(event) => {
                                                    setTargetBudget(event.target.value);
                                                    setError("");
                                                }}
                                                required
                                            >
                                                {BUDGET_OPTIONS.map((option) => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {isCustomBudget && (
                                            <div className="quote-field">
                                                <label htmlFor="quote-custom-budget">
                                                    Your proposed budget (₹)
                                                </label>
                                                <input
                                                    id="quote-custom-budget"
                                                    type="number"
                                                    min="1"
                                                    step="1"
                                                    value={customerBid}
                                                    onChange={(event) =>
                                                        setCustomerBid(event.target.value)
                                                    }
                                                    placeholder="Enter your budget in INR"
                                                    required
                                                />
                                            </div>
                                        )}

                                        <div className="quote-field">
                                            <label htmlFor="quote-timeline">
                                                Preferred timeline
                                            </label>
                                            <select
                                                id="quote-timeline"
                                                value={targetTimeline}
                                                onChange={(event) =>
                                                    setTargetTimeline(event.target.value)
                                                }
                                                required
                                            >
                                                {TIMELINE_OPTIONS.map((option) => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="quote-field">
                                            <label htmlFor="quote-name">Full name</label>
                                            <input
                                                id="quote-name"
                                                type="text"
                                                autoComplete="name"
                                                value={fullName}
                                                onChange={(event) => setFullName(event.target.value)}
                                                placeholder="Enter your full name"
                                                maxLength={120}
                                                required
                                            />
                                        </div>

                                        <div className="quote-field">
                                            <label htmlFor="quote-email">Email address</label>
                                            <input
                                                id="quote-email"
                                                type="email"
                                                autoComplete="email"
                                                value={email}
                                                onChange={(event) => setEmail(event.target.value)}
                                                placeholder="you@example.com"
                                                maxLength={254}
                                                required
                                            />
                                        </div>

                                        <div className="quote-field">
                                            <label htmlFor="quote-description">
                                                Project requirements
                                            </label>
                                            <textarea
                                                id="quote-description"
                                                value={description}
                                                onChange={(event) =>
                                                    setDescription(event.target.value)
                                                }
                                                placeholder="Describe your idea, required pages, features, or business needs..."
                                                rows={4}
                                                maxLength={5000}
                                            />
                                        </div>
                                    </div>
                                )}

                                {error && (
                                    <div className="quote-error" role="alert">
                                        {error}
                                    </div>
                                )}

                                <div className="quote-actions">
                                    {step > 1 && (
                                        <button
                                            type="button"
                                            className="quote-button quote-button-secondary"
                                            onClick={() => goToStep(step - 1)}
                                            disabled={submitting}
                                        >
                                            Back
                                        </button>
                                    )}

                                    {step < 3 ? (
                                        <button
                                            type="button"
                                            className="quote-button quote-button-primary"
                                            onClick={() => goToStep(step + 1)}
                                        >
                                            Continue
                                        </button>
                                    ) : (
                                        <button
                                            type="submit"
                                            className="quote-button quote-button-primary"
                                            disabled={submitting}
                                        >
                                            {submitting ? "Submitting..." : "Submit Proposal"}
                                        </button>
                                    )}
                                </div>

                                <p className="quote-disclaimer">
                                    All prices are preliminary estimates, not official
                                    quotations or guaranteed final costs.
                                </p>
                            </div>
                        </form>
                    </>
                )}
            </section>
        </div>
    );
}
