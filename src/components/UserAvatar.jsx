import { useContext, useState } from "react";
import CurrentUserContext from "../contexts/CurrentUserContext.js";
import "../blocks/UserAvatar.css";

function UserAvatar({ className = "" }) {
  const currentUser = useContext(CurrentUserContext);

  const [brokenUrl, setBrokenUrl] = useState("");

  const { name, avatar } = currentUser || {};

  if (avatar && avatar !== brokenUrl) {
    return (
      <img
        className={`avatar ${className}`}
        src={avatar}
        alt={name}
        onError={() => setBrokenUrl(avatar)}
      />
    );
  }

  return (
    <div
      className={`avatar avatar_type_placeholder ${className}`}
      role="img"
      aria-label={name}
    >
      {name?.trim().charAt(0).toUpperCase()}
    </div>
  );
}

export default UserAvatar;
