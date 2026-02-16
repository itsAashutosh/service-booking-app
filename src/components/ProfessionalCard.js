import { Star } from 'lucide-react';
import Link from 'next/link';
import styles from './ProfessionalCard.module.css';

export default function ProfessionalCard({
    name, role, rating, reviews, hourlyRate, imageSrc, badge
}) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={imageSrc} alt={name} className={styles.image} />
                {badge && <span className={styles.badge}>{badge}</span>}
            </div>
            <div className={styles.content}>
                <h3 className={styles.name}>{name}</h3>
                <span className={styles.role}>{role}</span>

                <div className={styles.stats}>
                    <div className={styles.rating}>
                        <Star size={16} fill="#fbbf24" color="#fbbf24" style={{ marginTop: -2 }} />
                        <span>{rating}</span>
                        <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>({reviews})</span>
                    </div>
                    <div className={styles.rate}>{hourlyRate}</div>
                </div>

                <Link href="/book" style={{ textDecoration: 'none' }}>
                    <button className={styles.bookBtn}>Book Now</button>
                </Link>
            </div>
        </div>
    );
}
