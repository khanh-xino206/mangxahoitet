// Xưởng viết thiệp Tết Đinh Mùi 2027: thiết kế thiệp, xem trước trực tiếp, đăng bài và xuất ảnh PNG bằng Canvas
import { useState } from "react";
import { GREETING_CARD_TEMPLATES, SAMPLE_TET_WISHES } from "../../data/duLieuTet2027";

// Bảng màu gradient tương ứng với từng mẫu phông thiệp để vẽ lên Canvas
const TEMPLATE_GRADIENT_STOPS = {
  "lacquer-red": ["#881317", "#B91C1C", "#7F1D1D"],
  "apricot-gold": ["#FFFBEB", "#FEF3C7", "#FDE68A"],
  "jade-spring": ["#064E3B", "#047857", "#065F46"],
};

// Tự động ngắt dòng văn bản theo chiều rộng tối đa trên Canvas
function wrapCanvasText(ctx, text, maxWidth) {
  const paragraphs = text.split("\n");
  const lines = [];
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

// Vẽ hình chữ nhật bo góc trên Canvas
function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

// Kết xuất thiệp chúc Tết ra ảnh PNG (1200px) bằng HTML5 Canvas và kích hoạt tải xuống
async function exportGreetingCardImage({ template, recipient, wishText, signature }) {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1200;
  const padding = 44;
  const innerPadding = 64;
  const contentWidth = width - (padding + innerPadding) * 2;

  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  if (!measureCtx) {
    throw new Error("Trình duyệt không hỗ trợ xuất ảnh.");
  }

  measureCtx.font = 'italic 38px "Playfair Display", Georgia, serif';
  const quotedWish = `“${wishText.trim() || "An khang thịnh vượng · Vạn sự như ý"}”`;
  const wishLines = wrapCanvasText(measureCtx, quotedWish, contentWidth);
  const lineHeight = 58;
  const height = Math.max(780, 480 + wishLines.length * lineHeight);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Trình duyệt không hỗ trợ xuất ảnh.");
  }

  const stops = TEMPLATE_GRADIENT_STOPS[template.id] || TEMPLATE_GRADIENT_STOPS["lacquer-red"];
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, stops[0]);
  grad.addColorStop(0.55, stops[1]);
  grad.addColorStop(1, stops[2]);

  // Outer card background + border
  drawRoundedRect(ctx, 4, 4, width - 8, height - 8, 40);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = template.border;
  ctx.stroke();

  // Inner dashed frame
  ctx.save();
  drawRoundedRect(ctx, padding, padding, width - padding * 2, height - padding * 2, 28);
  ctx.setLineDash([12, 10]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = template.border;
  ctx.stroke();
  ctx.restore();

  const textX = padding + innerPadding;
  let cursorY = padding + innerPadding + 22;

  // Top seal
  ctx.fillStyle = template.accentColor;
  ctx.font = '800 22px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText("🏮 XUÂN ĐINH MÙI · 2027", textX, cursorY);

  // Title
  cursorY += 74;
  ctx.fillStyle = template.accentColor;
  ctx.font = '700 58px "Playfair Display", Georgia, serif';
  ctx.fillText("Chúc Mừng Năm Mới", textX, cursorY);

  // Recipient
  cursorY += 54;
  ctx.fillStyle = template.textColor;
  ctx.font = '400 28px "Be Vietnam Pro", system-ui, sans-serif';
  const toPrefix = "Kính gửi: ";
  ctx.fillText(toPrefix, textX, cursorY);
  const prefixWidth = ctx.measureText(toPrefix).width;
  ctx.font = '700 28px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(recipient.trim() || "Quý Bằng Hữu", textX + prefixWidth, cursorY);

  // Quote body
  cursorY += 76;
  ctx.fillStyle = template.textColor;
  ctx.font = 'italic 38px "Playfair Display", Georgia, serif';
  for (const line of wishLines) {
    ctx.fillText(line, textX, cursorY);
    cursorY += lineHeight;
  }

  // Footer divider & labels
  const footerY = height - padding - innerPadding;
  ctx.beginPath();
  ctx.moveTo(textX, footerY - 52);
  ctx.lineTo(width - textX, footerY - 52);
  ctx.lineWidth = 2;
  ctx.strokeStyle =
    template.id === "apricot-gold" ? "rgba(180, 83, 9, 0.25)" : "rgba(255, 255, 255, 0.28)";
  ctx.stroke();

  ctx.fillStyle = template.textColor;
  ctx.font = '500 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText("🌸 Mùng 1 Tết · 06/02/2027", textX, footerY);

  const signText = `— ${signature.trim() || "Xuân 2027"}`;
  ctx.font = '700 26px "Be Vietnam Pro", system-ui, sans-serif';
  const signWidth = ctx.measureText(signText).width;
  ctx.fillText(signText, width - textX - signWidth, footerY);

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "thiep-tet-dinh-mui-2027.png";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function GreetingCardStudio({ currentUser, onPublishCard, onCopyText, onNotify }) {
  const [templateId, setTemplateId] = useState(GREETING_CARD_TEMPLATES[0].id);
  const [recipient, setRecipient] = useState("Cả gia đình & Bạn bè");
  const [wishText, setWishText] = useState(SAMPLE_TET_WISHES[0].wish);
  const [signature, setSignature] = useState(currentUser.name);
  const [isExporting, setIsExporting] = useState(false);

  const selectedTemplate =
    GREETING_CARD_TEMPLATES.find((t) => t.id === templateId) ||
    GREETING_CARD_TEMPLATES[0];

  // Đăng thiệp hiện tại thành bài viết mới trên Bảng tin
  function handlePublish() {
    if (!wishText.trim()) return;
    const cardTheme =
      templateId === "lacquer-red"
        ? "crimson"
        : templateId === "apricot-gold"
        ? "gold"
        : "classic";
    onPublishCard({
      content: `✉️ [Thiệp Chúc Tết Đinh Mùi 2027 · Kính gửi ${recipient || "Mọi người"}]\n“${wishText.trim()}”\n— ${signature || currentUser.name} #ChucTet2027 #TetDinhMui2027`,
      cardTheme,
    });
  }

  // Xuất ảnh PNG của thiệp đang thiết kế và thông báo kết quả cho người dùng
  async function handleDownloadCard() {
    setIsExporting(true);
    try {
      await exportGreetingCardImage({
        template: selectedTemplate,
        recipient,
        wishText,
        signature: signature || currentUser.name,
      });
      onNotify?.("🖼️ Đã tải xuống ảnh thiệp Xuân 2027!");
    } catch {
      onNotify?.("Không thể tạo ảnh thiệp lúc này, vui lòng thử lại.");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="studio-layout">
      {/* Cột trái: Biểu mẫu tùy chỉnh mẫu thiệp, người nhận, lời chúc và chữ ký */}
      <section className="panel">
        <h2 className="subpage-title">✉️ Xưởng Viết Thiệp Tết Đinh Mùi 2027</h2>
        <p className="panel-sub">
          Thiết kế nhanh tấm thiệp mang dấu ấn Xuân 2027 để gửi người thương, tải ảnh về máy hoặc đăng thẳng lên bảng tin.
        </p>

        <div className="studio-form">
          <div className="studio-field">
            <span>Chọn mẫu phông thiệp</span>
            <div className="template-pills">
              {GREETING_CARD_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  className={`template-pill ${templateId === tpl.id ? "template-pill--active" : ""}`}
                  onClick={() => setTemplateId(tpl.id)}
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          </div>

          <label className="studio-field">
            <span>Kính gửi (Người nhận)</span>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Ví dụ: Ông Bà, Cô Chú, Hội bạn thân..."
            />
          </label>

          <div className="studio-field">
            <span>Gợi ý lời chúc hay</span>
            <div className="sample-wish-chips">
              {SAMPLE_TET_WISHES.map((item) => (
                <button
                  key={item.recipient}
                  type="button"
                  className="tag-chip"
                  onClick={() => setWishText(item.wish)}
                >
                  {item.recipient}
                </button>
              ))}
            </div>
          </div>

          <label className="studio-field">
            <span>Lời chúc Xuân 2027</span>
            <textarea
              rows={4}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Nhập lời chúc Tết Đinh Mùi của riêng bạn..."
            />
          </label>

          <label className="studio-field">
            <span>Ký tên</span>
            <input
              type="text"
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              placeholder="Tên người gửi"
            />
          </label>

          <div className="studio-actions">
            <button
              type="button"
              className="btn-primary"
              disabled={!wishText.trim()}
              onClick={handlePublish}
            >
              🏮 Đăng thiệp lên Bảng tin
            </button>
            <button
              type="button"
              className="btn-gold"
              disabled={!wishText.trim() || isExporting}
              onClick={handleDownloadCard}
            >
              {isExporting ? "⏳ Đang xuất ảnh..." : "🖼️ Tải ảnh thiệp"}
            </button>
            <button
              type="button"
              className="btn-soft"
              onClick={() =>
                onCopyText(
                  `Kính gửi ${recipient}: ${wishText} — ${signature} (Xuân Đinh Mùi 2027)`
                )
              }
            >
              📋 Sao chép lời chúc
            </button>
          </div>
        </div>
      </section>

      {/* Cột phải: Khung xem trước trực tiếp tấm thiệp theo thời gian thực */}
      <section className="studio-preview-wrap" aria-label="Xem trước thiệp Tết 2027">
        <div
          className="greeting-card-preview"
          style={{
            background: selectedTemplate.bg,
            borderColor: selectedTemplate.border,
            color: selectedTemplate.textColor,
          }}
        >
          <div className="greeting-card-preview__inner" style={{ borderColor: selectedTemplate.border }}>
            <div className="greeting-card-preview__seal" style={{ color: selectedTemplate.accentColor }}>
              🏮 XUÂN ĐINH MÙI · 2027
            </div>
            <h3 style={{ color: selectedTemplate.accentColor }}>
              Chúc Mừng Năm Mới
            </h3>
            <p className="greeting-card-preview__to">
              Kính gửi: <strong>{recipient || "Quý Bằng Hữu"}</strong>
            </p>
            <blockquote className="greeting-card-preview__wish">
              “{wishText || "An khang thịnh vượng · Vạn sự như ý"}”
            </blockquote>
            <div className="greeting-card-preview__footer">
              <span>🌸 Mùng 1 Tết · 06/02/2027</span>
              <strong>— {signature || currentUser.name}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default GreetingCardStudio;
