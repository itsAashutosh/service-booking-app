import styles from './CategoryCard.module.css';

export default function CategoryCard({ icon: Icon, title, description, price }) {
    return (
        <div className={styles.card}>
            <div className={styles.iconWrapper}>
                <Icon size={28} />
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <div className={styles.footer}>From {price}</div>
        </div>
    );
}
