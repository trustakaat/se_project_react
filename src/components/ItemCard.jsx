import "../blocks/ItemCard.css";
import likedIcon from "../assets/Liked.svg";
import defaultLikeIcon from "../assets/Default.svg";
import { useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

function ItemCard({ item, onCardClick, onCardLike }) {
  const currentUser = useContext(CurrentUserContext);

  const isLiked =
    Boolean(currentUser._id) &&
    item.likes?.some((id) => id === currentUser._id);

  const handleCardClick = () => {
    onCardClick(item);
  };

  const handleLike = () => {
    onCardLike({ id: item._id, isLiked });
  };

  return (
    <li className="card">
      <div className="card__header">
        <h2 className="card__title">{item.name}</h2>
        {currentUser._id && (
          <button type="button" className="card__like-btn" onClick={handleLike}>
            <img
              src={isLiked ? likedIcon : defaultLikeIcon}
              alt={isLiked ? "Unlike" : "Like"}
            />
          </button>
        )}
      </div>
      <img
        onClick={handleCardClick}
        className="card__image"
        src={item.imageUrl}
        alt={item.name}
      />
    </li>
  );
}
export default ItemCard;
