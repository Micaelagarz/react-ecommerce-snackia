import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSeedling,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./Header.module.css";
import SearchBar from "../SearchBar/SearchBar";
import CartWidget from "../Cart/CartWidget";
import UserMenu from "../UserMenu/UserMenu";
import Nav from "./Nav";
import Container from "../Container";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header>
      <Container>
        <div className={styles.headerTop}>
          <Link to="/" className={styles.logo}>
            <FontAwesomeIcon icon={faSeedling} />
            <h2 className={styles.logoText}>Snackia</h2>
          </Link>

          <SearchBar />

          <div className={styles.userActions}>
            <UserMenu />
            <CartWidget />
            <button
              type="button"
              className={styles.menuOpenButton}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
            </button>
          </div>

          <Nav isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        </div>
      </Container>
    </header>
  );
}

export default Header;