import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Profile.module.css";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("account");

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Error while logging out", error);
    }
  };

  return (
    <div className={`${styles.profileLayout} container`}>
      {/* Menú lateral izquierdo */}
      <aside className={styles.sidebar}>
        <h3 className={styles.sidebarTitle}>My Account</h3>
        <hr className={styles.divider} />

        <nav className={styles.sidebarNav}>
          <button
            type="button"
            className={`${styles.navItem} ${
              activeTab === "account" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("account")}
          >
            Account details
          </button>

          <button
            type="button"
            className={`${styles.navItem} ${
              activeTab === "orders" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("orders")}
          >
            My orders
          </button>

          <Link to="/favorites" className={styles.navItem}>
            Favorites
          </Link>

          {user?.role === "admin" && (
            <Link to="/management" className={styles.navItem}>
              Management
            </Link>
          )}
        </nav>

        <hr className={styles.divider} />

        <button
          type="button"
          className={styles.logoutBtn}
          onClick={handleLogout}
        >
          Log out
        </button>
      </aside>

      <section className={styles.contentPanel}>
        {activeTab === "account" && (
          <>
            <h2>My profile</h2>
            <hr className={styles.divider} />
            <div className={styles.infoSection}>
              <p className={styles.welcome}>
                Hello again, <span>{user?.email}</span>!
              </p>
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <>
            <h2>My orders</h2>
            <hr className={styles.divider} />
            <p className={styles.emptyState}>
              You haven&apos;t placed any orders yet.
            </p>
          </>
        )}
      </section>
    </div>
  );
};

export default Profile;
