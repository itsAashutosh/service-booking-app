"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.inner}`}>
                {/* Left: Logo */}
                <Link href="/" className={styles.logo}>
                    Luxe<span>Services</span>
                </Link>

                {/* Center: Navigation */}
                <div className={styles.centerNav}>
                    <Link href="/" className={styles.link}>Home</Link>
                    <Link href="/services" className={styles.link}>Services</Link>
                    <Link href="/book" className={styles.link}>Book Now</Link>
                </div>

                {/* Right: Auth Actions */}
                <div className={styles.authNav}>
                    <Link href="/sign-in" className={styles.signIn}>Sign In</Link>
                    <Link href="/get-started" className={styles.getStartedBtn}>
                        Get Started
                    </Link>
                </div>

                {/* Mobile placeholder */}
                <button className={styles.mobileMenu}>
                    <Menu size={24} />
                </button>
            </div>
        </nav>
    );
}
