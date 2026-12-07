import "../blocks/SideBar.css";
import { useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

export default function SideBar({ handleEditProfileClick, onSignOut }) {
  const currentUser = useContext(CurrentUserContext);
  const displayName = (currentUser.name || "")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return (
    <aside className="sidebar">
      <div className="sidebar__user-container">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="sidebar__avatar"
        />
        <p className="sidebar__username">{displayName}</p>
      </div>
      <button
        type="button"
        className="sidebar__edit-btn"
        onClick={handleEditProfileClick}
      >
        Change profile data
      </button>
      <button
        type="button"
        className="sidebar__signout-btn"
        onClick={onSignOut}
      >
        Log out
      </button>
    </aside>
  );
}
