// Banner đếm ngược thời gian thực tới thời khắc Giao thừa / Mùng 1 Tết Đinh Mùi 2027
import { useEffect, useState } from "react";
import { TET_2027_TARGET_ISO } from "../../data/duLieuTet2027";

// Tính toán số ngày, giờ, phút, giây còn lại cho đến mốc Tết 2027
function computeRemaining() {
  const target = new Date(TET_2027_TARGET_ISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { arrived: false, days, hours, minutes, seconds };
}

// Định dạng số có 2 chữ số (thêm số 0 ở đầu nếu nhỏ hơn 10)
function pad(n) {
  return String(n).padStart(2, "0");
}

// Hiển thị đồng hồ đếm ngược và nút chuyển nhanh tới Gieo quẻ / Tạo thiệp
function CountdownBanner({ onOpenCards, onOpenFortune }) {
  const [timeLeft, setTimeLeft] = useState(computeRemaining);

  // Cập nhật bộ đếm mỗi giây một lần và dọn interval khi component bị hủy
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-banner" aria-label="Đếm ngược Tết Đinh Mùi 2027">
      <div className="countdown-banner__info">
        <span className="countdown-tag">🏮 HƯỚNG TỚI XUÂN ĐINH MÙI 2027</span>
        <h1>
          {timeLeft.arrived
            ? "Chúc Mừng Năm Mới Đinh Mùi 2027!"
            : "Đếm ngược tới Giao Thừa & Mùng 1 Tết"}
        </h1>
        <p>
          Mùng 1 Tết Nguyên Đán rơi vào <strong>Thứ Bảy, 06/02/2027</strong> (Đêm Giao thừa{" "}
          <strong>29 tháng Chạp · 05/02/2027</strong>).
        </p>
        <div className="countdown-banner__cta">
          <button type="button" className="btn-gold" onClick={onOpenFortune}>
            🎋 Gieo quẻ Đinh Mùi
          </button>
          <button type="button" className="btn-ghost-light" onClick={onOpenCards}>
            ✉️ Tạo thiệp chúc Tết
          </button>
        </div>
      </div>

      {!timeLeft.arrived && (
        <div className="countdown-timer" role="timer" aria-live="off">
          <div className="countdown-box">
            <strong>{pad(timeLeft.days)}</strong>
            <span>Ngày</span>
          </div>
          <div className="countdown-box">
            <strong>{pad(timeLeft.hours)}</strong>
            <span>Giờ</span>
          </div>
          <div className="countdown-box">
            <strong>{pad(timeLeft.minutes)}</strong>
            <span>Phút</span>
          </div>
          <div className="countdown-box">
            <strong>{pad(timeLeft.seconds)}</strong>
            <span>Giây</span>
          </div>
        </div>
      )}
    </section>
  );
}

export default CountdownBanner;
