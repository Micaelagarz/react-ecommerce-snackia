import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import styles from "./SearchBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faXmark,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";

const SearchBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [queryText, setQueryText] = useState(searchParams.get("search") || "");
  const [isOpen, setIsOpen] = useState(false);

  const searchRef = useRef(null);
  const isOffersPage = location.pathname.startsWith("/offers");

  // 1. Trae los productos una sola vez para armar el diccionario de términos
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "productos dietetica"));
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(items);
      } catch (error) {
        console.error("Error loading search terms:", error);
      }
    };

    fetchProducts();
  }, []);

  // 2. Sincroniza el input si cambia ?search en la URL
  useEffect(() => {
    setQueryText(searchParams.get("search") || "");
  }, [searchParams]);

  // 3. Cierra el desplegable al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 4. Construye términos limpios y categorías desde Firestore
  const { allTerms, popularTerms } = useMemo(() => {
    const termsSet = new Set();
    const popularSet = new Set();

    for (const product of products) {
      if (typeof product.category === "string" && product.category.trim()) {
        const cleanCategory = product.category.trim().toLowerCase();
        termsSet.add(cleanCategory);
        popularSet.add(cleanCategory);
      }

      if (typeof product.title === "string" && product.title.trim()) {
        const cleanTitle = product.title
          .replace(/\b\d+\s*(g|gr|kg|ml|l|u|un|oz)\b/gi, "")
          .replace(/\s+/g, " ")
          .trim()
          .toLowerCase();

        if (cleanTitle) {
          termsSet.add(cleanTitle);
          popularSet.add(cleanTitle);

          const words = cleanTitle.split(" ");
          for (const word of words) {
            if (word.length >= 3) {
              termsSet.add(word);
            }
          }
        }
      }
    }

    return {
      allTerms: Array.from(termsSet),
      popularTerms: Array.from(popularSet).slice(0, 5),
    };
  }, [products]);

  const normalizedQuery = queryText.trim().toLowerCase();

  // 5. Filtra términos relacionados priorizando los que empiezan con lo escrito
  const relatedTerms = useMemo(() => {
    if (!normalizedQuery) return [];

    const startsWith = [];
    const includes = [];

    for (const term of allTerms) {
      if (term.startsWith(normalizedQuery)) {
        startsWith.push(term);
      } else if (term.includes(normalizedQuery)) {
        includes.push(term);
      }
    }

    return [...startsWith, ...includes].slice(0, 6);
  }, [allTerms, normalizedQuery]);

  // Si estamos en /offers, filtra los productos en tiempo real mientras escribe
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQueryText(value);
    setIsOpen(true);

    if (isOffersPage) {
      const nextParams = new URLSearchParams(searchParams);
      if (value.trim()) {
        nextParams.set("search", value);
      } else {
        nextParams.delete("search");
      }
      setSearchParams(nextParams, { replace: true });
    }
  };

  const handleSelectTerm = (term) => {
    setQueryText(term);
    setIsOpen(false);
    navigate(`/offers?search=${encodeURIComponent(term)}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOpen(false);

    const trimmed = queryText.trim();
    if (trimmed) {
      navigate(`/offers?search=${encodeURIComponent(trimmed)}`);
    } else if (searchParams.has("search")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("search");
      setSearchParams(nextParams, { replace: true });
    }
  };

  const handleClear = () => {
    setQueryText("");
    setIsOpen(false);

    if (searchParams.has("search")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("search");
      setSearchParams(nextParams, { replace: true });
    }
  };

  const renderHighlightedTerm = (term) => {
    if (!normalizedQuery) return <span>{term}</span>;

    const index = term.indexOf(normalizedQuery);
    if (index === -1) return <span>{term}</span>;

    const before = term.slice(0, index);
    const match = term.slice(index, index + normalizedQuery.length);
    const after = term.slice(index + normalizedQuery.length);

    return (
      <span>
        {before}
        <strong className={styles.highlight}>{match}</strong>
        {after}
      </span>
    );
  };

  const showPopular = isOpen && !normalizedQuery && popularTerms.length > 0;
  const showRelated = isOpen && Boolean(normalizedQuery);

  return (
    <form
      ref={searchRef}
      onSubmit={handleSubmit}
      className={styles.searchSection}
    >
      <div className={styles.inputWrapper}>
        <input
          type="text"
          value={queryText}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsOpen(false);
          }}
          placeholder="Search for products..."
          aria-label="Search for products"
        />

        {queryText && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearBtn}
            aria-label="Clear search"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        )}

        {/* Desplegable de Más buscados (input vacío) */}
        {showPopular && (
          <div className={styles.dropdown}>
            <p className={styles.dropdownHeader}>Popular searches</p>
            {popularTerms.map((term) => (
              <button
                key={term}
                type="button"
                className={styles.termItem}
                onClick={() => handleSelectTerm(term)}
              >
                <FontAwesomeIcon
                  icon={faArrowTrendUp}
                  className={styles.termIcon}
                />
                <span>{term}</span>
              </button>
            ))}
          </div>
        )}

        {/* Desplegable de Términos relacionados (al escribir) */}
        {showRelated && (
          <div className={styles.dropdown}>
            {relatedTerms.length > 0 ? (
              relatedTerms.map((term) => (
                <button
                  key={term}
                  type="button"
                  className={styles.termItem}
                  onClick={() => handleSelectTerm(term)}
                >
                  <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className={styles.termIcon}
                  />
                  {renderHighlightedTerm(term)}
                </button>
              ))
            ) : (
              <button
                type="button"
                className={styles.termItem}
                onClick={() => handleSelectTerm(queryText.trim())}
              >
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className={styles.termIcon}
                />
                <span>
                  Search for{" "}
                  <strong className={styles.highlight}>
                    &quot;{queryText.trim()}&quot;
                  </strong>
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      <button type="submit" className={styles.searchBtn} aria-label="Search">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className={styles.magnifyingGlass}
        />
      </button>
    </form>
  );
};

export default SearchBar;
