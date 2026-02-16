import Link from 'next/link';
import Image from 'next/image';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ title, description, price, imageSrc, ctaLink = "/book" }) {
    return (
        <div className={styles.card}>
            <div className={styles.image}>
                {/* Using simple div/img for now to avoid next/image domain config issues with arbitrary URLs in this example. 
             In production, we would configure next.config.js */}
                <img src={imageSrc} alt={title} />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <span className={styles.price}>
                    {price} <span>/ session</span>
                </span>
                <Link href={ctaLink} className="btn btn-outline" style={{ width: '100%' }}>
                    Book Now
                </Link>
            </div>
        </div>
    );
}
