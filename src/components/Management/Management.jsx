import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenToSquare,
  faTrashCan,
  faXmark,
  faBoxOpen,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { db } from "../../firebase/config";
import ProductFormContainer from "../ProductForm/ProductFormContainer";
import Container from "../Container";
import styles from "./Management.module.css";

const Management = () => {
  const [products, setProducts] = useState([]);
  const [productToEdit, setProductToEdit] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      const productsRef = collection(db, "productos dietetica");
      const res = await getDocs(productsRef);
      setProducts(res.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Could not load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!productToDelete) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isDeleting) {
        setProductToDelete(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [productToDelete, isDeleting]);

  const handleProductSaved = async () => {
    toast.success(
      productToEdit
        ? "Product updated successfully"
        : "Product added to catalog",
    );
    setProductToEdit(null);
    await fetchProducts();
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    setIsDeleting(true);
    try {
      const docRef = doc(db, "productos dietetica", productToDelete.id);
      await deleteDoc(docRef);

      setProducts((prev) =>
        prev.filter((prod) => prod.id !== productToDelete.id),
      );
      if (productToEdit?.id === productToDelete.id) {
        setProductToEdit(null);
      }

      toast.success(`"${productToDelete.title}" removed from catalog`);
      setProductToDelete(null);
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Error removing product. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditClick = (product) => {
    setProductToEdit(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditing = () => {
    setProductToEdit(null);
  };

  return (
    <Container>
      <section className={styles.managementContainer}>
        <div className={styles.pageHeader}>
          <div>
            <h2>Product Management</h2>
            <p className={styles.subtitle}>
              Add, update, or remove products from your store catalog
            </p>
          </div>
          <span className={styles.countBadge}>
            {products.length} {products.length === 1 ? "product" : "products"}
          </span>
        </div>

        <div className={styles.managementLayout}>
          <aside className={styles.formCard}>
            <div className={styles.cardHeader}>
              <h3>{productToEdit ? "Edit product" : "Add new product"}</h3>
              {productToEdit && (
                <button
                  type="button"
                  onClick={cancelEditing}
                  className={styles.cancelHeaderBtn}
                >
                  <FontAwesomeIcon icon={faXmark} />
                  <span>Cancel</span>
                </button>
              )}
            </div>

            <ProductFormContainer
              onProductAdded={handleProductSaved}
              productToEdit={productToEdit}
            />
          </aside>

          <div className={styles.listSection}>
            <div className={styles.listHeader}>
              <h3>List of products</h3>
            </div>

            {products.length === 0 ? (
              <div className={styles.emptyState}>
                <FontAwesomeIcon
                  icon={faBoxOpen}
                  className={styles.emptyIcon}
                />
                <p>No products available in the catalog yet.</p>
              </div>
            ) : (
              <ul className={styles.productList}>
                {products.map((prod) => {
                  const isEditingThis =
                    productToEdit && productToEdit.id === prod.id;

                  return (
                    <li
                      key={prod.id}
                      className={`${styles.productItem} ${
                        isEditingThis ? styles.editingItem : ""
                      }`}
                    >
                      {prod.thumbnail && (
                        <div className={styles.thumbnailWrapper}>
                          <img
                            src={prod.thumbnail}
                            alt={prod.title}
                            className={styles.thumbnail}
                          />
                        </div>
                      )}

                      <div className={styles.productInfo}>
                        <h4 className={styles.productTitle}>{prod.title}</h4>
                        <div className={styles.productMeta}>
                          <span className={styles.productPrice}>
                            ${prod.price}
                          </span>
                          {prod.stock !== undefined && (
                            <>
                              <span className={styles.dot}>•</span>
                              <span className={styles.productStock}>
                                Stock: {prod.stock}
                              </span>
                            </>
                          )}
                          {prod.category && (
                            <>
                              <span className={styles.dot}>•</span>
                              <span className={styles.productCategory}>
                                {prod.category}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className={styles.actions}>
                        {isEditingThis ? (
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className={styles.cancelBtn}
                          >
                            <FontAwesomeIcon icon={faXmark} />
                            <span>Cancel editing</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleEditClick(prod)}
                            className={styles.editBtn}
                          >
                            <FontAwesomeIcon icon={faPenToSquare} />
                            <span>Edit</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setProductToDelete(prod)}
                          className={styles.removeBtn}
                        >
                          <FontAwesomeIcon icon={faTrashCan} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {productToDelete && (
          <div
            className={styles.modalBackdrop}
            onClick={() => !isDeleting && setProductToDelete(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="deleteModalTitle"
          >
            <div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalIconWrapper}>
                <FontAwesomeIcon icon={faTriangleExclamation} />
              </div>

              <h3 id="deleteModalTitle" className={styles.modalTitle}>
                Delete product
              </h3>

              <p className={styles.modalText}>
                Are you sure you want to delete{" "}
                <strong>&quot;{productToDelete.title}&quot;</strong>? This
                action cannot be undone.
              </p>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={() => setProductToDelete(null)}
                  disabled={isDeleting}
                  className={styles.modalCancelBtn}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className={styles.modalConfirmBtn}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </Container>
  );
};

export default Management;
