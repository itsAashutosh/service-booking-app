import Link from 'next/link';
import { Clock, Check, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                {/* Left Column: Content */}
                <div className={styles.content}>
                    <div className={styles.badge}>
                        <span className={styles.dot}></span>
                        Premium Home Services
                    </div>

                    <h1 className={styles.title}>
                        Your Personal <br />
                        <span className={styles.titleAccent}>Chef & Shopper</span>
                        At Your Service
                    </h1>

                    <p className={styles.subtitle}>
                        Experience the luxury of having professional cooks prepare gourmet meals and dedicated personal shoppers handle your errands – all from the comfort of your home.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/book" className={styles.btnPrimary}>
                            Book a Service
                        </Link>
                        <Link href="/services" className={styles.btnOutline}>
                            Explore Services
                        </Link>
                    </div>

                    <div className={styles.socialProof}>
                        <div className={styles.avatars}>
                            {/* Placeholder Avatars - in a real app these would be Next/Images */}
                            <img src="https://i.pravatar.cc/100?img=1" alt="User 1" className={styles.avatar} />
                            <img src="https://i.pravatar.cc/100?img=5" alt="User 2" className={styles.avatar} />
                            <img src="https://i.pravatar.cc/100?img=8" alt="User 3" className={styles.avatar} />
                            <img src="https://i.pravatar.cc/100?img=9" alt="User 4" className={styles.avatar} />
                        </div>
                        <div className={styles.rating}>
                            <div className={styles.stars}>
                                <Star size={16} fill="#FBBF24" strokeWidth={0} />
                                <Star size={16} fill="#FBBF24" strokeWidth={0} />
                                <Star size={16} fill="#FBBF24" strokeWidth={0} />
                                <Star size={16} fill="#FBBF24" strokeWidth={0} />
                                <Star size={16} fill="#FBBF24" strokeWidth={0} />
                            </div>
                            <span className={styles.reviewText}>500+ happy customers</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Visuals */}
                <div className={styles.imageWrapper}>
                    <img
                        src="/hero-cooking.png"
                        alt="Couple cooking together"
                        className={styles.heroImage}
                    />

                    {/* Floating Card 1: Same Day */}
                    <div className={`${styles.cardFloating} ${styles.cardTopRight}`}>
                        <div className={`${styles.iconCircle} ${styles.iconRed}`}>
                            <Clock size={20} />
                        </div>
                        <div className={styles.cardText}>
                            <h4>Same Day</h4>
                            <p>Quick booking</p>
                        </div>
                    </div>

                    {/* Floating Card 2: Verified Pros */}
                    <div className={`${styles.cardFloating} ${styles.cardBottomLeft}`}>
                        <div className={`${styles.iconCircle} ${styles.iconGreen}`}>
                            <Check size={20} />
                        </div>
                        <div className={styles.cardText}>
                            <h4>Verified Pros</h4>
                            <p>Background checked</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
