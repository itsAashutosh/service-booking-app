import Link from 'next/link';
import styles from './CTASection.module.css';

export default function CTASection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.card}>
                    <h2 className={styles.title}>Not sure which service to choose?</h2>
                    <p className={styles.description}>
                        Let us help you find the perfect match. Book a free consultation and we’ll recommend the best services for your needs.
                    </p>
                    <Link href="/book" className={styles.button}>
                        Get Started
                    </Link>
                </div>
            </div>
        </section>
    );
}
