import Avatar from "../assets/avatar.svg";
import "../blocks/SideBar.css";
import { useContext } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

export default function SideBar({}) {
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
    </aside>
  );
}
