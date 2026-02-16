import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import { ChefHat, ShoppingBag, Star } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: "Personal Chef",
      description: "Enjoy gourmet meals prepared in your own kitchen. Our chefs specialize in various cuisines and dietary requirements, ensuring a delightful dining experience.",
      price: "From $150",
      imageSrc: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80"
    },
    {
      title: "Personal Shopper",
      description: "Let our fashion and lifestyle experts curate your wardrobe or handle your grocery runs. We save you time while ensuring you get the best quality.",
      price: "From $80",
      imageSrc: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: "Event Assistance",
      description: "Hosting a party? We provide skilled staff to help with serving, bartending, and cleanup, allowing you to be the perfect host without the stress.",
      price: "From $200",
      imageSrc: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
    }
  ];

  return (
    <main>
      <Hero />

      <section id="services" className="section-padding">
        <div className="container">
          <div className="text-center" style={{ marginBottom: "4rem" }}>
            <h2 className="heading-lg" style={{ marginBottom: "1rem" }}>What We Offer</h2>
            <p style={{ maxWidth: "600px", margin: "0 auto" }}>Tailored to meet your exacting standards. Choose from our range of specialized personal assistance services.</p>
          </div>

          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "var(--surface-alt)" }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: "3rem" }}>
            <h2>Why Choose LuxeServices?</h2>
          </div>

          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
            <div className="text-center">
              <div style={{ width: 60, height: 60, background: "var(--accent)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "white" }}>
                <ChefHat size={30} />
              </div>
              <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Expert Professionals</h3>
              <p>Every professional is vetted, background-checked, and highly skilled in their craft.</p>
            </div>
            <div className="text-center">
              <div style={{ width: 60, height: 60, background: "var(--accent)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "white" }}>
                <Star size={30} />
              </div>
              <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Premium Experience</h3>
              <p>We focus on details that matter. From presentation to punctuality, expect the best.</p>
            </div>
            <div className="text-center">
              <div style={{ width: 60, height: 60, background: "var(--accent)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "white" }}>
                <ShoppingBag size={30} />
              </div>
              <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Tailored to You</h3>
              <p>Customized service plans that fit your lifestyle and specific requirements.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
