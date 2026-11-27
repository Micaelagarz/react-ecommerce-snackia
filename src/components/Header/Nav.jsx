import styles from "./Nav.module.css";
import { NavLink } from "react-router-dom";
import CategoriesMenu from "../CategoriesMenu/CategoriesMenu";
import Container from "../Container";

const Nav = ({ isOpen, onClose }) => {
  const getLinkClass = ({ isActive }) =>
    isActive ? `${styles.itemNav} ${styles.active}` : styles.itemNav;

  return (
    <Container>
      <nav
        className={`container ${styles.headerBottom} ${
          isOpen ? styles.open : ""
        }`}
      >
        <ul className={styles.navHeader}>
          <CategoriesMenu />
          <li>
            <NavLink to="/" end className={getLinkClass} onClick={onClose}>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/offers" className={getLinkClass} onClick={onClose}>
              <span>Offers</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/reviews" className={getLinkClass} onClick={onClose}>
              <span>Reviews</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={getLinkClass} onClick={onClose}>
              <span>Contact us</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/aboutus" className={getLinkClass} onClick={onClose}>
              <span>About us</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </Container>
  );
};

export default Nav;