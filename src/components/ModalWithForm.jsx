import "../blocks/ModalWithForm.css";
import close from "../assets/close.svg";

function ModalWithForm({
  children,
  buttonText,
  title,
  activeModal,
  closeActiveModal,
  isOpen,
  onClose,
  onAddItem,
  isValid,
}) {
  return (
    <div className={`modal ${isOpen ? "modal_open" : ""}`} onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__title">{title}</h2>
        <button onClick={onClose} type="button" className="modal__close-btn">
          <img src={close} alt="close here" />
        </button>
        <form action="submit" onSubmit={onAddItem} className="modal__form">
          {children}
          <button
            type="submit"
            disabled={!isValid}
            className={`${isValid ? "modal__submit" : "modal__submit-disabled"}`}
          >
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}
export default ModalWithForm;
