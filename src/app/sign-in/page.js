"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChefHat, Github } from 'lucide-react'; // Using Lucide icons to match project
import styles from './page.module.css';

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            alert("Sign in simulation complete!");
        }, 1500);
    };

    return (
        <main className={styles.container}>
            {/* Left Panel - Hero */}
            <div className={styles.leftPanel}>
                <div className={styles.gradientBg} />
                {/* Decorative Gradients */}
                <div className={styles.decorativeCircle1} />
                <div className={styles.decorativeCircle2} />

                <div className={styles.leftContent}>
                    <Link href="/" className={styles.brandLink}>
                        <div className={styles.iconCircle}>
                            <Home color="white" size={20} />
                        </div>
                        <span>LuxeServices</span>
                    </Link>

                    <h1 className={styles.heading}>
                        Welcome back to <br /> premium home services
                    </h1>
                    <p className={styles.subtext}>
                        Sign in to manage your bookings, track your personal cooks and shoppers, and enjoy seamless service.
                    </p>

                    <div className={styles.testimonial}>
                        <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                            alt="Customer"
                            className={styles.avatar}
                        />
                        <div>
                            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.9)", marginBottom: "0.25rem" }}>
                                &ldquo;LuxeServices has completely transformed my daily routine. The convenience is unmatched!&rdquo;
                            </p>
                            <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>Sarah M., Premium Member</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className={styles.rightPanel}>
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

                    <div className={styles.formHeader}>
                        <h2 className={styles.formTitle}>Sign in</h2>
                        <p style={{ color: "var(--text-muted)" }}>
                            Don&apos;t have an account?{" "}
                            <Link href="/book" className={styles.signupLink}>Get started</Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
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

                        <div className={styles.formGroup}>
                            <div className={styles.row} style={{ marginBottom: "0.5rem" }}>
                                <label className={styles.label} htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
                                <Link href="#" className={styles.forgotPass}>Forgot password?</Link>
                            </div>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className={styles.input}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                            {isLoading ? <div className={styles.spinner} /> : "Sign in"}
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <div className={styles.dividerLine} />
                        <span className={styles.dividerText}>Or continue with</span>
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

                    <p className={styles.footerText}>
                        By signing in, you agree to our <Link href="#" style={{ color: "var(--primary)" }}>Terms of Service</Link> and <Link href="#" style={{ color: "var(--primary)" }}>Privacy Policy</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
