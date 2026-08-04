import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { stores, type Store } from "@/data/stores";

function pin(color: string) {
  return L.divIcon({
    className: "",
    html: `<span style="display:block;width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${color};border:2px solid #F7F4EF;box-shadow:0 4px 10px rgba(0,0,0,.35)"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    popupAnchor: [0, -20],
  });
}

function Panner({ active }: { active: Store | null }) {
  const map = useMap();
  useEffect(() => {
    if (active) map.flyTo([active.lat, active.lng], 12, { duration: 1.1 });
  }, [active, map]);
  return null;
}

export default function StoreMap({
  active,
  onSelect,
  interactive = true,
}: {
  active?: Store | null;
  onSelect?: (s: Store) => void;
  interactive?: boolean;
}) {
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={4}
      scrollWheelZoom={false}
      dragging={interactive}
      className="h-full w-full"
      style={{ background: "#1B1815" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Panner active={active ?? null} />
      {stores.map((s) => (
        <Marker
          key={s.id}
          position={[s.lat, s.lng]}
          icon={pin(s.type === "HQ" ? "#6E1E3D" : "#125C56")}
          eventHandlers={onSelect ? { click: () => onSelect(s) } : {}}
        >
          <Popup>
            <strong>{s.name}</strong>
            <br />
            {s.address}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}