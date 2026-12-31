// Thanh bên trái: hiển thị thẻ hồ sơ cá nhân, danh sách chủ đề lọc bài và các hashtag xu hướng
import { Link } from "react-router-dom";
import { CATEGORIES, TRENDING_HASHTAGS } from "../../data/duLieuTet2027";
import AvatarBadge from "../dung-chung/AnhDaiDien";

function LeftSidebar({
  currentUser,
  userPostCount,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSelectHashtag,
  onOpenProfileModal,
}) {
  return (
    <aside className="sidebar sidebar--left" aria-label="Hồ sơ và bộ lọc chủ đề">
      {/* Thẻ thông tin hồ sơ người dùng hiện tại và số lượng bài đã đăng */}
      <section className="panel profile-panel">
        <div className="profile-panel__cover" aria-hidden="true">
          <span>Xuân Đinh Mùi 2027</span>
        </div>
        <div className="profile-panel__body">
          <div className="profile-panel__avatar-row">
            <Link to="/profile" className="author-profile-link author-profile-link--avatar" title="Xem trang cá nhân">
              <AvatarBadge
                src={currentUser.avatarImage}
                text={currentUser.avatarText}
                bg={currentUser.avatarBg}
                alt={currentUser.name}
                className="avatar-badge avatar-badge--xl"
              />
            </Link>
            <button
              type="button"
              className="btn-soft-sm"
              onClick={onOpenProfileModal}
            >
              ✏️ Sửa hồ sơ
            </button>
          </div>
          <h3>
            <Link to="/profile" className="author-profile-link">
              {currentUser.name}
            </Link>
          </h3>
          <div className="profile-panel__meta">
            <span>{currentUser.handle}</span>
            <span className="profile-panel__location">📍 {currentUser.location}</span>
          </div>
          <p className="profile-panel__bio">{currentUser.bio}</p>

          <div className="profile-stats">
            <div>
              <strong>{userPostCount}</strong>
              <span>Bài viết</span>
            </div>
            <Link to="/profile" className="btn-soft-sm profile-panel__visit-btn">
              Trang cá nhân →
            </Link>
          </div>
        </div>
      </section>

      {/* Bộ lọc bài viết theo chủ đề ngày Tết */}
      <section className="panel">
        <h3 className="panel-title">🧭 Chủ đề ngày Tết</h3>
        <div className="category-list">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-btn ${activeCategory === cat.id ? "category-btn--active" : ""}`}
              onClick={() => onCategoryChange(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Danh sách hashtag thịnh hành để lọc nhanh bảng tin */}
      <section className="panel">
        <h3 className="panel-title">🔥 Xu hướng Tết 2027</h3>
        <div className="hashtag-cloud">
          {TRENDING_HASHTAGS.map((tag) => {
            const isSelected = searchQuery.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                className={`tag-chip ${isSelected ? "tag-chip--active" : ""}`}
                onClick={() => onSelectHashtag(tag)}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}

export default LeftSidebar;
