import ModalWithForm from "./ModalWithForm";
import { useForm } from "../Hooks/useForm";
import { useEffect, useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

const EditProfileModal = ({ isOpen, onUpdateUser, onClose }) => {
  const currentUser = useContext(CurrentUserContext);
  const defaultValues = {
    name: "",
    avatar: "",
  };

  const { values, handleChange, setValues, setErrors, errors, isValid } =
    useForm(defaultValues);

  useEffect(() => {
    setValues({
      name: currentUser.name || "",
      avatar: currentUser.avatar || "",
    });
    setErrors({});
  }, [isOpen, currentUser]);

  function handleSubmit(evt) {
    evt.preventDefault();
    onUpdateUser(values);
  }

  return (
    <ModalWithForm
      buttonText="Save changes"
      title="Change profile data"
      onClose={onClose}
      onAddItem={handleSubmit}
      isOpen={isOpen}
      isValid={isValid}
    >
      <label htmlFor="edit-name" className="modal__label">
        Name*
        <input
          type="text"
          className="modal__input"
          id="edit-name"
          placeholder="Name"
          name="name"
          value={values.name}
          onChange={handleChange}
          minLength="2"
          required
        />
        <span className="Modal__error" id="edit-name-error">
          {errors.name}
        </span>
      </label>
      <label htmlFor="edit-avatar" className="modal__label">
        Avatar URL*
        <input
          type="url"
          className="modal__input"
          id="edit-avatar"
          placeholder="Avatar URL"
          name="avatar"
          value={values.avatar}
          onChange={handleChange}
          required
        />
        <span className="Modal__error" id="edit-avatar-error">
          {errors.avatar}
        </span>
      </label>
    </ModalWithForm>
  );
};

export default EditProfileModal;
