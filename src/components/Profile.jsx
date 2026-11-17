import ClothesSection from "./ClothesSection";
import SideBar from "./SideBar";
import "../blocks/Profile.css";

export default function Profile({
  handleAddClick,
  handleCardClick,
  clothingItems,
  handleEditProfileClick,
}) {
  return (
    <div className="profile_page">
      <SideBar handleEditProfileClick={handleEditProfileClick} />
      <ClothesSection
        handleAddClick={handleAddClick}
        handleCardClick={handleCardClick}
        clothingItems={clothingItems}
      />
    </div>
  );
}
