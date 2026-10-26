
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, UploadCloud, CheckCircle2 } from "lucide-react";
import "./InternshipApply.css";

const initialForm = {
    full_name: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    graduation_year: "",
    domain: "",
    duration: "",
    cover_letter: "",
};

export default function InternshipApply() {
    const [form, setForm] = useState(initialForm);
    const [resume, setResume] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((previous) => ({ ...previous, [name]: value }));
        setError("");
        setSuccess("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (submitting) return;

        if (!resume) {
            setError("Please upload your resume in PDF format.");
            return;
        }

        if (resume.type !== "application/pdf" &&
            !resume.name.toLowerCase().endsWith(".pdf")) {
            setError("Only PDF resumes are accepted.");
            return;
        }

        if (resume.size > 5 * 1024 * 1024) {
            setError("Your resume must be smaller than 5 MB.");
            return;
        }

        setSubmitting(true);
        setError("");
        setSuccess("");

        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            data.append(key, value.trim());
        });

        data.append("resume", resume);

        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL || "https://loopxwebsite.onrender.com"}/api/internship-applications/`,
                {
                    method: "POST",
                    headers: { Accept: "application/json" },
                    body: data,
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                const details = Object.entries(result)
                    .map(([key, value]) => {
                        const messages = Array.isArray(value)
                            ? value.join(" ")
                            : typeof value === "string"
                                ? value
                                : JSON.stringify(value);
                        return `${key}: ${messages}`;
                    })
                    .join(" ");

                throw new Error(
                    details || "Application submission failed. Please try again."
                );
            }

            setSuccess(
                result.message ||
                "Your application was submitted successfully!"
            );
            setForm(initialForm);
            setResume(null);

            const fileInput = document.getElementById("resume");
            if (fileInput) fileInput.value = "";
        } catch (err) {
            setError(
                err.message ||
                "Could not connect to the server. Please try again later."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="internship-apply-page">
            <div className="apply-container">
                <Link to="/" className="apply-back-link">
                    <ArrowLeft size={18} /> Back to LoopX
                </Link>

                <div className="apply-heading">
                    <span className="apply-eyebrow">
                        LOOPX TECHNOLOGIES · STUDENT PROGRAMS
                    </span>
                    <h1>
                        Turn your potential into <span>experience.</span>
                    </h1>
                    <p>
                        Tell us about yourself, choose your internship area,
                        and submit your resume. Our team can review your application.
                    </p>
                </div>

                <form className="internship-apply-form" onSubmit={handleSubmit}>
                    <div className="apply-form-title">
                        <div>
                            <span className="apply-step">APPLICATION FORM</span>
                            <h2>Your details</h2>
                            <p>Fields marked * are required.</p>
                        </div>
                        <span className="apply-form-icon">
                            <UploadCloud size={26} />
                        </span>
                    </div>

                    <h3 className="apply-group-title">Personal information</h3>

                    <div className="apply-fields-grid">
                        <label>
                            Full name *
                            <input
                                name="full_name"
                                value={form.full_name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                autoComplete="name"
                                maxLength={150}
                                required
                            />
                        </label>

                        <label>
                            Email address *
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                autoComplete="email"
                                maxLength={254}
                                required
                            />
                        </label>

                        <label>
                            Phone number *
                            <input
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                autoComplete="tel"
                                maxLength={20}
                                required
                            />
                        </label>

                        <label>
                            College / University *
                            <input
                                name="college"
                                value={form.college}
                                onChange={handleChange}
                                placeholder="Your college name"
                                maxLength={200}
                                required
                            />
                        </label>
                    </div>

                    <h3 className="apply-group-title">Education</h3>

                    <div className="apply-fields-grid">
                        <label>
                            Degree / Course *
                            <select
                                name="degree"
                                value={form.degree}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select your course</option>
                                <option value="B.Tech / B.E.">B.Tech / B.E.</option>
                                <option value="BCA">BCA</option>
                                <option value="MCA">MCA</option>
                                <option value="B.Sc.">B.Sc.</option>
                                <option value="M.Sc.">M.Sc.</option>
                                <option value="B.Com.">B.Com.</option>
                                <option value="MBA">MBA</option>
                                <option value="Diploma">Diploma</option>
                                <option value="Other">Other</option>
                            </select>
                        </label>

                        <label>
                            Expected graduation year *
                            <select
                                name="graduation_year"
                                value={form.graduation_year}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select year</option>
                                {Array.from({ length: 9 }, (_, i) => 2026 + i).map(
                                    (year) => (
                                        <option key={year} value={year}>{year}</option>
                                    )
                                )}
                            </select>
                        </label>
                    </div>

                    <h3 className="apply-group-title">Internship preferences</h3>

                    <div className="apply-fields-grid">
                        <label>
                            Preferred internship domain *
                            <select
                                name="domain"
                                value={form.domain}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Choose a domain</option>
                                <option value="Web Development">Web Development</option>
                                <option value="Software Development">Software Development</option>
                                <option value="Mobile App Development">Mobile App Development</option>
                                <option value="Python and Django">Python and Django</option>
                                <option value="AI and Machine Learning">AI and Machine Learning</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value="QA and Software Testing">QA and Software Testing</option>
                                <option value="Data Analytics">Data Analytics</option>
                                <option value="Other">Other</option>
                            </select>
                        </label>

                        <label>
                            Preferred duration *
                            <select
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
                                <option value="Flexible">Flexible / To be discussed</option>
                            </select>
                        </label>
                    </div>

                    <label className="apply-full-field">
                        Why are you interested? (Optional)
                        <textarea
                            name="cover_letter"
                            value={form.cover_letter}
                            onChange={handleChange}
                            placeholder="Tell us about your interests, skills, projects, or goals."
                            rows={4}
                            maxLength={3000}
                        />
                    </label>

                    <div className="apply-resume">
                        <label htmlFor="resume">Upload your resume (PDF) *</label>
                        <div className="apply-upload-box">
                            <UploadCloud size={28} />
                            <strong>{resume ? resume.name : "Choose your resume"}</strong>
                            <span>PDF format · Maximum 5 MB</span>
                            <input
                                id="resume"
                                type="file"
                                accept=".pdf,application/pdf"
                                required
                                onChange={(event) => {
                                    setResume(event.target.files?.[0] || null);
                                    setError("");
                                    setSuccess("");
                                }}
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="apply-message apply-error" role="alert">
                            {error}
                        </p>
                    )}

                    {success && (
                        <div className="apply-message apply-success" role="status">
                            <CheckCircle2 size={21} />
                            <span>{success}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="apply-submit-button"
                        disabled={submitting}
                    >
                        {submitting ? "Submitting application..." : "Submit application"}
                        {!submitting && <ArrowUpRight size={19} />}
                    </button>

                    <p className="apply-privacy-note">
                        Your information and resume will be used to review your
                        internship application. Please submit accurate details.
                    </p>
                </form>

                <p className="apply-footer">
                    © {new Date().getFullYear()} LOOP X Technologies Innovation Private Limited
                </p>
            </div>
        </main>
    );
}
