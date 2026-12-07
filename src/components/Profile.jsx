import ClothesSection from "./ClothesSection";
import SideBar from "./SideBar";
import "../blocks/Profile.css";

export default function Profile({
  handleAddClick,
  handleCardClick,
  clothingItems,
  handleEditProfileClick,
  onCardLike,
  onSignOut,
}) {
  return (
    <div className="profile_page">
      <SideBar
        handleEditProfileClick={handleEditProfileClick}
        onSignOut={onSignOut}
      />
      <ClothesSection
        handleAddClick={handleAddClick}
        handleCardClick={handleCardClick}
        clothingItems={clothingItems}
        onCardLike={onCardLike}
      />
    </div>
  );
}
