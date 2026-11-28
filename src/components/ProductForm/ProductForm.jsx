import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faFloppyDisk,
  faPen,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./ProductForm.module.css";

export function ProductForm({
  register,
  handleSubmit,
  errors,
  handleImgChange,
  loading,
  isEditing,
  productToEdit,
  imgFile,
  descriptionLength = 0,
}) {
  const maxDescriptionLength = 250;

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.fieldGroup}>
        <label htmlFor="title" className={styles.label}>
          Product name
        </label>
        <input
          id="title"
          type="text"
          placeholder="Example: Peanut Butter 380g"
          className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
          {...register("title", {
            required: {
              value: true,
              message: "You must enter a name for the product.",
            },
            validate: (value) =>
              value.trim().length >= 2 ||
              "The title must have at least 2 characters.",
            minLength: {
              value: 2,
              message: "The title must have at least 2 characters.",
            },
            maxLength: {
              value: 80,
              message: "The title must have a maximum of 80 characters.",
            },
          })}
        />
        {errors.title && (
          <span className={styles.errorMsg}>{errors.title.message}</span>
        )}
      </div>

      <div className={styles.rowGroup}>
        <div className={styles.fieldGroup}>
          <label htmlFor="price" className={styles.label}>
            Product price
          </label>
          <input
            id="price"
            type="number"
            min="0.01"
            step="0.01"
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e" || e.key === "E") {
                e.preventDefault();
              }
            }}
            placeholder="Example: 15.50"
            className={`${styles.input} ${errors.price ? styles.inputError : ""}`}
            {...register("price", {
              required: {
                value: true,
                message: "You must enter a price.",
              },
              min: {
                value: 0.01,
                message: "The price must be greater than 0.",
              },
            })}
          />
          {errors.price && (
            <span className={styles.errorMsg}>{errors.price.message}</span>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="stock" className={styles.label}>
            Stock
          </label>
          <input
            id="stock"
            type="number"
            min="0"
            step="1"
            onKeyDown={(e) => {
              if (
                e.key === "-" ||
                e.key === "e" ||
                e.key === "E" ||
                e.key === "." ||
                e.key === ","
              ) {
                e.preventDefault();
              }
            }}
            placeholder="Example: 10"
            className={`${styles.input} ${errors.stock ? styles.inputError : ""}`}
            {...register("stock", {
              required: {
                value: true,
                message: "You must enter a stock number.",
              },
              min: {
                value: 0,
                message: "Stock cannot be negative.",
              },
            })}
          />
          {errors.stock && (
            <span className={styles.errorMsg}>{errors.stock.message}</span>
          )}
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="category" className={styles.label}>
          Category
        </label>
        <select
          id="category"
          className={`${styles.select} ${errors.category ? styles.inputError : ""}`}
          {...register("category", {
            required: {
              value: true,
              message: "You must enter a category.",
            },
          })}
        >
          <option value="">Select a category...</option>
          <option value="nutsAndSeeds">Nuts and seeds</option>
          <option value="glutenFreeSnacks">Gluten-free snacks</option>
          <option value="spreads">Spreads</option>
          <option value="oils">Oils</option>
          <option value="wholeFoods">Whole foods</option>
          <option value="grainsAndCereals">Grains and cereals</option>
          <option value="organicProducts">Organic products</option>
          <option value="infusions">Infusions</option>
        </select>
        {errors.category && (
          <span className={styles.errorMsg}>{errors.category.message}</span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="highlightTag" className={styles.label}>
          Highlight tag
        </label>
        <select
          id="highlightTag"
          className={styles.select}
          {...register("highlightTag")}
        >
          <option value="">Select a tag...</option>
          <option value="onSale">On sale</option>
          <option value="newArrival">New arrival</option>
          <option value="topSeller">Top seller</option>
          <option value="none">None</option>
        </select>
      </div>

      <div className={styles.fieldGroup}>
        <span className={styles.label}>Product image</span>

        <label htmlFor="productImage" className={styles.fileDropzone}>
          <input
            id="productImage"
            type="file"
            accept="image/*"
            onChange={handleImgChange}
            className={styles.hiddenFileInput}
          />
          <span className={styles.fileButton}>Choose image</span>
          <span className={styles.fileName}>
            {imgFile ? imgFile.name : "No file selected"}
          </span>
        </label>

        {(productToEdit?.thumbnail || imgFile) && (
          <div className={styles.previewsRow}>
            {isEditing && productToEdit?.thumbnail && (
              <div className={styles.previewBox}>
                <span className={styles.previewLabel}>Current:</span>
                <img
                  src={productToEdit.thumbnail}
                  alt="Preview"
                  className={styles.previewImg}
                />
              </div>
            )}

            {imgFile && (
              <div className={styles.previewBox}>
                <span className={styles.previewLabel}>
                  {isEditing ? "New image:" : "Preview:"}
                </span>
                <img
                  src={URL.createObjectURL(imgFile)}
                  alt="New preview"
                  className={`${styles.previewImg} ${styles.previewImgNew}`}
                />
              </div>
            )}
          </div>
        )}

        {(productToEdit?.thumbnail || imgFile) && (
          <small className={styles.readyBadge}>
            <FontAwesomeIcon icon={faCircleCheck} />
            <span>Image ready to upload</span>
          </small>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="description" className={styles.label}>
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          maxLength={maxDescriptionLength}
          placeholder="Example: High quality natural snack"
          className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
          {...register("description", {
            maxLength: {
              value: maxDescriptionLength,
              message: `The description must have a maximum of ${maxDescriptionLength} characters.`,
            },
          })}
        />
        <div className={styles.textareaFooter}>
          {errors.description && (
            <span className={styles.errorMsg}>
              {errors.description.message}
            </span>
          )}
          <span
            className={`${styles.charCounter} ${
              descriptionLength >= maxDescriptionLength
                ? styles.charCounterLimit
                : ""
            }`}
          >
            {descriptionLength} / {maxDescriptionLength} characters
          </span>
        </div>
      </div>

      <button type="submit" disabled={loading} className={styles.submitBtn}>
        <FontAwesomeIcon icon={isEditing ? faPen : faFloppyDisk} />
        <span>
          {loading
            ? "Loading..."
            : isEditing
              ? "Update product"
              : "Save product"}
        </span>
      </button>
    </form>
  );
}
