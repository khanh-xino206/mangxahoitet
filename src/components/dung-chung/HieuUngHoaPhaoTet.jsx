// Lớp hiệu ứng trang trí ngày Tết: cánh hoa mai/đào rơi và hiệu ứng pháo hoa/bắn hạt khi tương tác
// Danh sách cánh hoa rơi phân bố ở hai bên lề màn hình
const PETALS = Array.from({ length: 10 }, (_, idx) => {
  const isLeftEdge = idx % 2 === 0;
  const edgeOffset = 1 + ((idx * 1.7) % 6.5);
  return {
    id: idx,
    left: isLeftEdge ? `${edgeOffset.toFixed(1)}%` : `${(98 - edgeOffset).toFixed(1)}%`,
    delay: `${(idx * 0.9) % 8}s`,
    duration: `${9 + (idx % 4) * 1.8}s`,
    size: 8 + (idx % 3) * 2,
    isMai: idx % 2 === 0,
  };
});

// Tập hợp các hạt pháo hoa bung tỏa theo góc 360 độ mỗi khi burstKey tăng
const BURST_PARTICLES = Array.from({ length: 18 }, (_, idx) => {
  const angle = (idx * 20 * Math.PI) / 180;
  const dist = 60 + (idx % 3) * 35;
  return {
    id: idx,
    tx: `${Math.round(Math.cos(angle) * dist)}px`,
    ty: `${Math.round(Math.sin(angle) * dist)}px`,
    color: ["#FBBF24", "#EF4444", "#FB7185", "#FDE047", "#34D399"][idx % 5],
  };
});

function TetDecorations({ showPetals, burstKey }) {
  return (
    <>
      {showPetals && (
        <div className="petals-layer" aria-hidden="true">
          {PETALS.map((p) => (
            <span
              key={p.id}
              className={`petal ${p.isMai ? "petal--mai" : "petal--dao"}`}
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
            />
          ))}
        </div>
      )}

      {burstKey > 0 && (
        <div key={burstKey} className="firework-burst" aria-hidden="true">
          {BURST_PARTICLES.map((item) => (
            <span
              key={item.id}
              className="burst-dot"
              style={{
                "--tx": item.tx,
                "--ty": item.ty,
                backgroundColor: item.color,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default TetDecorations;
