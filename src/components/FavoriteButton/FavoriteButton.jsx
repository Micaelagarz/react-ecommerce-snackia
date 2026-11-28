import style from "./FavoriteButton.module.css";
import { useFavorites } from "../../context/FavoritesContext";
import { StarIcon } from "../StarRating/StarRating";

const FavoriteButton = ({ product }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const isFav = isFavorite(product.id);

  const markAsFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <div className={style.buttonFav}>
      <button
        type="button"
        onClick={markAsFavorite}
        className={isFav ? style.favActive : style.favInactive}
        aria-label={
          isFav
            ? `Remove ${product.title} from favorites`
            : `Add ${product.title} to favorites`
        }
        aria-pressed={isFav}
      >
        <StarIcon outlined={!isFav} />
      </button>
    </div>
  );
};

export default FavoriteButton;
