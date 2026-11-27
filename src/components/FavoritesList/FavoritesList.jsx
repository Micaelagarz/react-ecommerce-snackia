import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import { useCart } from "../../context/CartContext";
import { toast } from "sonner";
import StarRating from "../StarRating/StarRating";
import styles from "./FavoritesList.module.css";

const Favorites = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`Added 1 × ${product.title} to your cart`);
  };

  return (
    <section className={`${styles.favoritesContainer} container`}>
      <h2>My Favorites</h2>
      <hr className={styles.divider} />

      {favorites.length === 0 ? (
        <div className={styles.emptyContainer}>
          <p className={styles.emptyState}>
            You don&apos;t have favorite products yet.
          </p>
          <Link to="/offers" className={styles.exploreBtn}>
            Explore products
          </Link>
        </div>
      ) : (
        <div className={styles.list}>
          {favorites.map((product) => (
            <article key={product.id} className={styles.favoriteRow}>
              <Link
                to={`/productos-dietetica/${product.id}`}
                className={styles.productLink}
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className={styles.productImg}
                />

                <div className={styles.productInfo}>
                  <h3 className={styles.productTitle}>{product.title}</h3>
                  <p className={styles.productPrice}>${product.price}</p>

                  {product.rating ? (
                    <StarRating
                      rating={product.rating}
                      reviewCount={product.reviews?.length || 0}
                    />
                  ) : null}
                </div>
              </Link>

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.addBtn}
                  onClick={() => handleAddToCart(product)}
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => toggleFavorite(product)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Favorites;
