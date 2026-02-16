import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: "About Us | LuxeServices",
    description: "Learn about our mission to redefine home luxury.",
};

export default function AboutPage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className={styles.heroTitle}>Redefining Home Luxury</h1>
                    <p className={styles.heroText}>
                        We bridge the gap between busy lifestyles and the desire for exceptional home experiences, giving you back your most valuable asset: time.
                    </p>
                </div>
            </div>

            {/* Stats Strip */}
            <div className={styles.statsSection}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>500+</span>
                            <span className={styles.statLabel}>Happy Clients</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>150+</span>
                            <span className={styles.statLabel}>Verified Pros</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>25+</span>
                            <span className={styles.statLabel}>Cities Covered</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>4.9</span>
                            <span className={styles.statLabel}>Average Rating</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Split Story Section */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.splitSection}>
                        <div className={styles.splitContent}>
                            <span style={{ color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '1rem' }}>Our Story</span>
                            <h2 className={styles.sectionTitle}>Built on Excellence</h2>
                            <p className={styles.storyText}>
                                Founded in 2024, LuxeServices began with a simple observation: finding reliable, high-quality help for your home was harder than it should be. You shouldn't have to compromise between convenience and quality.
                            </p>
                            <p className={styles.storyText}>
                                Today, we are the premier platform for discerning homeowners who demand the best. From Michelin-star trained chefs to personal shoppers with an eye for detail, we meticulously vet every professional to ensure they meet our rigorous standards of widespread excellence.
                            </p>
                        </div>
                        <div className={styles.splitImageWrapper}>
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                                alt="Luxury home interior"
                                className={styles.splitImage}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={styles.section} style={{ backgroundColor: 'var(--surface-alt)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}>
                        <h2 className={styles.sectionTitle}>Our Core Values</h2>
                        <p style={{ color: 'var(--text-muted)' }}>The principles that guide every interaction and service we provide.</p>
                    </div>

                    <div className={styles.valuesGrid}>
                        <div className={styles.valueCard}>
                            <h3 className={styles.valueTitle}>Excellence</h3>
                            <p className={styles.valueText}>We settle for nothing less than the best. Quality is non-negotiable in every service we deliver.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <h3 className={styles.valueTitle}>Trust</h3>
                            <p className={styles.valueText}>Your home is your sanctuary. We prioritize rigorous background checks and complete transparency.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <h3 className={styles.valueTitle}>Personalization</h3>
                            <p className={styles.valueText}>No two homes are alike. We tailor every experience to your unique preferences and lifestyle.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2 className={styles.ctaTitle}>Ready to upgrade your lifestyle?</h2>
                    <Link href="/book" className={styles.ctaBtn}>
                        Book a Service
                    </Link>
                </div>
            </section>
        </main>
    );
}
