import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSeedling,
  faHeart,
  faTruckFast,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./AboutUs.module.css";

const VALUES = [
  {
    id: "natural",
    icon: faSeedling,
    title: "Carefully Selected",
    description:
      "We partner with trusted producers to bring you fresh nuts, seeds, grains, and wholesome snacks with honest ingredients.",
  },
  {
    id: "inclusive",
    icon: faHeart,
    title: "For Every Lifestyle",
    description:
      "Whether you follow a gluten-free, plant-based, or high-protein diet, we curate options that fit your everyday routine.",
  },
  {
    id: "delivery",
    icon: faTruckFast,
    title: "Fresh to Your Door",
    description:
      "Every order is packed with care to preserve flavor, crunch, and nutritional value from our shelves straight to your home.",
  },
];

const AboutUs = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.header}>
        <h2>About Snackia</h2>
        <p>Making everyday healthy eating simple, accessible, and delicious</p>
      </div>

      {/* Bloque principal: Historia + Métricas */}
      <div className={styles.storyCard}>
        <div className={styles.storyContent}>
          <span className={styles.badge}>
            <FontAwesomeIcon icon={faLeaf} /> Our Story
          </span>
          <h3>Wholesome food without the guesswork</h3>
          <p>
            Snackia started with a clear purpose: to make nutritious, minimally
            processed foods easy to find in one place. We believe eating well
            should never feel restrictive or complicated.
          </p>
          <p>
            From crunchy puffed rice crackers and creamy peanut butter to
            gluten-free treats and roasted nuts, every product in our catalog is
            chosen for its quality, taste, and nutritional balance.
          </p>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Selected quality</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNumber}>+50</span>
            <span className={styles.statLabel}>Healthy products</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNumber}>24-48h</span>
            <span className={styles.statLabel}>Fast dispatch</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNumber}>4.9★</span>
            <span className={styles.statLabel}>Customer rating</span>
          </div>
        </div>
      </div>

      {/* Grilla de 3 pilares / valores */}
      <div className={styles.valuesGrid}>
        {VALUES.map((item) => (
          <article key={item.id} className={styles.valueCard}>
            <div className={styles.iconBox}>
              <FontAwesomeIcon icon={item.icon} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      {/* Llamado a la acción hacia el catálogo */}
      <div className={styles.ctaBanner}>
        <div className={styles.ctaText}>
          <h3>Ready to stock up on healthy favorites?</h3>
          <p>Browse our full selection of natural snacks and pantry staples.</p>
        </div>
        <Link to="/offers" className={styles.ctaBtn}>
          Explore catalog
        </Link>
      </div>
    </section>
  );
};

export default AboutUs;
