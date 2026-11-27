import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useCart } from "../../context/CartContext";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faMinus,
  faPlus,
  faCartShopping,
  faCheckCircle,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import StarRating from "../StarRating/StarRating";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import styles from "./ProductDetail.module.css";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, getCurrentQty } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);

    const productRef = doc(db, "productos dietetica", id);

    getDoc(productRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({ ...snapshot.data(), id: snapshot.id });
        } else {
          setProduct(null);
        }
      })
      .catch((error) => console.error("Error loading the product:", error))
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <section className={styles.detailSection}>
        <div className={styles.stateCard}>
          <div className={styles.spinner} aria-hidden="true" />
          <p>Loading product details...</p>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className={styles.detailSection}>
        <div className={styles.stateCard}>
          <h2>Product not found</h2>
          <p>The product you are looking for does not exist or was removed.</p>
          <Link to="/offers" className={styles.backBtn}>
            <FontAwesomeIcon icon={faArrowLeft} /> Back to catalog
          </Link>
        </div>
      </section>
    );
  }

  const title = product.title || product.name;
  const image = product.thumbnail || product.img;
  const hasStockField = typeof product.stock === "number";
  const currentInCart = getCurrentQty(product.id);
  const availableStock = hasStockField
    ? Math.max(0, product.stock - currentInCart)
    : 99;
  const isOutOfStock = hasStockField && availableStock === 0;

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(Math.max(1, availableStock), prev + 1));
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    addToCart(product, quantity);
    toast.success(`Added ${quantity} × ${title} to your cart`);
    setQuantity(1);
  };

  return (
    <section className={styles.detailSection}>
      <Link to="/offers" className={styles.backLink}>
        <FontAwesomeIcon icon={faArrowLeft} /> Back to products
      </Link>

      <article className={styles.detailCard}>
        {/* Columna izquierda: imagen y botón de favoritos */}
        <div className={styles.imageWrapper}>
          <div className={styles.favWrapper}>
            <FavoriteButton product={product} />
          </div>
          <img src={image} alt={title} className={styles.productImage} />
        </div>

        {/* Columna derecha: información, precio y compra */}
        <div className={styles.infoWrapper}>
          {product.category && (
            <span className={styles.categoryBadge}>{product.category}</span>
          )}

          <h1 className={styles.title}>{title}</h1>

          {product.rating ? (
            <div className={styles.ratingRow}>
              <StarRating
                rating={product.rating}
                reviewCount={product.reviews?.length || 0}
              />
            </div>
          ) : null}

          <p className={styles.price}>${product.price}</p>

          <hr className={styles.divider} />

          {product.description && (
            <p className={styles.description}>{product.description}</p>
          )}

          {/* Estado de stock */}
          <div className={styles.stockRow}>
            {isOutOfStock ? (
              <span className={styles.outOfStock}>
                <FontAwesomeIcon icon={faCircleXmark} /> Out of stock
              </span>
            ) : (
              <span className={styles.inStock}>
                <FontAwesomeIcon icon={faCheckCircle} /> In stock
                {hasStockField ? ` (${availableStock} available)` : ""}
              </span>
            )}
          </div>

          {/* Selector de cantidad + Botón agregar */}
          <div className={styles.purchaseActions}>
            <div className={styles.quantitySelector}>
              <button
                type="button"
                onClick={handleDecrease}
                disabled={quantity <= 1 || isOutOfStock}
                aria-label="Decrease quantity"
              >
                <FontAwesomeIcon icon={faMinus} />
              </button>
              <span>{isOutOfStock ? 0 : quantity}</span>
              <button
                type="button"
                onClick={handleIncrease}
                disabled={quantity >= availableStock || isOutOfStock}
                aria-label="Increase quantity"
              >
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </div>

            <button
              type="button"
              className={styles.addToCartBtn}
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              <FontAwesomeIcon icon={faCartShopping} />
              {isOutOfStock ? "Out of stock" : "Add to cart"}
            </button>
          </div>
        </div>
      </article>
    </section>
  );
};

export default ProductDetail;
