import styles from './page.module.css';

export const metadata = {
    title: "Privacy Policy | LuxeServices",
    description: "Our commitment to protecting your personal information.",
};

export default function PrivacyPage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <div className={styles.container}>
                <h1 className={styles.title}>Privacy Policy</h1>
                <span className={styles.lastUpdated}>Last Updated: October 24, 2024</span>

                <div className={styles.content}>
                    <section className={styles.section}>
                        <h2 className={styles.heading}>1. Introduction</h2>
                        <p className={styles.paragraph}>
                            Welcome to LuxeServices. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.heading}>2. Data We Collect</h2>
                        <p className={styles.paragraph}>
                            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                        </p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                            <li className={styles.listItem}><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                            <li className={styles.listItem}><strong>Financial Data</strong> includes bank account and payment card details (processed securely by our third-party payment providers).</li>
                            <li className={styles.listItem}><strong>Transaction Data</strong> includes details about payments to and from you and other details of services you have purchased from us.</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.heading}>3. How We Use Your Data</h2>
                        <p className={styles.paragraph}>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                        </p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                            <li className={styles.listItem}>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                            <li className={styles.listItem}>Where we need to comply with a legal or regulatory obligation.</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.heading}>4. Data Security</h2>
                        <p className={styles.paragraph}>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.heading}>5. Contact Details</h2>
                        <p className={styles.paragraph}>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:privacy@luxeservices.com" className={styles.link}>privacy@luxeservices.com</a>.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}
