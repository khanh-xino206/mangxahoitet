// Thanh đầu trang cố định cách điệu Tết Đinh Mùi 2027: lồng đèn trang trí, logo, tìm kiếm, tab tính năng và truy cập trang cá nhân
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
  onOpenMyProfile,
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
      {/* Họa tiết ánh kim & lồng đèn treo hai bên tạo điểm nhấn lễ hội */}
      <span className="tet-header__ornament tet-header__ornament--left" aria-hidden="true">
        <svg viewBox="0 0 36 54" width="28" height="42">
          <line x1="18" y1="0" x2="18" y2="10" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="11" y="9" width="14" height="3.5" rx="1.5" fill="#F59E0B" />
          <ellipse cx="18" cy="24" rx="12" ry="13" fill="#DC2626" stroke="#FDE68A" strokeWidth="1.6" />
          <path d="M18 11 C13 18 13 30 18 37 M18 11 C23 18 23 30 18 37" stroke="#FDE68A" strokeWidth="1" fill="none" opacity="0.65" />
          <rect x="12" y="36" width="12" height="3.5" rx="1.5" fill="#F59E0B" />
          <line x1="18" y1="39.5" x2="18" y2="51" stroke="#FDE68A" strokeWidth="1.8" />
          <circle cx="18" cy="51.5" r="2" fill="#FBBF24" />
        </svg>
      </span>
      <span className="tet-header__ornament tet-header__ornament--right" aria-hidden="true">
        <svg viewBox="0 0 36 54" width="28" height="42">
          <line x1="18" y1="0" x2="18" y2="10" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="11" y="9" width="14" height="3.5" rx="1.5" fill="#F59E0B" />
          <ellipse cx="18" cy="24" rx="12" ry="13" fill="#DC2626" stroke="#FDE68A" strokeWidth="1.6" />
          <path d="M18 11 C13 18 13 30 18 37 M18 11 C23 18 23 30 18 37" stroke="#FDE68A" strokeWidth="1" fill="none" opacity="0.65" />
          <rect x="12" y="36" width="12" height="3.5" rx="1.5" fill="#F59E0B" />
          <line x1="18" y1="39.5" x2="18" y2="51" stroke="#FDE68A" strokeWidth="1.8" />
          <circle cx="18" cy="51.5" r="2" fill="#FBBF24" />
        </svg>
      </span>

      <div className={`tet-header__inner ${searchExpanded ? "tet-header__inner--searching" : ""}`}>
        <button
          type="button"
          className="brand-btn"
          onClick={() => onTabChange("feed")}
          title="Về bảng tin Tết 2027"
        >
          <span className="brand-lantern" aria-hidden="true">
            <svg viewBox="0 0 44 44" width="38" height="38">
              <defs>
                <linearGradient id="brandBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFBEB" />
                  <stop offset="100%" stopColor="#FDE68A" />
                </linearGradient>
                <linearGradient id="lanternBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#7F1D1D" />
                </linearGradient>
              </defs>
              <rect width="44" height="44" rx="13" fill="url(#brandBg)" stroke="#F59E0B" strokeWidth="1.6" />
              <line x1="22" y1="3.5" x2="22" y2="8.5" stroke="#9E1B1E" strokeWidth="2" />
              <rect x="14.5" y="8" width="15" height="3.2" rx="1.5" fill="#D97706" />
              <ellipse cx="22" cy="21.5" rx="12" ry="11" fill="url(#lanternBody)" stroke="#F59E0B" strokeWidth="1.6" />
              <rect x="15.5" y="31.5" width="13" height="3.2" rx="1.5" fill="#D97706" />
              <line x1="22" y1="34.7" x2="22" y2="40" stroke="#9E1B1E" strokeWidth="2" />
              <text x="22" y="25" textAnchor="middle" fill="#FEF3C7" fontSize="10" fontWeight="bold" fontFamily="Georgia, serif">
                27
              </text>
            </svg>
          </span>
          <span className="brand-text">
            <strong>Tết Letters 2027</strong>
            <small className="brand-badge">✦ Xuân Đinh Mùi ✦</small>
          </span>
        </button>

        <div className={`header-search ${searchExpanded ? "header-search--open" : ""}`}>
          <span className="header-search__icon" aria-hidden="true">🔍</span>
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm bài, tác giả, #hashtag..."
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

        <nav className="header-nav" aria-label="Điều hướng tính năng Tết">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-pill ${activeTab === tab.id ? "nav-pill--active" : ""}`}
              onClick={() => onTabChange(tab.id)}
              title={tab.label}
            >
              <span className="nav-pill__icon">{tab.icon}</span>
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
            onClick={onOpenMyProfile}
            title="Xem trang cá nhân của bạn"
          >
            <AvatarBadge
              src={currentUser.avatarImage}
              text={currentUser.avatarText}
              bg={currentUser.avatarBg}
              alt={currentUser.name}
            />
            <span className="user-chip__name">{currentUser.name}</span>
          </button>
        </div>
      </div>

      {/* Đường viền họa tiết vàng ánh kim dưới chân header */}
      <div className="tet-header__gold-trim" aria-hidden="true" />
    </header>
  );
}

export default Header;
