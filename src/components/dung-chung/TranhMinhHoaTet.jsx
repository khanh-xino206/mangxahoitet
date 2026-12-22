// Component vẽ tranh minh họa ngày Tết bằng SVG theo mã chủ đề (chợ hoa, bánh chưng, pháo hoa, ông đồ, mâm ngũ quả)
function FestiveIllustration({ type, compact = false }) {
  if (!type || type === "none") return null;

  const heightClass = compact ? "festive-art festive-art--compact" : "festive-art";

  switch (type) {
    case "flower-market":
      return (
        <div className={heightClass} aria-label="Minh họa Chợ Hoa Xuân 2027">
          <svg viewBox="0 0 640 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="skyFlower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
            <rect width="640" height="240" fill="url(#skyFlower)" />
            <circle cx="540" cy="56" r="34" fill="#F59E0B" opacity="0.28" />
            <circle cx="540" cy="56" r="22" fill="#D97706" opacity="0.45" />
            <path d="M0 185 Q160 155 320 180 T640 175 L640 240 L0 240 Z" fill="#9E1B1E" opacity="0.14" />
            <path d="M0 200 Q200 185 400 202 T640 194 L640 240 L0 240 Z" fill="#B91C1C" />
            {/* Mai branch */}
            <path d="M30 210 Q140 130 265 95 Q340 75 430 42" stroke="#5C3A21" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M180 128 Q230 145 290 138" stroke="#5C3A21" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M275 92 Q325 45 360 32" stroke="#5C3A21" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Yellow Mai Blossoms */}
            {[
              [140, 145, 13],
              [195, 118, 15],
              [245, 102, 12],
              [288, 135, 14],
              [315, 72, 16],
              [365, 52, 14],
              [420, 44, 13],
              [355, 105, 11],
            ].map(([cx, cy, r], idx) => (
              <g key={idx} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy={-r * 0.55} r={r * 0.45} fill="#FBBF24" />
                <circle cx={r * 0.52} cy={-r * 0.16} r={r * 0.45} fill="#F59E0B" />
                <circle cx={r * 0.32} cy={r * 0.46} r={r * 0.45} fill="#FBBF24" />
                <circle cx={-r * 0.32} cy={r * 0.46} r={r * 0.45} fill="#F59E0B" />
                <circle cx={-r * 0.52} cy={-r * 0.16} r={r * 0.45} fill="#FBBF24" />
                <circle cx="0" cy="0" r={r * 0.24} fill="#B91C1C" />
              </g>
            ))}
            {/* Lanterns */}
            {[500, 565].map((x, idx) => (
              <g key={idx}>
                <line x1={x} y1="0" x2={x} y2={idx === 0 ? 48 : 34} stroke="#78350F" strokeWidth="2" />
                <ellipse cx={x} cy={idx === 0 ? 74 : 58} rx="22" ry="26" fill="#DC2626" stroke="#FCD34D" strokeWidth="2" />
                <line x1={x} y1={idx === 0 ? 48 : 32} x2={x} y2={idx === 0 ? 100 : 84} stroke="#FCD34D" strokeWidth="1.5" />
                <rect x={x - 10} y={idx === 0 ? 45 : 29} width="20" height="5" rx="2" fill="#F59E0B" />
                <rect x={x - 10} y={idx === 0 ? 98 : 82} width="20" height="5" rx="2" fill="#F59E0B" />
              </g>
            ))}
            <text x="28" y="44" fill="#9E1B1E" fontFamily="serif" fontSize="20" fontWeight="bold">
              CHỢ HOA XUÂN 2027
            </text>
            <text x="28" y="66" fill="#92400E" fontFamily="sans-serif" fontSize="12" fontWeight="600">
              Sắc Mai Phương Nam · Đinh Mùi Cát Tường
            </text>
          </svg>
        </div>
      );

    case "banh-chung":
      return (
        <div className={heightClass} aria-label="Minh họa Nồi Bánh Chưng Đêm">
          <svg viewBox="0 0 640 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="nightBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E1B24" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
            </defs>
            <rect width="640" height="240" fill="url(#nightBg)" />
            {/* Stars */}
            {[
              [80, 38],
              [160, 26],
              [260, 48],
              [470, 32],
              [560, 54],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2" fill="#FDE68A" opacity="0.8" />
            ))}
            {/* Steam */}
            <path d="M295 88 Q282 65 298 44 Q312 26 298 12" stroke="#FDE68A" strokeWidth="3" fill="none" opacity="0.4" strokeLinecap="round" />
            <path d="M330 85 Q344 62 328 40 Q314 22 330 10" stroke="#FDE68A" strokeWidth="3" fill="none" opacity="0.35" strokeLinecap="round" />
            {/* Pot */}
            <ellipse cx="320" cy="108" rx="74" ry="16" fill="#9CA3AF" />
            <path d="M246 108 L256 178 Q320 194 384 178 L394 108 Z" fill="#4B5563" stroke="#D1D5DB" strokeWidth="2" />
            {/* Fire */}
            <path d="M275 198 Q295 168 310 192 Q325 160 342 190 Q358 170 368 198 Z" fill="#F97316" />
            <path d="M292 200 Q310 178 324 195 Q336 175 352 200 Z" fill="#FACC15" />
            {/* Green Banh Chung */}
            <g transform="translate(105, 118) rotate(-6)">
              <rect width="74" height="74" rx="8" fill="#15803D" stroke="#BBF7D0" strokeWidth="2" />
              <line x1="0" y1="37" x2="74" y2="37" stroke="#FEF08A" strokeWidth="3" />
              <line x1="37" y1="0" x2="37" y2="74" stroke="#FEF08A" strokeWidth="3" />
            </g>
            <g transform="translate(460, 122) rotate(7)">
              <rect width="70" height="70" rx="8" fill="#166534" stroke="#BBF7D0" strokeWidth="2" />
              <line x1="0" y1="35" x2="70" y2="35" stroke="#FEF08A" strokeWidth="3" />
              <line x1="35" y1="0" x2="35" y2="70" stroke="#FEF08A" strokeWidth="3" />
            </g>
            <text x="28" y="42" fill="#FDE68A" fontFamily="serif" fontSize="19" fontWeight="bold">
              BẾP LỬA HỒNG ĐÊM 29 CHẠP
            </text>
            <text x="28" y="64" fill="#FDBA74" fontFamily="sans-serif" fontSize="12">
              Hương lá dong · Nếp mới · Đón Giao thừa 05/02/2027
            </text>
          </svg>
        </div>
      );

    case "fireworks":
      return (
        <div className={heightClass} aria-label="Minh họa Pháo Hoa Giao Thừa 2027">
          <svg viewBox="0 0 640 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="fwSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B0B1E" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
            </defs>
            <rect width="640" height="240" fill="url(#fwSky)" />
            {/* Firework bursts */}
            {[
              { cx: 185, cy: 82, r: 52, color: "#FBBF24" },
              { cx: 440, cy: 70, r: 62, color: "#FB7185" },
              { cx: 320, cy: 110, r: 40, color: "#34D399" },
            ].map((fw, idx) => (
              <g key={idx} transform={`translate(${fw.cx}, ${fw.cy})`}>
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x2 = Math.cos(angle) * fw.r;
                  const y2 = Math.sin(angle) * fw.r;
                  return (
                    <g key={i}>
                      <line x1="0" y1="0" x2={x2} y2={y2} stroke={fw.color} strokeWidth="2.5" strokeDasharray="4 4" />
                      <circle cx={x2} cy={y2} r="3.2" fill="#FFFBEB" />
                    </g>
                  );
                })}
              </g>
            ))}
            {/* City silhouette */}
            <path d="M0 240 L0 190 L55 190 L55 165 L95 165 L95 195 L155 195 L155 150 L200 150 L200 185 L260 185 L260 140 L310 140 L310 180 L380 180 L380 155 L440 155 L440 192 L515 192 L515 162 L575 162 L575 195 L640 195 L640 240 Z" fill="#111827" opacity="0.88" />
            <text x="320" y="218" textAnchor="middle" fill="#FDE68A" fontFamily="serif" fontSize="22" fontWeight="bold">
              CHÚC MỪNG NĂM MỚI · ĐINH MÙI 2027
            </text>
          </svg>
        </div>
      );

    case "calligraphy":
      return (
        <div className={heightClass} aria-label="Minh họa Ông Đồ Cho Chữ">
          <svg viewBox="0 0 640 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="640" height="240" fill="#FFFBEB" />
            <rect x="16" y="16" width="608" height="208" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="6 4" />
            {/* Left & Right Red Scrolls */}
            <rect x="52" y="34" width="64" height="172" rx="6" fill="#B91C1C" stroke="#FCD34D" strokeWidth="2" />
            <text x="84" y="74" textAnchor="middle" fill="#FEF3C7" fontFamily="serif" fontSize="18" fontWeight="bold">XUÂN</text>
            <text x="84" y="108" textAnchor="middle" fill="#FEF3C7" fontFamily="serif" fontSize="18" fontWeight="bold">AN</text>
            <text x="84" y="142" textAnchor="middle" fill="#FEF3C7" fontFamily="serif" fontSize="18" fontWeight="bold">KHANG</text>
            <text x="84" y="176" textAnchor="middle" fill="#FCD34D" fontFamily="serif" fontSize="14">2027</text>

            <rect x="524" y="34" width="64" height="172" rx="6" fill="#B91C1C" stroke="#FCD34D" strokeWidth="2" />
            <text x="556" y="74" textAnchor="middle" fill="#FEF3C7" fontFamily="serif" fontSize="18" fontWeight="bold">TẾT</text>
            <text x="556" y="108" textAnchor="middle" fill="#FEF3C7" fontFamily="serif" fontSize="18" fontWeight="bold">THỊNH</text>
            <text x="556" y="142" textAnchor="middle" fill="#FEF3C7" fontFamily="serif" fontSize="18" fontWeight="bold">VƯỢNG</text>
            <text x="556" y="176" textAnchor="middle" fill="#FCD34D" fontFamily="serif" fontSize="14">ĐINH MÙI</text>

            {/* Center diamond paper */}
            <g transform="translate(320, 120) rotate(45)">
              <rect x="-58" y="-58" width="116" height="116" rx="6" fill="#DC2626" stroke="#F59E0B" strokeWidth="3" />
            </g>
            <text x="320" y="128" textAnchor="middle" fill="#FFFBEB" fontFamily="serif" fontSize="34" fontWeight="bold">
              PHÚC
            </text>
            <text x="320" y="152" textAnchor="middle" fill="#FDE68A" fontFamily="sans-serif" fontSize="11" fontWeight="600">
              CÁT TƯỜNG · ĐINH MÙI
            </text>
          </svg>
        </div>
      );

    case "fruit-tray":
      return (
        <div className={heightClass} aria-label="Minh họa Mâm Ngũ Quả Cát Tường">
          <svg viewBox="0 0 640 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="640" height="240" fill="#7F1D1D" />
            <circle cx="320" cy="120" r="105" fill="#991B1B" stroke="#F59E0B" strokeWidth="2" strokeOpacity="0.6" />
            {/* Tray */}
            <ellipse cx="320" cy="186" rx="145" ry="22" fill="#D97706" />
            <ellipse cx="320" cy="180" rx="135" ry="18" fill="#FBBF24" />
            {/* Watermelon */}
            <circle cx="320" cy="136" r="42" fill="#15803D" stroke="#052E16" strokeWidth="2" />
            <path d="M300 98 Q312 136 300 174 M320 94 Q332 136 320 178 M340 98 Q352 136 340 174" stroke="#86EFAC" strokeWidth="3" fill="none" />
            {/* Papaya / Mango / Coconut / Custard apple */}
            <ellipse cx="242" cy="148" rx="30" ry="22" fill="#F97316" />
            <circle cx="388" cy="150" r="24" fill="#EAB308" />
            <circle cx="272" cy="166" r="18" fill="#84CC16" />
            <circle cx="364" cy="168" r="16" fill="#EF4444" />
            <text x="320" y="54" textAnchor="middle" fill="#FDE68A" fontFamily="serif" fontSize="20" fontWeight="bold">
              MÂM NGŨ QUẢ · ĐỦ ĐẦY SUNG TÚC
            </text>
          </svg>
        </div>
      );

    default:
      return null;
  }
}

export default FestiveIllustration;
