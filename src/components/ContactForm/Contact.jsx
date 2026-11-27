import { useState, useEffect, useRef } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./Contact.module.css";

const MAX_MESSAGE_CHARS = 500;

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [message]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    try {
      await addDoc(collection(db, "messages"), {
        name: trimmedName,
        email: trimmedEmail,
        subject,
        message: trimmedMessage,
        read: false,
        createdAt: serverTimestamp(),
      });

      setName("");
      setEmail("");
      setSubject("General inquiry");
      setMessage("");
      toast.success(
        "Message sent! We will get back to you as soon as possible.",
      );
    } catch (error) {
      console.error("Error sending contact message:", error);
      toast.error("Could not send your message. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={styles.contactSection}>
      <div className={styles.header}>
        <h2>Contact Us</h2>
        <p>Have a question about our products or your order? Write to us</p>
      </div>

      <div className={styles.contactGrid}>
        <aside className={styles.infoCard}>
          <h3>Store Information</h3>
          <p className={styles.infoSubtitle}>
            Reach out through any of these channels or send us a direct message
            using the form.
          </p>

          <ul className={styles.infoList}>
            <li className={styles.infoItem}>
              <div className={styles.iconBox}>
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div>
                <span className={styles.infoLabel}>Email</span>
                <p className={styles.infoValue}>contact@snackia.com</p>
              </div>
            </li>

            <li className={styles.infoItem}>
              <div className={styles.iconBox}>
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <div>
                <span className={styles.infoLabel}>Phone / WhatsApp</span>
                <p className={styles.infoValue}>+54 11 4567-8900</p>
              </div>
            </li>

            <li className={styles.infoItem}>
              <div className={styles.iconBox}>
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <div>
                <span className={styles.infoLabel}>Location</span>
                <p className={styles.infoValue}>Buenos Aires, Argentina</p>
              </div>
            </li>

            <li className={styles.infoItem}>
              <div className={styles.iconBox}>
                <FontAwesomeIcon icon={faClock} />
              </div>
              <div>
                <span className={styles.infoLabel}>Business Hours</span>
                <p className={styles.infoValue}>Mon - Sat: 9:00 AM - 7:00 PM</p>
              </div>
            </li>
          </ul>
        </aside>

        <div className={styles.formContainer}>
          <h3>Send us a message</h3>
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.formRow}>
              <div className={styles.fieldGroup}>
                <label htmlFor="contact-name">Full name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Camila López"
                  maxLength={60}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camila@example.com"
                  maxLength={80}
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-subject">Subject</label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="General inquiry">General inquiry</option>
                <option value="Order status">Order status</option>
                <option value="Product availability">
                  Product availability
                </option>
                <option value="Wholesale">Wholesale / Bulk orders</option>
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                ref={textareaRef}
                id="contact-message"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                maxLength={MAX_MESSAGE_CHARS}
              />
              <span
                className={`${styles.wordCounter} ${
                  message.length >= MAX_MESSAGE_CHARS
                    ? styles.wordCounterLimit
                    : ""
                }`}
              >
                {message.length} / {MAX_MESSAGE_CHARS} characters
              </span>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
