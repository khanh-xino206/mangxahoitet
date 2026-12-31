import { useState } from "react";
import MapView from "../components/MapView";

function MapPage({ onChooseLocation }) {
  const [point, setPoint] = useState(null);

  function choose(location) {
    setPoint(location);
    onChooseLocation?.(location);
  }

  return (
    <main className="tet-main">
      <section className="map-panel">
        <h1>Bản đồ cộng đồng</h1>
        <MapView onLocationChange={choose} />
        {point ? (
          <p>
            Đã chọn: {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
          </p>
        ) : (
          <p>Nhấn bản đồ hoặc tìm địa điểm để chọn vị trí.</p>
        )}
      </section>
    </main>
  );
}

export default MapPage;
