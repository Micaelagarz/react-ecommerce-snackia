import styles from "./Nav.module.css";
import { NavLink } from "react-router-dom";
import CategoriesMenu from "../CategoriesMenu/CategoriesMenu";
import Container from "../Container";

const Nav = () => {
  const getLinkClass = ({ isActive }) =>
    isActive ? `${styles.itemNav} ${styles.active}` : styles.itemNav;

  return (
    <Container>
      <nav className={`container ${styles.headerBottom}`}>
        <ul className={styles.navHeader}>
          <CategoriesMenu />
          <li>
            {/* "end" es clave en Home para que no quede activo en /offers, /reviews, etc. */}
            <NavLink to="/" end className={getLinkClass}>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/offers" className={getLinkClass}>
              <span>Offers</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/reviews" className={getLinkClass}>
              <span>Reviews</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={getLinkClass}>
              <span>Contact us</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about-us" className={getLinkClass}>
              <span>About us</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </Container>
  );
};

export default Nav;