import { Mail, Phone, MapPin } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
    title: "Contact Us | LuxeServices",
    description: "Get in touch with our team for inquiries and support.",
};

export default function ContactPage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <div className={styles.hero}>
                <div className="container">
                    <h1 className={styles.heroTitle}>Get in Touch</h1>
                    <p className={styles.heroText}>
                        Have a question about our services or need assistance? Our support team is here to help you every step of the way.
                    </p>
                </div>
            </div>

            <section className={styles.section}>
                <div className="container">
                    <div className={styles.splitLayout}>
                        {/* Contact Form */}
                        <div className={styles.formCard}>
                            <h2 className={styles.header}>Send us a Message</h2>
                            <form>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Full Name</label>
                                    <input type="text" className={styles.input} placeholder="John Doe" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Email Address</label>
                                    <input type="email" className={styles.input} placeholder="john@example.com" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Subject</label>
                                    <select className={styles.input} style={{ appearance: 'auto' }}>
                                        <option>General Inquiry</option>
                                        <option>Support Request</option>
                                        <option>Partnership</option>
                                        <option>Press</option>
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Message</label>
                                    <textarea className={styles.textarea} placeholder="How can we help you today?"></textarea>
                                </div>
                                <button type="button" className={styles.submitBtn}>Send Message</button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className={styles.infoWrapper}>
                            <div className={styles.infoCard}>
                                <div className={styles.infoItem}>
                                    <h3 className={styles.infoTitle}>
                                        <MapPin size={20} color="var(--accent)" />
                                        Office Location
                                    </h3>
                                    <p className={styles.infoText}>
                                        123 Luxury Lane, Suite 400<br />
                                        Beverly Hills, CA 90210
                                    </p>
                                </div>

                                <div className={styles.infoItem}>
                                    <h3 className={styles.infoTitle}>
                                        <Mail size={20} color="var(--accent)" />
                                        Email Us
                                    </h3>
                                    <p className={styles.infoText}>
                                        support@luxeservices.com<br />
                                        partnerships@luxeservices.com
                                    </p>
                                </div>

                                <div className={styles.infoItem}>
                                    <h3 className={styles.infoTitle}>
                                        <Phone size={20} color="var(--accent)" />
                                        Call Us
                                    </h3>
                                    <p className={styles.infoText}>
                                        +1 (800) 555-0199<br />
                                        Mon-Fri, 9am - 6pm PST
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
