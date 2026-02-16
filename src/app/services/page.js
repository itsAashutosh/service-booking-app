import CategoryCard from '@/components/CategoryCard';
import ProfessionalCard from '@/components/ProfessionalCard';
import CTASection from '@/components/CTASection';
import { ChefHat, ShoppingBag, Utensils, Gift } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
    title: "Our Services | LuxeServices",
    description: "Browse our premium selection of personal services and professionals.",
};

export default function ServicesPage() {
    const categories = [
        {
            icon: ChefHat,
            title: "Daily Meal Prep",
            description: "Healthy, home-cooked meals prepared for your entire week.",
            price: "$150/visit"
        },
        {
            icon: Utensils,
            title: "Dinner Party Chef",
            description: "Impress your guests with gourmet cuisine in your own home.",
            price: "$250/event"
        },
        {
            icon: ShoppingBag,
            title: "Personal Shopping",
            description: "Clothing, accessories, and lifestyle items curated for you.",
            price: "$50/hr"
        },
        {
            icon: Gift,
            title: "Gift Concierge",
            description: "Perfect gifts for any occasion, wrapped and delivered.",
            price: "$45/hr"
        }
    ];

    const cooks = [
        {
            name: "Chef Maria Santos",
            role: "Mediterranean & Italian Specialist",
            rating: 4.9,
            reviews: 127,
            hourlyRate: "$45/hr",
            imageSrc: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Top Rated"
        },
        {
            name: "Chef Anna Petrova",
            role: "French & Pastry Chef",
            rating: 5.0,
            reviews: 156,
            hourlyRate: "$60/hr",
            imageSrc: "https://images.unsplash.com/photo-1544435216-1c2dbf11e6cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Premium"
        },
        {
            name: "Chef James Wilson",
            role: "Modern American Cuisine",
            rating: 4.8,
            reviews: 92,
            hourlyRate: "$50/hr",
            imageSrc: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Popular"
        },
        {
            name: "Chef Kenji Sato",
            role: "Sushi & Japanese Fusion",
            rating: 4.9,
            reviews: 110,
            hourlyRate: "$70/hr",
            imageSrc: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Elite"
        }
    ];

    const shoppers = [
        {
            name: "David Kim",
            role: "Sartorial Consultant",
            rating: 4.8,
            reviews: 98,
            hourlyRate: "$50/hr",
            imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Popular"
        },
        {
            name: "Marcus Johnson",
            role: "Grocery & Errand Specialist",
            rating: 4.7,
            reviews: 84,
            hourlyRate: "$30/hr",
            imageSrc: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "New"
        },
        {
            name: "Sarah Jenkins",
            role: "Home Decor Shopper",
            rating: 4.9,
            reviews: 145,
            hourlyRate: "$40/hr",
            imageSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Top Rated"
        },
        {
            name: "Emily Chen",
            role: "Gift Concierge",
            rating: 4.8,
            reviews: 76,
            hourlyRate: "$35/hr",
            imageSrc: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            badge: "Verified"
        }
    ];

    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            {/* Header */}
            <div className={styles.heroSection}>
                <div className="container">
                    <h1 className={styles.heroTitle}>Exceptional Services</h1>
                    <p className={styles.heroSubtitle}>Curated experiences delivered by top-tier professionals.</p>
                </div>
            </div>

            {/* Service Categories Section - Surface Alt Background */}
            <section className={`${styles.section} ${styles.sectionAlt}`}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.eyebrow}>Browse Categories</span>
                        <h2 className={styles.sectionTitle}>Service Categories</h2>
                    </div>

                    <div className={styles.grid}>
                        {categories.map((cat, index) => (
                            <div key={index}>
                                <CategoryCard {...cat} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Cooks Section - White Background */}
            <section className={`${styles.section} ${styles.sectionSurface}`}>
                <div className="container">
                    <div className={styles.sectionHeaderStart}>
                        <h2 className={styles.sectionTitle}>Featured Cooks</h2>
                        <p className={styles.sectionDescription}>Expert chefs ready to create culinary masterpieces in your kitchen.</p>
                    </div>

                    <div className={styles.grid}>
                        {cooks.map((pro, index) => (
                            <ProfessionalCard key={index} {...pro} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Shoppers Section - Surface Alt Background */}
            <section className={`${styles.section} ${styles.sectionAlt}`}>
                <div className="container">
                    <div className={styles.sectionHeaderStart}>
                        <h2 className={styles.sectionTitle}>Featured Shoppers</h2>
                        <p className={styles.sectionDescription}>Dedicated assistants to handle your shopping and errands with care.</p>
                    </div>

                    <div className={styles.grid}>
                        {shoppers.map((pro, index) => (
                            <ProfessionalCard key={index} {...pro} />
                        ))}
                    </div>
                </div>
            </section>

            <CTASection />
        </main>
    );
}
