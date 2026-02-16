import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: "Careers | LuxeServices",
    description: "Join our team of dedicated professionals.",
};

export default function CareersPage() {
    const positions = [
        {
            title: "Senior Full Stack Engineer",
            department: "Engineering",
            location: "Remote",
            type: "Full-time"
        },
        {
            title: "Customer Experience Manager",
            department: "Support",
            location: "New York, NY",
            type: "Full-time"
        },
        {
            title: "Chef Recruitment Specialist",
            department: "Operations",
            location: "Los Angeles, CA",
            type: "Full-time"
        },
        {
            title: "Product Designer",
            department: "Design",
            location: "Remote",
            type: "Contract"
        }
    ];

    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className={styles.heroTitle}>Join Our Team</h1>
                    <p className={styles.heroText}>
                        We are always looking for passionate individuals who share our vision of delivering exceptional home service experiences.
                    </p>
                </div>
            </div>

            <section className={styles.introSection}>
                <div className="container">
                    <h2 className={styles.introTitle}>Why Work With Us?</h2>
                    <p className={styles.introText}>
                        At LuxeServices, we value innovation, integrity, and a customer-first mindset. We offer competitive salaries, flexible work arrangements, and the opportunity to shape the future of the gig economy for premium services.
                    </p>
                </div>
            </section>

            <section className={styles.positionsSection}>
                <div className="container">
                    <h2 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2rem", fontFamily: "var(--font-playfair)", color: "var(--primary)" }}>Open Positions</h2>

                    <div className={styles.positionGrid}>
                        {positions.map((pos, index) => (
                            <div key={index} className={styles.positionCard}>
                                <div className={styles.positionMeta}>
                                    <h3>{pos.title}</h3>
                                    <div className={styles.positionDetails}>
                                        <span>{pos.department}</span>
                                        <span>•</span>
                                        <span>{pos.location}</span>
                                        <span>•</span>
                                        <span>{pos.type}</span>
                                    </div>
                                </div>
                                <Link href="#" style={{ textDecoration: 'none', width: 'auto' }}>
                                    <div className={styles.applyBtn}>Apply Now</div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
