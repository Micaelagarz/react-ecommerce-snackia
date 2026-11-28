import { useEffect, useRef, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { toast } from "sonner";
import { db } from "../../firebase/config";
import { useCart } from "../../context/CartContext";
import Container from "../Container";
import Item from "../ItemList/Item";
import styles from "./Highlights.module.css";

const TABS = [
  { id: "topSeller", label: "Top Sellers" },
  { id: "newArrival", label: "New Arrivals" },
];

const Highlights = () => {
  const [activeTab, setActiveTab] = useState("topSeller");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const sectionRef = useRef(null);
  const { addToCart, getCurrentQty } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const currentSection = sectionRef.current;
    if (!currentSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(currentSection);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchHighlightedProducts = async () => {
      setLoading(true);
      try {
        const productsRef = collection(db, "productos dietetica");
        const q = query(
          productsRef,
          where("highlightTag", "in", ["topSeller", "newArrival"])
        );
        const snapshot = await getDocs(q);
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(items);
      } catch (error) {
        console.error("Error fetching highlighted products:", error);
        toast.error("Could not load highlighted products.");
      } finally {
        setLoading(false);
      }
    };

    fetchHighlightedProducts();
  }, []);

  const handleAddToCart = (product, quantity = 1) => {
    const currentQty = getCurrentQty(product.id);

    if (product.stock !== undefined && currentQty + quantity > product.stock) {
      toast.error("No more stock available for this product.");
      return;
    }

    addToCart(product, quantity);
    toast.success(`"${product.title}" added to cart`);
  };

  const filteredProducts = products
    .filter((prod) => prod.highlightTag === activeTab)
    .slice(0, 4);

  const isHighlightsVisible = isInView && hasScrolled;

  return (
    <section
      ref={sectionRef}
      className={`${styles.highlightsSection} ${
        isHighlightsVisible ? styles.visible : ""
      }`}
    >
      <Container>
        <h2 className={styles.sectionTitle}>Highlights</h2>

        <div className={styles.tabsContainer} role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.tabButton} ${
                activeTab === tab.id ? styles.tabActive : ""
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className={styles.cardsGrid}>
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={styles.skeletonCard} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <p className={styles.emptyMessage}>
            No products available in this category yet.
          </p>
        ) : (
          <div className={styles.cardsGrid}>
            {filteredProducts.map((prod) => (
              <Item
                key={prod.id}
                product={prod}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};

export default Highlights;