// Thanh điều hướng phụ phong cách dải lụa vàng kem Tết đồng bộ với phần header đỏ son
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Trang chủ", icon: "🏮", end: true },
  { to: "/create", label: "Đăng bài", icon: "✍️", end: false },
  { to: "/profile", label: "Hồ sơ", icon: "👤", end: false },
  { to: "/about", label: "Giới thiệu", icon: "📜", end: false },
];

function Navigation() {
  return (
    <div className="tet-subnav-wrap">
      <nav className="tet-subnav" aria-label="Điều hướng chính">
        {items.map((item, idx) => (
          <div key={item.to} className="tet-subnav__item">
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `tet-subnav__link ${isActive ? "tet-subnav__link--active" : ""}`
              }
            >
              <span className="tet-subnav__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
            {idx < items.length - 1 && (
              <span className="tet-subnav__divider" aria-hidden="true">
                ✦
              </span>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}

export default Navigation;
