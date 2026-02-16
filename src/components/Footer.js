import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <h3>LuxeServices</h3>
                        <p>Premium personal assistance for your lifestyle needs. We provide verified and professional cooks and personal shoppers.</p>
                    </div>

                    <div className={styles.column}>
                        <h4>Services</h4>
                        <ul>
                            <li><Link href="#">Personal Chef</Link></li>
                            <li><Link href="#">Party Catering</Link></li>
                            <li><Link href="#">Grocery Shopping</Link></li>
                            <li><Link href="#">Wardrobe Consulting</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Company</h4>
                        <ul>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} LuxeServices. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
