// Trang Lì Xì & Quẻ: hiển thị khu vực Gieo quẻ đầu xuân, Kho lì xì + Ví Lộc và Lịch các mốc Tết 2027
import { TET_MILESTONES_2027 } from "../../data/duLieuTet2027";

function FortuneAndLixiView({
  drawnFortune,
  onDrawFortune,
  onPostFortune,
  openedEnvelope,
  onPickEnvelope,
  walletBalance,
  lixiHistory,
}) {
  return (
    <div className="subpage-grid">
      {/* Khu vực 1: Gieo quẻ đầu xuân và chia sẻ quẻ lên bảng tin */}
      <section className="panel panel--festive">
        <div className="panel-head-row">
          <h2 className="subpage-title">🎋 Gieo Quẻ Đầu Xuân Đinh Mùi 2027</h2>
          <button type="button" className="btn-primary" onClick={onDrawFortune}>
            {drawnFortune ? "🔄 Rút quẻ mới" : "🎲 Lắc ống xăm ngay"}
          </button>
        </div>

        {drawnFortune ? (
          <div className="fortune-showcase">
            <div className="fortune-showcase__card">
              <span className="fortune-badge">{drawnFortune.level}</span>
              <h3>{drawnFortune.title}</h3>
              <div className="fortune-poem fortune-poem--lg">
                {drawnFortune.poem.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
              <p className="fortune-advice">💡 Lời khuyên: {drawnFortune.advice}</p>
              <div className="fortune-meta">
                <span>🔢 Con số may mắn: <strong>{drawnFortune.luckyNumber}</strong></span>
                <span>🎨 Màu cát tường: <strong>{drawnFortune.luckyColor}</strong></span>
              </div>
              <button type="button" className="btn-gold" onClick={onPostFortune}>
                📢 Chia sẻ quẻ lên Bảng tin
              </button>
            </div>
          </div>
        ) : (
          <div className="fortune-placeholder">
            <p>
              Nhấn nút <strong>“Lắc ống xăm ngay”</strong> để nhận quẻ thơ chúc phúc riêng cho năm Đinh Mùi 2027!
            </p>
          </div>
        )}
      </section>

      {/* Khu vực 2: Bốc bao lì xì may mắn, xem số dư Ví Lộc và nhật ký giao dịch */}
      <section className="panel">
        <div className="panel-head-row">
          <h2 className="subpage-title">🧧 Kho Lì Xì May Mắn</h2>
          <span className="wallet-pill">
            💰 Ví Lộc hiện tại: <strong>{walletBalance.toLocaleString("vi-VN")}đ</strong>
          </span>
        </div>

        <p className="panel-sub">
          Mỗi lần bốc bao đỏ sẽ cộng lộc vào Ví Lộc 2027 để bạn dùng mừng tuổi bạn bè trên bảng tin.
        </p>

        <div className="envelope-grid envelope-grid--lg">
          {["Phúc", "Lộc", "Thọ", "An", "Khang"].map((label, idx) => {
            const isPicked = openedEnvelope && openedEnvelope.index === idx;
            return (
              <button
                key={label}
                type="button"
                className={`red-envelope red-envelope--lg ${
                  isPicked ? "red-envelope--opened" : ""
                }`}
                onClick={() => onPickEnvelope(idx, label)}
              >
                <span className="red-envelope__seal">{isPicked ? "✨" : label}</span>
                <small>
                  {isPicked
                    ? `+${openedEnvelope.amount.toLocaleString("vi-VN")}đ`
                    : "Bốc bao đỏ"}
                </small>
              </button>
            );
          })}
        </div>

        <div className="lixi-history">
          <h3>📜 Nhật ký Lì Xì gần đây</h3>
          {lixiHistory.length === 0 ? (
            <p className="panel-sub">Chưa có giao dịch lì xì nào. Hãy thử bốc một bao đỏ phía trên!</p>
          ) : (
            <ul>
              {lixiHistory.map((item) => (
                <li key={item.id}>
                  <span>{item.text}</span>
                  <strong className={item.delta >= 0 ? "amount-plus" : "amount-minus"}>
                    {item.delta >= 0 ? "+" : ""}
                    {item.delta.toLocaleString("vi-VN")}đ
                  </strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Khu vực 3: Lịch các mốc ngày quan trọng dịp Tết Đinh Mùi 2027 */}
      <section className="panel subpage-span-2">
        <h2 className="subpage-title">📅 Lịch Các Mốc Quan Trọng Tết Đinh Mùi 2027</h2>
        <div className="milestone-grid">
          {TET_MILESTONES_2027.map((m) => (
            <article key={m.lunar} className="milestone-card">
              <div className="milestone-card__dates">
                <span className="milestone-lunar">{m.lunar}</span>
                <span className="milestone-solar">{m.solar}</span>
              </div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default FortuneAndLixiView;
