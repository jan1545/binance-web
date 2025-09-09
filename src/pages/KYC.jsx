import React, { useState } from "react";

/**
 * Clean KYC page
 * - Stepper: Personal ➜ Document ➜ Selfie ➜ Review
 * - Minimal validation
 * - Uses <input type="file"> (no extra libs)
 * - Replace the mock submitKyc with your API later
 */

export default function KYC() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState("");
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        dob: "",
        country: "",
        address: "",
        idType: "passport",
        idFront: null,
        idBack: null,
        selfie: null,
    });

    const onChange = (e) => {
        const { name, value, files } = e.target;
        setForm((f) => ({
            ...f,
            [name]: files ? files[0] : value,
        }));
    };

    const next = () => setStep((s) => Math.min(4, s + 1));
    const back = () => setStep((s) => Math.max(1, s - 1));

    const submitKyc = async (payload) => {
        // TODO: replace with your backend call, e.g.:
        // const fd = new FormData();
        // Object.entries(payload).forEach(([k, v]) => fd.append(k, v));
        // const res = await fetch("/api/kyc/submit", { method: "POST", body: fd });
        // if (!res.ok) throw new Error("Failed");
        await new Promise((r) => setTimeout(r, 1000));
        return { status: "submitted" };
    };

    const onSubmit = async () => {
        setLoading(true);
        setMsg("");
        try {
            const res = await submitKyc(form);
            setMsg(`KYC ${res.status}. Our team will review it shortly.`);
        } catch (e) {
            setMsg(e.message || "Failed to submit KYC.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="page kyc">
            <header className="page-header">
                <h1>KYC Verification</h1>
                <p>Complete these quick steps to unlock deposits, withdrawals and trading.</p>
            </header>

            <Stepper step={step} />

            {step === 1 && (
                <Card title="1. Personal Information">
                    <div className="grid">
                        <label>
                            First name
                            <input name="firstName" value={form.firstName} onChange={onChange} required />
                        </label>
                        <label>
                            Last name
                            <input name="lastName" value={form.lastName} onChange={onChange} required />
                        </label>
                        <label>
                            Date of birth
                            <input type="date" name="dob" value={form.dob} onChange={onChange} required />
                        </label>
                        <label>
                            Country
                            <input name="country" value={form.country} onChange={onChange} placeholder="e.g., NG" />
                        </label>
                        <label className="full">
                            Address
                            <input name="address" value={form.address} onChange={onChange} />
                        </label>
                    </div>

                    <FooterButtons next={next} />
                </Card>
            )}

            {step === 2 && (
                <Card title="2. Identity Document">
                    <div className="grid">
                        <label>
                            Document type
                            <select name="idType" value={form.idType} onChange={onChange}>
                                <option value="passport">Passport</option>
                                <option value="national_id">National ID</option>
                                <option value="drivers_license">Driver’s License</option>
                            </select>
                        </label>
                        <label>
                            Front image
                            <input type="file" accept="image/*" name="idFront" onChange={onChange} />
                        </label>
                        <label>
                            Back image (if applicable)
                            <input type="file" accept="image/*" name="idBack" onChange={onChange} />
                        </label>
                    </div>

                    <FooterButtons back={back} next={next} />
                </Card>
            )}

            {step === 3 && (
                <Card title="3. Selfie Check">
                    <p>Upload a selfie holding your ID (and a note with today’s date).</p>
                    <label className="block">
                        Selfie
                        <input type="file" accept="image/*" name="selfie" onChange={onChange} />
                    </label>

                    <FooterButtons back={back} next={next} />
                </Card>
            )}

            {step === 4 && (
                <Card title="4. Review & Submit">
                    <ul className="review">
                        <li><strong>Name:</strong> {form.firstName} {form.lastName}</li>
                        <li><strong>DOB:</strong> {form.dob || "-"}</li>
                        <li><strong>Country:</strong> {form.country || "-"}</li>
                        <li><strong>Address:</strong> {form.address || "-"}</li>
                        <li><strong>Document:</strong> {form.idType}</li>
                        <li><strong>Front:</strong> {form.idFront?.name || "missing"}</li>
                        <li><strong>Back:</strong> {form.idBack?.name || "—"}</li>
                        <li><strong>Selfie:</strong> {form.selfie?.name || "missing"}</li>
                    </ul>

                    <div className="actions">
                        <button onClick={back} className="btn ghost">Back</button>
                        <button onClick={onSubmit} className="btn primary" disabled={loading}>
                            {loading ? "Submitting..." : "Submit for Review"}
                        </button>
                    </div>

                    {msg && <p className="notice">{msg}</p>}
                </Card>
            )}
        </section>
    );
}

function Stepper({ step }) {
    const steps = ["Personal", "Document", "Selfie", "Review"];
    return (
        <ol className="stepper">
            {steps.map((s, i) => {
                const n = i + 1;
                return (
                    <li key={s} className={n === step ? "active" : n < step ? "done" : ""}>
                        <span className="dot">{n}</span>
                        <span>{s}</span>
                    </li>
                );
            })}
        </ol>
    );
}

function Card({ title, children }) {
    return (
        <div className="card">
            <h2>{title}</h2>
            {children}
        </div>
    );
}

function FooterButtons({ back, next }) {
    return (
        <div className="actions">
            {back && <button onClick={back} className="btn ghost">Back</button>}
            {next && <button onClick={next} className="btn">Next</button>}
        </div>
    );
}
