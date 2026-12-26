import logo from "../assets/Logo.svg";
import "../blocks/Header.css";
import ToggleSwitch from "./ToggleSwitch";
import { Link } from "react-router-dom";
import { useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";
import UserAvatar from "./UserAvatar";

function Header({
  handleAddClick,
  handleRegisterClick,
  handleLoginClick,
  weatherData,
  tempScale,
  handleToggleClick,
}) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  const currentUser = useContext(CurrentUserContext);
  const displayName = (currentUser.name || "")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <header className="header">
      <div className="header__container-logo-date">
        <Link to="/">
          <img src={logo} alt="wtwr logo" className="header__logo" />
        </Link>{" "}
        <p className="header__d-and-l">
          {currentDate}, {weatherData.city}
        </p>
      </div>

      <ToggleSwitch
        tempScale={tempScale}
        handleToggleClick={handleToggleClick}
      />
      {currentUser.name ? (
        <>
          <button
            onClick={handleAddClick}
            type="button"
            className="header__add-clothes-btn"
          >
            + add clothes
          </button>
          <div className="header__user-container">
            <Link to="/profile" className="header__username-link">
              <p className="header__username">{displayName}</p>
            </Link>

            <UserAvatar className="header__avatar" />
          </div>
        </>
      ) : (
        <>
          {" "}
          <button
            className="header__add-clothes-btn"
            onClick={handleRegisterClick}
          >
            Sign up
          </button>
          <button
            className="header__add-clothes-btn"
            onClick={handleLoginClick}
          >
            Log in
          </button>{" "}
        </>
      )}
    </header>
  );
}

export default Header;
