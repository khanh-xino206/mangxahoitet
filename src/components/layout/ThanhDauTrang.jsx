// Thanh đầu trang cố định: logo thương hiệu, thanh tìm kiếm, tab điều hướng, nút hiệu ứng hoa xuân và hồ sơ
import { useRef, useState } from "react";
import AvatarBadge from "../dung-chung/AnhDaiDien";

function Header({
  tabs,
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  showPetals,
  onToggleEffects,
  currentUser,
  onOpenProfileModal,
  onSignOut,
}) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const searchInputRef = useRef(null);

  // Mở thanh tìm kiếm trên di động và tự động focus vào ô nhập
  function handleOpenSearch() {
    setSearchExpanded(true);
    setTimeout(() => searchInputRef.current?.focus(), 0);
  }

  // Xóa từ khóa tìm kiếm nếu đang có, ngược lại đóng thanh tìm kiếm mở rộng
  function handleClearOrClose() {
    if (searchQuery) {
      onSearchChange("");
      searchInputRef.current?.focus();
    } else {
      setSearchExpanded(false);
    }
  }

  return (
    <header className="tet-header">
      <div className={`tet-header__inner ${searchExpanded ? "tet-header__inner--searching" : ""}`}>
        <button
          type="button"
          className="brand-btn"
          onClick={() => onTabChange("feed")}
          title="Về bảng tin Tết 2027"
        >
          <span className="brand-lantern" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="34" height="34">
              <rect width="40" height="40" rx="11" fill="#FEF3C7" />
              <line x1="20" y1="3" x2="20" y2="8" stroke="#9E1B1E" strokeWidth="2" />
              <rect x="13" y="8" width="14" height="3" rx="1.5" fill="#D97706" />
              <ellipse cx="20" cy="20" rx="11" ry="10" fill="#B91C1C" stroke="#D97706" strokeWidth="1.5" />
              <rect x="14" y="29" width="12" height="3" rx="1.5" fill="#D97706" />
              <line x1="20" y1="32" x2="20" y2="37" stroke="#B91B1C" strokeWidth="2" />
              <text x="20" y="23" textAnchor="middle" fill="#FEF3C7" fontSize="8.5" fontWeight="bold" fontFamily="serif">
                27
              </text>
            </svg>
          </span>
          <span className="brand-text">
            <strong>Tết Letters 2027</strong>
            <small>Xuân Đinh Mùi</small>
          </span>
        </button>

        <div className={`header-search ${searchExpanded ? "header-search--open" : ""}`}>
          <span className="header-search__icon" aria-hidden="true">🔍</span>
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm bài, #hashtag..."
            aria-label="Tìm kiếm bài viết Tết 2027"
          />
          {(searchQuery || searchExpanded) && (
            <button
              type="button"
              className="header-search__clear"
              onClick={handleClearOrClose}
              title={searchQuery ? "Xóa tìm kiếm" : "Đóng tìm kiếm"}
            >
              ✕
            </button>
          )}
        </div>

        <nav className="header-nav" aria-label="Điều hướng chính">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-pill ${activeTab === tab.id ? "nav-pill--active" : ""}`}
              onClick={() => onTabChange(tab.id)}
              title={tab.label}
            >
              <span>{tab.icon}</span>
              <span className="nav-pill__label">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`icon-action header-search-toggle ${searchExpanded ? "icon-action--on" : ""}`}
            onClick={() => (searchExpanded ? setSearchExpanded(false) : handleOpenSearch())}
            title="Tìm kiếm bài viết"
            aria-label="Tìm kiếm bài viết"
          >
            🔍
          </button>
          <button
            type="button"
            className={`icon-action ${showPetals ? "icon-action--on" : ""}`}
            onClick={onToggleEffects}
            title={showPetals ? "Tắt hiệu ứng hoa xuân" : "Bật hiệu ứng hoa xuân & pháo hoa"}
            aria-pressed={showPetals}
          >
            🌸
          </button>
          <button
            type="button"
            className="user-chip"
            onClick={onOpenProfileModal}
            title="Chỉnh sửa hồ sơ cá nhân"
          >
            <AvatarBadge
              src={currentUser.avatarImage}
              text={currentUser.avatarText}
              bg={currentUser.avatarBg}
              alt={currentUser.name}
            />
            <span className="user-chip__name">{currentUser.name}</span>
          </button>
          <button
            type="button"
            className="header-sign-out"
            onClick={onSignOut}
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
