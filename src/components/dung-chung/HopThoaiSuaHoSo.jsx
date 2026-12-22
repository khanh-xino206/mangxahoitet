// Hộp thoại chỉnh sửa hồ sơ cá nhân: đổi tên, quê hương, giới thiệu, màu nền và tải/cắt vuông ảnh đại diện
import { useRef, useState } from "react";
import AvatarBadge from "./AnhDaiDien";

const AVATAR_COLORS = ["#9E1B1E", "#B45309", "#15803D", "#BE123C", "#7C2D12", "#0F766E"];
const AVATAR_SIZE = 256;
const MAX_RAW_SVG_BYTES = 512 * 1024;

// Tạo chữ viết tắt 2 ký tự từ tên người dùng để hiển thị khi chưa có ảnh đại diện
function computeInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letterWords = words.filter((w) => /\p{L}/u.test(w[0]));
  const source = letterWords.length > 0 ? letterWords : words;
  if (source.length === 0) return "XU";
  if (source.length === 1) return source[0].slice(0, 2).toUpperCase();
  return `${source[0][0]}${source[source.length - 1][0]}`.toUpperCase();
}

/**
 * Center-crops and resizes an uploaded image into a compact square data URL
 * so it persists reliably in localStorage.
 * (Cắt vuông chính giữa và thu nhỏ ảnh tải lên về kích thước 256x256 để lưu ổn định trong localStorage.)
 */
function processAvatarFile(file) {
  if (!file.type.startsWith("image/")) {
    return Promise.reject(
      new Error("Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP, GIF).")
    );
  }

  if (file.type === "image/svg+xml") {
    if (file.size > MAX_RAW_SVG_BYTES) {
      return Promise.reject(new Error("Ảnh SVG vượt quá giới hạn 512KB."));
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") resolve(reader.result);
        else reject(new Error("Không thể đọc tệp ảnh."));
      };
      reader.onerror = () => reject(new Error("Không thể đọc tệp ảnh."));
      reader.readAsDataURL(file);
    });
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const cropSize = Math.min(img.naturalWidth, img.naturalHeight);
        if (!cropSize) {
          throw new Error("Ảnh không hợp lệ.");
        }
        const sx = (img.naturalWidth - cropSize) / 2;
        const sy = (img.naturalHeight - cropSize) / 2;

        const canvas = document.createElement("canvas");
        canvas.width = AVATAR_SIZE;
        canvas.height = AVATAR_SIZE;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          throw new Error("Trình duyệt không hỗ trợ xử lý ảnh.");
        }
        ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, AVATAR_SIZE, AVATAR_SIZE);

        const webpData = canvas.toDataURL("image/webp", 0.86);
        const result = webpData.startsWith("data:image/webp")
          ? webpData
          : canvas.toDataURL("image/jpeg", 0.86);
        resolve(result);
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Không thể đọc ảnh này. Vui lòng thử ảnh khác."));
    };

    img.src = objectUrl;
  });
}

function ProfileModal({ user, onClose, onSave }) {
  const [name, setName] = useState(user.name);
  const [location, setLocation] = useState(user.location);
  const [bio, setBio] = useState(user.bio);
  const [avatarBg, setAvatarBg] = useState(user.avatarBg);
  const [avatarImage, setAvatarImage] = useState(user.avatarImage || "");
  const [uploadError, setUploadError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef(null);
  const previewInitials = computeInitials(name || "Xuân 2027");

  // Xử lý ảnh đại diện khi người dùng chọn tệp mới
  async function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError("");
    setIsProcessing(true);
    try {
      const dataUrl = await processAvatarFile(file);
      setAvatarImage(dataUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Không thể tải ảnh lên. Vui lòng thử lại."
      );
    } finally {
      setIsProcessing(false);
    }
  }

  // Xóa ảnh đại diện hiện tại để quay về hiển thị chữ viết tắt
  function handleRemoveAvatar() {
    setAvatarImage("");
    setUploadError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  // Lưu thông tin hồ sơ đã cập nhật và đóng modal
  function handleSubmit(e) {
    e.preventDefault();
    const cleanName = name.trim() || "Khách Xuân 2027";
    onSave({
      ...user,
      name: cleanName,
      avatarText: computeInitials(cleanName),
      location: location.trim() || "Việt Nam",
      bio: bio.trim() || "Chúc mừng năm mới Đinh Mùi 2027!",
      avatarBg,
      avatarImage,
      avatarRemoved: !avatarImage,
    });
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa hồ sơ Tết 2027"
      onClick={onClose}
    >
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-modal__head">
          <h3>✨ Hồ sơ Xuân 2027 của bạn</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Đóng">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="profile-modal__form">
          <div className="profile-modal__avatar-section">
            <button
              type="button"
              className="profile-modal__avatar-preview"
              onClick={() => fileInputRef.current?.click()}
              title="Nhấn để chọn ảnh đại diện"
              aria-label="Chọn ảnh đại diện"
            >
              <AvatarBadge
                src={avatarImage}
                text={previewInitials}
                bg={avatarBg}
                alt={name || "Ảnh đại diện"}
                className="avatar-badge avatar-badge--2xl"
              />
              <span className="profile-modal__avatar-cam" aria-hidden="true">
                📷
              </span>
            </button>

            <div className="profile-modal__avatar-controls">
              <span className="profile-modal__field-title">Ảnh đại diện (Avatar)</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleAvatarChange}
              />
              <div className="profile-modal__avatar-btns">
                <button
                  type="button"
                  className="btn-soft-sm"
                  disabled={isProcessing}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {isProcessing
                    ? "⏳ Đang xử lý..."
                    : avatarImage
                    ? "🖼️ Đổi ảnh"
                    : "🖼️ Thêm ảnh"}
                </button>
                {avatarImage && (
                  <button
                    type="button"
                    className="btn-soft-sm btn-soft-sm--danger"
                    onClick={handleRemoveAvatar}
                  >
                    🗑️ Xóa ảnh
                  </button>
                )}
              </div>
              <small className="profile-modal__hint">
                Hỗ trợ JPG, PNG, WebP, GIF (tự động cắt vuông &amp; tối ưu).
              </small>
              {uploadError && (
                <p className="profile-modal__error" role="alert">
                  {uploadError}
                </p>
              )}
            </div>
          </div>

          <label>
            <span>Tên hiển thị</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              required
            />
          </label>

          <label>
            <span>Quê hương / Thành phố đón Tết</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              maxLength={40}
            />
          </label>

          <label>
            <span>Câu chúc / Giới thiệu ngắn</span>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={140}
            />
          </label>

          <div className="profile-modal__colors">
            <span className="profile-modal__field-title">Màu khung đại diện</span>
            <div className="color-swatches">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${avatarBg === c ? "color-swatch--active" : ""}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setAvatarBg(c)}
                  aria-label={`Chọn màu ${c}`}
                />
              ))}
            </div>
          </div>

          <div className="profile-modal__actions">
            <button type="button" className="btn-soft" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn-primary" disabled={isProcessing}>
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileModal;
