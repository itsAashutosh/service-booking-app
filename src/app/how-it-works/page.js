import styles from './page.module.css';

export const metadata = {
    title: "How It Works | LuxeServices",
    description: "Our simple 4-step process to premium service.",
};

export default function HowItWorks() {
    const steps = [
        {
            num: 1,
            title: "Explore Services",
            desc: "Browse our curated list of professional services tailored for your lifestyle needs."
        },
        {
            num: 2,
            title: "Book a Consultation",
            desc: "Fill out our simple booking form with your preferences, dates, and specific requirements."
        },
        {
            num: 3,
            title: "We Confirm Details",
            desc: "Our concierge team reviews your request and contacts you within 2 hours to finalize arrangements."
        },
        {
            num: 4,
            title: "Enjoy the Service",
            desc: "Relax as our vetted professionals handle everything with the utmost care and discretion."
        }
    ];

    return (
        <main>
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.intro}>
                        <h1 className="heading-lg" style={{ marginBottom: "1rem" }}>Seamless & Simple</h1>
                        <p>From request to realization, our process is designed to be effortless for you.</p>
                    </div>

                    <div className={styles.timeline}>
                        {steps.map((step) => (
                            <div key={step.num} className={styles.step}>
                                <div className={styles.marker}>{step.num}</div>
                                <div className={styles.content}>
                                    <h3 className={styles.stepTitle}>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
