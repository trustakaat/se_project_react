import ModalWithForm from "./ModalWithForm";
import { useForm } from "../Hooks/useForm";
import { useEffect } from "react";

const RegisterModal = ({ isOpen, onRegister, onClose, onLoginClick }) => {
  const defaultValues = {
    name: "",
    avatar: "",
    email: "",
    password: "",
  };

  const { values, handleChange, setValues, setErrors, errors, isValid } =
    useForm(defaultValues);

  useEffect(() => {
    setValues(defaultValues);
    setErrors({});
  }, [isOpen]);

  function handleSubmit(evt) {
    evt.preventDefault();
    onRegister(values);
  }

  return (
    <ModalWithForm
      buttonText="Sign up"
      title="Sign up"
      onClose={onClose}
      onAddItem={handleSubmit}
      isOpen={isOpen}
      isValid={isValid}
      secondaryButton={
        <button
          type="button"
          className="modal__secondary"
          onClick={onLoginClick}
        >
          or Log In
        </button>
      }
    >
      <label htmlFor="register-email" className="modal__label">
        Email*
        <input
          type="email"
          className="modal__input"
          id="register-email"
          placeholder="Email"
          name="email"
          value={values.email}
          onChange={handleChange}
          required
        />
        <span className="Modal__error" id="register-email-error">
          {errors.email}
        </span>
      </label>
      <label htmlFor="register-password" className="modal__label">
        Password*
        <input
          type="password"
          className="modal__input"
          id="register-password"
          placeholder="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          required
        />
        <span className="Modal__error" id="register-password-error">
          {errors.password}
        </span>
      </label>
      <label htmlFor="register-name" className="modal__label">
        Name*
        <input
          type="text"
          className="modal__input"
          id="register-name"
          placeholder="Name"
          name="name"
          value={values.name}
          onChange={handleChange}
          minLength="2"
          required
        />
        <span className="Modal__error" id="register-name-error">
          {errors.name}
        </span>
      </label>
      <label htmlFor="register-avatar" className="modal__label">
        Avatar URL*
        <input
          type="url"
          className="modal__input"
          id="register-avatar"
          placeholder="Avatar URL"
          name="avatar"
          value={values.avatar}
          onChange={handleChange}
          required
        />
        <span className="Modal__error" id="register-avatar-error">
          {errors.avatar}
        </span>
      </label>
    </ModalWithForm>
  );
};

export default RegisterModal;
