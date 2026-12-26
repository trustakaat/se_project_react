import ModalWithForm from "./ModalWithForm";
import { useForm } from "../Hooks/useForm";
import { useEffect } from "react";

const LoginModal = ({ isOpen, onLogin, onClose, onRegisterClick }) => {
  const defaultValues = {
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
    onLogin(values);
  }

  const isFilled = values.email !== "" && values.password !== "";

  return (
    <ModalWithForm
      buttonText="Log in"
      title="Log in"
      onClose={onClose}
      onAddItem={handleSubmit}
      isOpen={isOpen}
      isValid={isValid && isFilled}
      secondaryButton={
        <button
          type="button"
          className="modal__secondary"
          onClick={onRegisterClick}
        >
          or Sign Up
        </button>
      }
    >
      <label htmlFor="login-email" className="modal__label">
        Email*
        <input
          type="email"
          className="modal__input"
          id="login-email"
          placeholder="Email"
          name="email"
          value={values.email}
          onChange={handleChange}
          required
        />
        <span className="Modal__error" id="login-email-error">
          {errors.email}
        </span>
      </label>
      <label htmlFor="login-password" className="modal__label">
        Password*
        <input
          type="password"
          className="modal__input"
          id="login-password"
          placeholder="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          required
        />
        <span className="Modal__error" id="login-password-error">
          {errors.password}
        </span>
      </label>
    </ModalWithForm>
  );
};

export default LoginModal;
