import styles from "./CategoriesMenu.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = [
  { id: "nutsAndSeeds", label: "Nuts y seeds" },
  { id: "glutenFreeSnacks", label: "Gluten-free snacks" },
  { id: "spreads", label: "Spreads" },
  { id: "oils", label: "Oils" },
  { id: "wholeFoods", label: "Whole foods" },
  { id: "grainsAndCereals", label: "Grains and cereals" },
  { id: "organicProducts", label: "Organic products" },
  { id: "infusions", label: "Infusions" },
];

const CategoriesMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    if (window.innerWidth > 900) setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth > 900) setIsOpen(false);
  };

  const handleTriggerClick = () => {
    if (window.innerWidth <= 900) {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <div
      className={styles.CategoriesMenu}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.trigger} onClick={handleTriggerClick}>
        <span className={styles.categoryTitle}>Categories</span>
        <FontAwesomeIcon
          icon={faAngleDown}
          className={`${styles.iconAngle} ${isOpen ? styles.rotate : ""}`}
        />
      </div>

      {/* Fondo oscuro solo en móvil/tablet al abrir el panel lateral */}
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className={`${styles.dropDownWrapper} ${isOpen ? styles.open : ""}`}>
        <div className={styles.dropDownClip}>
          <ul className={`${styles.dropDownList} ${isOpen ? styles.open : ""}`}>
            <li className={styles.mobileDrawerHeader}>
              <span>Categories</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close categories"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </li>

            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/category/${category.id}`}
                  className={styles.category}
                  onClick={() => setIsOpen(false)}
                >
                  <span>{category.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CategoriesMenu;
