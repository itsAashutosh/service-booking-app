"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Home, ShieldCheck, Clock, ThumbsUp, Github } from 'lucide-react';
import styles from './page.module.css';

export default function GetStartedPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step < 2) {
            setStep(step + 1);
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            alert("Account creation simulation complete!");
        }, 1500);
    };

    return (
        <main className={styles.container}>
            {/* Left Panel - Form */}
            <div className={styles.formPanel}>
                <div className={styles.formContainer}>
                    {/* Mobile Header */}
                    <div className={styles.mobileBrand}>
                        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "inherit", textDecoration: "none" }}>
                            <div style={{ width: 32, height: 32, background: "var(--primary)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Home size={16} color="white" />
                            </div>
                            <span>LuxeServices</span>
                        </Link>
                    </div>

                    <div className={styles.titleSection}>
                        <div className={styles.progressContainer}>
                            <div className={`${styles.stepCircle} ${step >= 1 ? styles.stepActive : styles.stepInactive}`}>1</div>
                            <div className={styles.stepLine}>
                                <div className={styles.stepLineFill} style={{ width: step >= 2 ? '100%' : '0%' }} />
                            </div>
                            <div className={`${styles.stepCircle} ${step >= 2 ? styles.stepActive : styles.stepInactive}`}>2</div>
                        </div>

                        <h2 className={styles.title}>
                            {step === 1 ? "Create your account" : "Set your password"}
                        </h2>
                        <p style={{ color: "var(--text-muted)" }}>
                            Already have an account?{" "}
                            <Link href="/sign-in" className={styles.signInLink}>Sign in</Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {step === 1 ? (
                            <div className={styles.formGroup} key="step1">
                                <div style={{ marginBottom: "1.25rem" }}>
                                    <label className={styles.label} htmlFor="name">Full name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="John Doe"
                                        className={styles.input}
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className={styles.label} htmlFor="email">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        className={styles.input}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className={styles.formGroup} key="step2">
                                <label className={styles.label} htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className={styles.input}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <p className={styles.helperText}>Must be at least 8 characters</p>
                            </div>
                        )}

                        <div className={styles.buttonGroup}>
                            {step > 1 && (
                                <button
                                    type="button"
                                    className={styles.backBtn}
                                    onClick={() => setStep(step - 1)}
                                >
                                    Back
                                </button>
                            )}
                            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                                {isLoading ? <div className={styles.spinner} /> : (step < 2 ? "Continue" : "Create account")}
                            </button>
                        </div>
                    </form>

                    <div className={styles.divider}>
                        <div className={styles.dividerLine} />
                        <span className={styles.dividerText}>Or sign up with</span>
                    </div>

                    <div className={styles.socialGrid}>
                        <button type="button" className={styles.socialBtn}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Google
                        </button>
                        <button type="button" className={styles.socialBtn}>
                            <Github size={18} />
                            GitHub
                        </button>
                    </div>

                    <p className={styles.footerTerm}>
                        By creating an account, you agree to our{" "}
                        <Link href="#" style={{ color: "var(--primary)" }}>Terms of Service</Link> and{" "}
                        <Link href="#" style={{ color: "var(--primary)" }}>Privacy Policy</Link>
                    </p>
                </div>
            </div>

            {/* Right Panel - Visual */}
            <div className={styles.visualPanel}>
                <div className={styles.bgBlur1} />
                <div className={styles.bgBlur2} />

                <div className={styles.visualContent}>
                    <Link href="/" className={styles.visualBrand} style={{ color: "white", textDecoration: "none" }}>
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}>
                            <Home color="white" size={20} />
                        </div>
                        <span>LuxeServices</span>
                    </Link>

                    <h1 className={styles.visualHeading}>
                        Start your journey to <br /> effortless living
                    </h1>
                    <p className={styles.visualText}>
                        Join thousands of happy customers who have transformed their daily lives with our premium personal cook and shopper services.
                    </p>

                    <div className={styles.featureList}>
                        <div className={styles.featureItem}>
                            <div className={styles.iconBox}><ShieldCheck size={16} /></div>
                            <span>Verified, background-checked professionals</span>
                        </div>
                        <div className={styles.featureItem}>
                            <div className={styles.iconBox}><Clock size={16} /></div>
                            <span>Same-day booking available</span>
                        </div>
                        <div className={styles.featureItem}>
                            <div className={styles.iconBox}><ThumbsUp size={16} /></div>
                            <span>Satisfaction guaranteed</span>
                        </div>
                    </div>

                    <div className={styles.avatarGroup}>
                        <div className={styles.avatars}>
                            {/* Placeholder Avatars */}
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" className={styles.avatarImg} alt="" />
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" className={styles.avatarImg} alt="" />
                            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" className={styles.avatarImg} alt="" />
                            <div className={styles.avatarCount}>+500</div>
                        </div>
                        <span className={styles.joinText}>Join 500+ happy customers</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
