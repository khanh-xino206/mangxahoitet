// Thanh bên phải: tiện ích gieo quẻ nhanh, bốc bao lì xì 2027 và gửi lời chúc tới bạn bè
import { Link } from "react-router-dom";
import { getProfileHandleByName, getProfileSlug } from "../../data/duLieuTet2027";
import AvatarBadge from "../dung-chung/AnhDaiDien";

function RightSidebar({
  drawnFortune,
  onDrawFortune,
  onPostFortune,
  openedEnvelope,
  onPickEnvelope,
  friends,
  onSendFriendWish,
  onOpenFullFortune,
}) {
  return (
    <aside className="sidebar sidebar--right" aria-label="Hoạt động Tết tương tác">
      {/* Tiện ích rút quẻ Đinh Mùi nhanh và chia sẻ lên bảng tin */}
      <section className="panel panel--festive">
        <div className="panel-head-row">
          <h3 className="panel-title">🎋 Gieo Quẻ Đinh Mùi</h3>
          <button type="button" className="link-btn" onClick={onOpenFullFortune}>
            Xem thêm →
          </button>
        </div>

        {!drawnFortune ? (
          <div className="fortune-idle">
            <p>Thành tâm lắc ống xăm đầu năm để nhận quẻ cát tường 2027!</p>
            <button type="button" className="btn-primary btn-full" onClick={onDrawFortune}>
              🎲 Rút Quẻ May Mắn
            </button>
          </div>
        ) : (
          <div className="fortune-result">
            <span className="fortune-badge">{drawnFortune.level}</span>
            <h4>{drawnFortune.title}</h4>
            <div className="fortune-poem">
              {drawnFortune.poem.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <div className="fortune-meta">
              <span>🔢 Số lộc: {drawnFortune.luckyNumber}</span>
              <span>🎨 Màu hợp: {drawnFortune.luckyColor}</span>
            </div>
            <div className="fortune-actions">
              <button type="button" className="btn-primary btn-sm" onClick={onPostFortune}>
                📢 Đăng quẻ lên tin
              </button>
              <button type="button" className="btn-soft-sm" onClick={onDrawFortune}>
                🔄 Gieo lại
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Khu vực bốc 3 bao lì xì (Phúc/Lộc/Thọ) cộng tiền vào Ví Lộc */}
      <section className="panel">
        <h3 className="panel-title">🧧 Bốc Bao Lì Xì 2027</h3>
        <p className="panel-sub">Chọn một bao đỏ nhận lộc khai xuân vào Ví Lộc!</p>

        <div className="envelope-grid">
          {["Phúc", "Lộc", "Thọ"].map((label, idx) => {
            const isPicked = openedEnvelope && openedEnvelope.index === idx;
            return (
              <button
                key={label}
                type="button"
                className={`red-envelope ${isPicked ? "red-envelope--opened" : ""}`}
                onClick={() => onPickEnvelope(idx, label)}
              >
                <span className="red-envelope__seal">{isPicked ? "✨" : label}</span>
                <small>
                  {isPicked
                    ? `${openedEnvelope.amount.toLocaleString("vi-VN")}đ`
                    : "Mở bao"}
                </small>
              </button>
            );
          })}
        </div>
      </section>

      {/* Danh sách bạn bè đang đón Tết kèm nút gửi lời chúc nhanh */}
      <section className="panel">
        <h3 className="panel-title">🌸 Bạn bè đang đón Tết</h3>
        <ul className="friends-list">
          {friends.map((f) => {
            const friendHandle = f.handle || getProfileHandleByName(f.name);
            const friendPath = friendHandle ? `/profile/${getProfileSlug(friendHandle)}` : "/profile";
            return (
              <li key={f.id} className="friend-item">
                <Link
                  to={friendPath}
                  className="friend-item__left author-profile-link"
                  title={`Xem trang cá nhân của ${f.name}`}
                >
                  <AvatarBadge
                    src={f.avatarImage}
                    text={f.avatarText}
                    bg={f.avatarBg}
                    alt={f.name}
                  />
                  <div>
                    <strong>{f.name}</strong>
                    <small>{f.location} · {f.status}</small>
                  </div>
                </Link>
                <button
                  type="button"
                  className={`btn-soft-sm ${f.sentWish ? "btn-soft-sm--done" : ""}`}
                  disabled={f.sentWish}
                  onClick={() => onSendFriendWish(f.id)}
                >
                  {f.sentWish ? "Đã chúc ✓" : "Gửi lời chúc"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}

export default RightSidebar;
