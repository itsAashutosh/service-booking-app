"use client";
import { useState } from 'react';
import styles from './BookingForm.module.css';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'personal-chef',
    date: '',
    time: '',
    requests: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your booking request has been received. We will contact you shortly to confirm.');
  };

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={styles.input}
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className={styles.group}>
          <label className={styles.label} htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className={styles.input}
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className={styles.group}>
          <label className={styles.label} htmlFor="service">Service Type</label>
          <select
            id="service"
            name="service"
            className={styles.select}
            value={formData.service}
            onChange={handleChange}
          >
            <option value="personal-chef">Personal Chef</option>
            <option value="personal-shopper">Personal Shopper</option>
            <option value="event-assistance">Event Assistance</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={styles.row}>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="date">Preferred Date</label>
            <input
              type="date"
              id="date"
              name="date"
              required
              className={styles.input}
              value={formData.date}
              onChange={handleChange}
            />
          </div>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="time">Preferred Time</label>
            <input
              type="time"
              id="time"
              name="time"
              required
              className={styles.input}
              value={formData.time}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={styles.group}>
          <label className={styles.label} htmlFor="requests">Special Requests / Notes</label>
          <textarea
            id="requests"
            name="requests"
            className={styles.textarea}
            value={formData.requests}
            onChange={handleChange}
            placeholder="Tell us about your preferences (e.g., dietary restrictions, clothing styles...)"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Submit Request
        </button>
      </form>
    </div>
  );
}
