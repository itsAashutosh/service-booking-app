"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

import { Check, Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Utensils, ShoppingBag, Phone, Mail } from 'lucide-react';
import styles from './page.module.css';

function BookingForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState(serviceParam || "cook");
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    time: "",
    duration: "",
    guests: "",
    requirements: "",
  });

  // Update service type if URL param changes
  useEffect(() => {
    if (serviceParam) {
      setServiceType(serviceParam);
    }
  }, [serviceParam]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const timeSlots = [
    "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"
  ];

  if (submitted) {
    return (
      <div className={styles.successContainer}>
        <div className={styles.successIcon}>
          <Check size={48} />
        </div>
        <h2 className={styles.heroTitle}>Booking Confirmed!</h2>
        <p className={styles.heroText} style={{ marginBottom: "2rem" }}>
          Thank you for your booking, {formData.name}! We've sent a confirmation email to {formData.email}.
          Our team will match you with the perfect {serviceType === "cook" ? "chef" : "shopper"} and get in touch within 24 hours.
        </p>

        <div className={styles.summaryBox}>
          <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "1.25rem", marginBottom: "1rem" }}>Booking Summary</h3>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Service:</span>
            <span className={styles.summaryValue}>{serviceType === "cook" ? "Personal Cook" : "Personal Shopper"}</span>
          </div>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Date:</span>
            <span className={styles.summaryValue}>{date || "Not selected"}</span>
          </div>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Time:</span>
            <span className={styles.summaryValue}>{formData.time || "Not selected"}</span>
          </div>
          {formData.duration && (
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Duration:</span>
              <span className={styles.summaryValue}>{formData.duration}</span>
            </div>
          )}
        </div>

        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          style={{ width: "100%" }}
          onClick={() => { setSubmitted(false); setStep(1); }}
        >
          Book Another Service
        </button>
      </div>
    );
  }

  return (

    <div className={styles.contentWrapper}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.stepIndicator}>
            {[1, 2, 3].map((s) => (
              <div key={s} className={styles.stepItem}>
                <div className={`${styles.stepCircle} ${step >= s ? styles.stepActive : styles.stepInactive}`}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={`${styles.stepLine} ${step > s ? styles.stepLineActive : ''}`} />
                )}
              </div>
            ))}
          </div>
          <h2 className={styles.cardTitle}>
            {step === 1 && "Choose Your Service"}
            {step === 2 && "Select Date & Time"}
            {step === 3 && "Your Details"}
          </h2>
        </div>

        <div className={styles.cardContent}>
          <form onSubmit={handleSubmit}>
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className={styles.animFadeIn}>
                <div className={styles.serviceGrid}>
                  <div
                    className={`${styles.serviceCard} ${serviceType === "cook" ? styles.serviceCardActive : ''}`}
                    onClick={() => setServiceType("cook")}
                  >
                    <div className={styles.iconBox} style={{ color: "var(--primary)" }}>
                      <Utensils size={24} />
                    </div>
                    <h3 className={styles.serviceTitle}>Personal Cook</h3>
                    <p className={styles.serviceDesc}>Professional chefs for meals, parties, or detailed meal prep.</p>
                  </div>

                  <div
                    className={`${styles.serviceCard} ${serviceType === "shopper" ? styles.serviceCardActive : ''}`}
                    onClick={() => setServiceType("shopper")}
                  >
                    <div className={styles.iconBox} style={{ color: "var(--accent)" }}>
                      <ShoppingBag size={24} />
                    </div>
                    <h3 className={styles.serviceTitle}>Personal Shopper</h3>
                    <p className={styles.serviceDesc}>Dedicated shoppers for groceries, gifts, or running errands.</p>
                  </div>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  {serviceType === "cook" ? (
                    <div className={styles.animFadeIn}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Service Type</label>
                        <select className={styles.select} name="subService">
                          <option value="daily">Daily Meal Prep</option>
                          <option value="dinner-party">Dinner Party Chef</option>
                          <option value="cooking-class">Private Cooking Class</option>
                          <option value="special-diet">Special Diet Meals</option>
                        </select>
                      </div>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Number of People</label>
                        <input
                          type="number"
                          className={styles.input}
                          placeholder="e.g., 4"
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className={styles.animFadeIn}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Shopping Service Type</label>
                        <select className={styles.select} name="subService">
                          <option value="grocery">Grocery Shopping</option>
                          <option value="personal">Personal Shopping</option>
                          <option value="gift">Gift Concierge</option>
                          <option value="errand">Errand Running</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                <div className={styles.buttonRow}>
                  <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => setStep(2)}>
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className={styles.animFadeIn}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Select Date</label>
                  <div style={{ position: "relative" }}>
                    <input
                      type="date"
                      className={styles.input}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    <CalendarIcon size={20} style={{ position: "absolute", right: "1rem", top: "0.75rem", pointerEvents: "none", color: "var(--text-muted)" }} />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Select Time</label>
                  <div className={styles.timeGrid}>
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={`${styles.timeBtn} ${formData.time === time ? styles.timeBtnActive : ''}`}
                        onClick={() => setFormData(prev => ({ ...prev, time }))}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Duration</label>
                  <select
                    className={styles.select}
                    value={formData.duration}
                    onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                  >
                    <option value="" disabled>Select duration</option>
                    <option value="2-hours">2 Hours</option>
                    <option value="3-hours">3 Hours</option>
                    <option value="4-hours">4 Hours</option>
                    <option value="half-day">Half Day (5 Hours)</option>
                    <option value="full-day">Full Day (8 Hours)</option>
                  </select>
                </div>

                <div className={styles.buttonRow}>
                  <button type="button" className={`${styles.btn} ${styles.btnOutline}`} onClick={() => setStep(1)}>
                    Back
                  </button>
                  <button
                    type="button"
                    className={`${styles.btn} ${styles.btnPrimary}`}
                    onClick={() => setStep(3)}
                    disabled={!date || !formData.time}
                    style={{ opacity: (!date || !formData.time) ? 0.5 : 1 }}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <div className={styles.animFadeIn}>
                <div className={styles.grid2}>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={styles.input}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={styles.input}
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.grid2}>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={styles.input}
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="address">Address</label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      className={styles.input}
                      placeholder="123 Main St, City"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="requirements">Special Requirements (Optional)</label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    className={styles.input}
                    placeholder={serviceType === "cook"
                      ? "Dietary restrictions, cuisine preferences, allergies..."
                      : "Shopping list, specific stores, delivery instructions..."
                    }
                    style={{ minHeight: "100px", resize: "vertical" }}
                    value={formData.requirements}
                    onChange={handleInputChange}
                  />
                </div>

                <div className={styles.buttonRow}>
                  <button type="button" className={`${styles.btn} ${styles.btnOutline}`} onClick={() => setStep(2)}>
                    Back
                  </button>
                  <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      <div className={styles.sidebar}>
        <div className={styles.sidebarWidget}>
          <h3 className={styles.widgetTitle}>Booking Summary</h3>
          <div className={styles.summaryService}>
            <div className={styles.summaryIcon}>
              {serviceType === 'cook' ? <Utensils size={24} /> : <ShoppingBag size={24} />}
            </div>
            <div className={styles.summaryText}>
              <h4>{serviceType === 'cook' ? 'Personal Cook' : 'Personal Shopper'}</h4>
              <p>Service Type</p>
            </div>
          </div>
        </div>

        <div className={`${styles.sidebarWidget} ${styles.helpWidget}`}>
          <h3 className={styles.widgetTitle}>Need Help?</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.5' }}>
            Our customer support team is available 24/7 to assist you with your booking.
          </p>
          <div className={styles.contactRow}>
            <Phone size={18} className={styles.contactIcon} />
            <span>1-800-HOME-SRV</span>
          </div>
          <div className={styles.contactRow}>
            <Mail size={18} className={styles.contactIcon} />
            <span>support@homeserve.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <main className={styles.container}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>Book a Service</span>
          <h1 className={styles.heroTitle}>Schedule Your Service</h1>
          <p className={styles.heroText}>
            Complete the form below to book your personal cook or shopper. We'll match you with the perfect professional for your needs.
          </p>
        </div>
      </section>

      <section className={styles.formSection}>
        <Suspense fallback={
          <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
            <div style={{ width: 32, height: 32, border: "3px solid var(--primary)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
          </div>
        }>
          <BookingForm />
        </Suspense>
      </section>
    </main>
  );
}
