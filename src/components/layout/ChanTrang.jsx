// Chân trang hiển thị thông tin bản quyền Tết Letters 2027 và nút khôi phục dữ liệu mẫu
function Footer({ onResetDemo }) {
  return (
    <footer className="tet-footer">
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
