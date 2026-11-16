import "../blocks/ItemModal.css";
import close from "../assets/close.svg";
import { useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

function ItemModal({ activeModal, onClose, card, handleDeleteClick }) {
  const currentUser = useContext(CurrentUserContext);
  const isOwn = Boolean(currentUser._id) && card.owner === currentUser._id;

  return (
    <div
      className={`modal ${activeModal === "preview" ? "modal_open" : ""}`}
      onClick={onClose}
    >
      <div
        className="modal__content modal__content_type_image"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} type="button" className="modal__close-btn">
          <img src={close} alt="close icon" />
        </button>
        <img src={card.imageUrl} alt={card.name} className="modal__image" />
        <div className="modal__footer">
          <div className="Modal__footer-description">
            <h2 className="modal__caption">{card.name}</h2>
            <p className="modal__weather">Weather: {card.weather}</p>
          </div>

          {isOwn && (
            <button
              type="button"
              onClick={handleDeleteClick}
              className="modal__delete-btn"
            >
              Delete item
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
export default ItemModal;
