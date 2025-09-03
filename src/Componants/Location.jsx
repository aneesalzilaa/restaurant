import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Component for picking a location on the map
const LocationPicker = ({ onSelect }) => {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelect(e.latlng);
    },
  });

  return position ? <Marker position={position}></Marker> : null;
};

const LocationPageModal = ({ onNext }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleNext = () => {
    if (!selectedLocation) {
      alert("Please select your location first.");
      return;
    }
    onNext(selectedLocation); // ترسل الموقع إلى Cart.jsx
  };

  return (
    <div>
      <div style={{ height: "300px", marginBottom: "10px" }}>
        <MapContainer
          center={[29.3759, 47.9774]} // Kuwait coordinates
          zoom={12}
          style={{ height: "100%", width: "100%", borderRadius: "12px" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationPicker onSelect={setSelectedLocation} />
        </MapContainer>
      </div>
      <button
        onClick={handleNext}
        style={{
          backgroundColor: "#ff6b35",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Next
      </button>
    </div>
  );
};

export default LocationPageModal;
