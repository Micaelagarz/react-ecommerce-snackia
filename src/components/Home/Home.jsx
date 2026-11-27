import Hero from "../Hero/Hero";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <Hero />
      <section className={styles.offersSection}>
        <div className={styles.offersGrid}></div>
      </section>
    </div>
  );
};

export default Home;
