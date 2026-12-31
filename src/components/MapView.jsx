import { useEffect, useRef } from 'react';
import * as mapboxgl from 'mapbox-gl/esm';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

const HCM = [106.7009, 10.7769]; // [longitude, latitude]

function MapView({ onLocationChange, initialPoint = null, compact = false }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const initialPointRef = useRef(initialPoint);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return;

    const startCenter = initialPointRef.current
      ? [initialPointRef.current.lng, initialPointRef.current.lat]
      : HCM;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: 'mapbox://styles/khanh-xino206/cbizaqrcojns8kpnw686ehua5',
      center: startCenter,
      zoom: compact ? 10.5 : initialPointRef.current ? 13 : 11,
      interactive: !compact,
      attributionControl: !compact,
    });
    mapRef.current = map;

    function reportMapError(event) {
      console.error('Mapbox error:', event.error);
    }
    map.on('error', reportMapError);

    const marker = new mapboxgl.Marker({ color: '#c81d25' })
      .setLngLat(startCenter).addTo(map);
    markerRef.current = marker;

    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }

    if (!compact) {
      map.addControl(new mapboxgl.NavigationControl());
      const geocoder = new MapboxGeocoder({
        accessToken: token,
        mapboxgl,
        marker: false,
        placeholder: 'Tìm địa điểm...'
      });
      map.addControl(geocoder, 'top-left');
      geocoder.on('result', event => {
        const [lng, lat] = event.result.center;
        marker.setLngLat([lng, lat]);
        callbackRef.current?.({ lng, lat });
      });
      map.on('click', selectPoint);
    }

    const resizeTimer = setTimeout(() => map.resize(), 120);

    return () => {
      clearTimeout(resizeTimer);
      map.off('error', reportMapError);
      if (!compact) map.off('click', selectPoint);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token, compact]);

  if (!token) {
    return <p role="alert">Chưa cấu hình VITE_MAPBOX_TOKEN.</p>;
  }
  return (
    <div ref={containerRef} className="map-container"
      aria-label="Bản đồ chọn vị trí" />
  );
}
export default MapView;
