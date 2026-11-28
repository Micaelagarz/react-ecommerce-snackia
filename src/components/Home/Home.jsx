import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faPlane,
  faBasketShopping,
  faComment,
} from "@fortawesome/free-solid-svg-icons";
import Hero from "../Hero/Hero";
import Container from "../Container";
import Highlights from "../Highlights/Highlights";
import styles from "./Home.module.css";

const features = [
  {
    icon: faLeaf,
    title: "Natural products",
    description: "Pure foods, free from additives and preservatives.",
  },
  {
    icon: faPlane,
    title: "Free shipping",
    description: "Enjoy free shipping on orders over $30.",
  },
  {
    icon: faBasketShopping,
    title: "Easy & secure shopping.",
    description: "Order online in minutes. Multiple payment options available.",
  },
  {
    icon: faComment,
    title: "Personalized Guidance",
    description:
      "Find the right products for your goals and healthy lifestyle.",
  },
];

const Home = () => {
  const [isInView, setIsInView] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const featuresRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let timer;
    if (document.documentElement.scrollHeight <= window.innerHeight + 20) {
      timer = setTimeout(() => setHasScrolled(true), 400);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const currentSection = featuresRef.current;
    if (!currentSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );

    observer.observe(currentSection);

    return () => observer.disconnect();
  }, []);

  const isFeaturesVisible = isInView && hasScrolled;

  return (
    <div className={styles.homeContainer}>
      <Hero />

      <section ref={featuresRef} className={styles.featuresSection}>
        <Container>
          <div
            className={`${styles.featuresGrid} ${
              isFeaturesVisible ? styles.visible : ""
            }`}
          >
            {features.map((item) => (
              <article key={item.title} className={styles.featureCard}>
                <div className={styles.iconWrapper}>
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <div className={styles.featureText}>
                  <h3 className={styles.featureTitle}>{item.title}</h3>
                  <p className={styles.featureDescription}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Highlights />
    </div>
  );
};

export default Home;
