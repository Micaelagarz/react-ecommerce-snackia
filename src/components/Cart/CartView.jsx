import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faArrowLeft,
  faTrashCan,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../../context/CartContext";
import Container from "../Container";
import styles from "./CartView.module.css";

const CartView = () => {
  const { cart, clearCart, getCartTotal } = useCart();

  const formatPrice = (value) => Number(Number(value).toFixed(2));

  if (cart.length === 0) {
    return (
      <Container>
        <section className={styles.emptyCart}>
          <div className={styles.emptyIcon}>
            <FontAwesomeIcon icon={faBagShopping} />
          </div>
          <h2>Your cart is empty</h2>
          <p>
            Looks like you haven&apos;t added any healthy snacks to your order
            yet.
          </p>
          <Link to="/offers" className={styles.returnBtn}>
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Explore products</span>
          </Link>
        </section>
      </Container>
    );
  }

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Container>
      <section className={styles.cartContainer}>
        <div className={styles.pageHeader}>
          <div>
            <h2>Your purchase details</h2>
            <p className={styles.subtitle}>
              Review your items before completing your order
            </p>
          </div>
          <Link to="/offers" className={styles.continueLink}>
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Continue shopping</span>
          </Link>
        </div>

        <div className={styles.cartLayout}>
          {/* Columna izquierda: detalle de productos */}
          <div className={styles.cartList}>
            {cart.map((item) => (
              <article key={item.id} className={styles.cartItem}>
                {item.thumbnail && (
                  <Link
                    to={`/productos-dietetica/${item.id}`}
                    className={styles.itemImageLink}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className={styles.itemImage}
                    />
                  </Link>
                )}

                <div className={styles.itemDetails}>
                  <Link
                    to={`/productos-dietetica/${item.id}`}
                    className={styles.itemTitle}
                  >
                    {item.title}
                  </Link>
                  <div className={styles.itemMeta}>
                    <span>Unit price: ${formatPrice(item.price)}</span>
                    <span className={styles.dot}>•</span>
                    <span>Qty: {item.quantity}</span>
                  </div>
                </div>

                <div className={styles.itemSubtotal}>
                  <span className={styles.subtotalLabel}>Subtotal</span>
                  <p className={styles.subtotalAmount}>
                    ${formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Columna derecha: resumen y acciones */}
          <aside className={styles.cartActions}>
            <h3 className={styles.summaryTitle}>Order summary</h3>

            <div className={styles.summaryRow}>
              <span>
                Products ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
              <span>${formatPrice(getCartTotal())}</span>
            </div>

            <hr className={styles.divider} />

            <div className={styles.totalRow}>
              <span>Order total</span>
              <span className={styles.totalAmount}>
                ${formatPrice(getCartTotal())}
              </span>
            </div>

            <button type="button" className={styles.checkoutBtn}>
              <FontAwesomeIcon icon={faLock} />
              <span>Checkout</span>
            </button>

            <button
              type="button"
              onClick={clearCart}
              className={styles.clearBtn}
            >
              <FontAwesomeIcon icon={faTrashCan} />
              <span>Clear cart</span>
            </button>
          </aside>
        </div>
      </section>
    </Container>
  );
};

export default CartView;