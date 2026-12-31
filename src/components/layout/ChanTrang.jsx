// Chân trang hiển thị bản đồ Du Xuân phong cách Tết trực tiếp, thông tin bản quyền Tết Letters 2027 và nút khôi phục dữ liệu mẫu
import { useState } from "react";
import { useLocation } from "react-router-dom";
import MapView from "../MapView";

function Footer({ onResetDemo, onChooseLocation }) {
  const location = useLocation();
  const [point, setPoint] = useState(null);
  const showFooterMap = location.pathname !== "/map";

  function handleSelectLocation(loc) {
    setPoint(loc);
    onChooseLocation?.(loc);
  }

  return (
    <footer className="tet-footer">
      {showFooterMap && (
        <div className="tet-footer__map-section tet-map-card">
          <div className="tet-map-card__header">
            <div className="tet-map-card__title-wrap">
              <span className="tet-map-card__badge">✦ Bản đồ Du Xuân 2027 ✦</span>
              <h3>🗺️ Bản đồ cộng đồng Tết 2027</h3>
              <p>Nhấn trực tiếp lên bản đồ hoặc tìm địa điểm du xuân đầu năm.</p>
            </div>

            <div className="tet-map-card__status">
              {point ? (
                <span className="tet-map-coord-pill">
                  📍 {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
                </span>
              ) : (
                <span className="tet-map-coord-pill tet-map-coord-pill--idle">
                  🏮 Tâm điểm: TP.HCM
                </span>
              )}
            </div>
          </div>

          <div className="tet-map-card__gold-line" aria-hidden="true" />

          <div className="tet-footer__map-frame tet-map-frame">
            <MapView onLocationChange={handleSelectLocation} />
            <span className="tet-map-corner tet-map-corner--tl" aria-hidden="true">❖</span>
            <span className="tet-map-corner tet-map-corner--tr" aria-hidden="true">❖</span>
            <span className="tet-map-corner tet-map-corner--bl" aria-hidden="true">❖</span>
            <span className="tet-map-corner tet-map-corner--br" aria-hidden="true">❖</span>
          </div>

          <div className="tet-map-card__footer-note">
            <span>🌼 Gợi ý check-in: Đường hoa Nguyễn Huệ · Phố Ông Đồ · Chợ hoa Bến Bình Đông · Chùa Vĩnh Nghiêm</span>
          </div>
        </div>
      )}

      <div className="tet-footer__inner">
        <p>
          🏮 <strong>Tết Letters 2027</strong> · Cộng đồng kết nối Xuân Đinh Mùi (Mùng 1: 06/02/2027)
        </p>
        <div className="tet-footer__actions">
          <span>Chúc mừng năm mới An Khang · Thịnh Vượng</span>
          <button type="button" className="link-btn" onClick={onResetDemo}>
            Khôi phục dữ liệu mẫu
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
