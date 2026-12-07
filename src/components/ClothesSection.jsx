import ItemCard from "./ItemCard.jsx";
import "../blocks/ClothesSection.css";
import { useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

export default function ClothesSection({
  handleAddClick,
  handleCardClick,
  clothingItems,
  onCardLike,
}) {
  const currentUser = useContext(CurrentUserContext);
  const userItems = clothingItems.filter(
    (item) => Boolean(currentUser._id) && item.owner === currentUser._id,
  );
  return (
    <section className="clothes-section">
      <div className="clothes-section__text-wrapper">
        <p className="clothes-section__title">Your Items</p>
        <button
          onClick={handleAddClick}
          type="button"
          className="clothes-section__btn"
        >
          + Add new
        </button>
      </div>
      <ul className="clothes-section__card-list">
        {userItems.map((item) => {
          return (
            <ItemCard
              key={item._id}
              item={item}
              onCardClick={handleCardClick}
              onCardLike={onCardLike}
            />
          );
        })}
      </ul>
    </section>
  );
}
