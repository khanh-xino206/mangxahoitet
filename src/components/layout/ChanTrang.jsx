// Chân trang hiển thị bản đồ Du Xuân thu nhỏ phong cách Tết (nhấn vào để phóng to tương tác), bản quyền và nút khôi phục dữ liệu mẫu
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import MapView from "../MapView";

function Footer({ onResetDemo, onChooseLocation }) {
  const location = useLocation();
  const [point, setPoint] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const showFooterMap = location.pathname !== "/map";

  function handleSelectLocation(loc) {
    setPoint(loc);
    onChooseLocation?.(loc);
  }

  // Hỗ trợ nhấn Escape để thu nhỏ bản đồ khi đang phóng to
  useEffect(() => {
    if (!isExpanded) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") setIsExpanded(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExpanded]);

  return (
    <footer className="tet-footer">
      {showFooterMap && (
        <div className="tet-footer__map-section tet-map-compact-card">
          <div className="tet-map-compact-card__info">
            <span className="tet-map-card__badge">✦ Bản đồ Du Xuân 2027 ✦</span>
            <h3>🗺️ Bản đồ cộng đồng Tết 2027</h3>
            <p className="tet-map-compact-card__desc">
              Gợi ý check-in: Đường hoa Nguyễn Huệ · Phố Ông Đồ · Chợ hoa Bến Bình Đông · Chùa Vĩnh Nghiêm
            </p>
            <div className="tet-map-compact-card__meta">
              {point ? (
                <span className="tet-map-coord-pill tet-map-coord-pill--compact">
                  📍 {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
                </span>
              ) : (
                <span className="tet-map-coord-pill tet-map-coord-pill--compact-idle">
                  🏮 Tâm điểm: TP.HCM
                </span>
              )}
              <span className="tet-map-compact-hint">
                Nhấn vào bản đồ để phóng to & tìm địa điểm
              </span>
            </div>
          </div>

          <button
            type="button"
            className="tet-map-mini-trigger"
            onClick={() => setIsExpanded(true)}
            aria-label="Phóng to bản đồ cộng đồng Tết 2027"
            title="Nhấn để phóng to bản đồ"
          >
            <div className="tet-map-mini-frame">
              <MapView
                key={point ? `${point.lat}-${point.lng}` : "default-mini"}
                initialPoint={point}
                compact
              />
            </div>
            <span className="tet-map-mini-overlay">
              <span>🔍 Phóng to bản đồ</span>
            </span>
          </button>
        </div>
      )}

      {/* Hộp thoại phóng to bản đồ tương tác đầy đủ */}
      {isExpanded && (
        <div
          className="modal-backdrop tet-map-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Bản đồ cộng đồng Tết 2027 phóng to"
          onClick={() => setIsExpanded(false)}
        >
          <div className="tet-map-card tet-map-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tet-map-card__header">
              <div className="tet-map-card__title-wrap">
                <span className="tet-map-card__badge">✦ Bản đồ Du Xuân 2027 ✦</span>
                <h3>🗺️ Bản đồ cộng đồng Tết 2027</h3>
                <p>Nhấn trực tiếp lên bản đồ hoặc tìm địa điểm du xuân đầu năm.</p>
              </div>

              <div className="tet-map-modal__controls">
                {point ? (
                  <span className="tet-map-coord-pill">
                    📍 {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
                  </span>
                ) : (
                  <span className="tet-map-coord-pill tet-map-coord-pill--idle">
                    🏮 Tâm điểm: TP.HCM
                  </span>
                )}
                <button
                  type="button"
                  className="modal-close tet-map-modal__close"
                  onClick={() => setIsExpanded(false)}
                  aria-label="Thu nhỏ bản đồ"
                  title="Đóng (Esc)"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="tet-map-card__gold-line" aria-hidden="true" />

            <div className="tet-footer__map-frame tet-map-frame tet-map-modal__frame">
              <MapView
                initialPoint={point}
                onLocationChange={handleSelectLocation}
              />
              <span className="tet-map-corner tet-map-corner--tl" aria-hidden="true">❖</span>
              <span className="tet-map-corner tet-map-corner--tr" aria-hidden="true">❖</span>
              <span className="tet-map-corner tet-map-corner--bl" aria-hidden="true">❖</span>
              <span className="tet-map-corner tet-map-corner--br" aria-hidden="true">❖</span>
            </div>

            <div className="tet-map-card__footer-note">
              <span>🌼 Gợi ý check-in: Đường hoa Nguyễn Huệ · Phố Ông Đồ · Chợ hoa Bến Bình Đông · Chùa Vĩnh Nghiêm</span>
            </div>
          </div>
        </div>
      )}

      <div className="tet-footer__inner">
        <p className="tet-footer__author">
          🏮 <strong>Tác giả:</strong> Lê Nam Khánh
        </p>
        <p className="tet-footer__wish">
          <strong>Lời chúc của tác giả:</strong> Chúc mừng năm mới 2027! Mong cả nhà 12 tháng bình an, 52 tuần may mắn, 365 ngày vui vẻ
        </p>
        <div className="tet-footer__actions">
          <button type="button" className="link-btn" onClick={onResetDemo}>
            Khôi phục dữ liệu mẫu
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
